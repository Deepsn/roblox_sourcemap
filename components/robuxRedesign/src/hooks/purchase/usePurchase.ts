/* eslint-disable no-void */
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { window } from "@rbx/core-lib/browser";
import { trackCounter, trackError } from "../../observability";
import { TrackingContext } from "../../contexts/TrackingContext";
import { Product } from "../../types/buyRobuxPageData";
import {
	getIsNativePurchasePlatform,
	getIsWebCheckoutPlatform,
} from "../../utils/platform";
import { usePurchaseEligibility } from "../purchaseEligibility/usePurchaseEligibility";
import { usePurchaseWarning } from "../purchaseWarning/usePurchaseWarning";
import { QuickPay } from "../quickPay/useQuickPay";
import { BuyRobuxPageContext } from "../../contexts/BuyRobuxPageContext";
import { ModalContext } from "../../contexts/ModalContext";
import {
	BuyRobuxPageSectionType,
	HandlePurchaseOptions,
	PurchaseContextProps,
} from "../../contexts/PurchaseContext";
import { SamsungPaymentMethods } from "../samsungPaymentMethods/useSamsungPaymentMethods";
import { loginRedirectService } from "../../services/loginRedirectService";
import { trackRedirectClickTime } from "../../utils/trackRedirectClickTime";
import { stampRedirectStartTsOnClick } from "../../utils/stampRedirectStartTs";
import { startNativePurchaseHandoffWatch } from "../../utils/nativePurchaseHandoff";
import type { PurchaseStepOutcome } from "../../types/purchaseStepOutcome";

export function usePurchase(
	{
		isQuickPay,
		markRedirectHandled: markQuickPayRedirectHandled,
		preparePaymentForQuickPay,
		shouldRedirectToPurchase: shouldRedirectToPurchaseForQuickPay,
	}: QuickPay,
	{
		markRedirectHandled: markSamsungRedirectHandled,
		shouldRedirectToPurchase: shouldRedirectToPurchaseForSamsung,
	}: SamsungPaymentMethods,
): PurchaseContextProps {
	const {
		getPurchaseUrl,
		redirect,
		shouldShowFirstTimePurchaseConsent,
		deviceMeta,
	} = useContext(BuyRobuxPageContext);
	const isNativePurchasePlatform = getIsNativePurchasePlatform(deviceMeta);
	const isWebCheckoutPlatform = getIsWebCheckoutPlatform(deviceMeta);
	const {
		samsungPaymentMethods: { openModal: openSamsungPaymentMethodsModal },
		redirectError: { openModal: openRedirectErrorModal },
		firstTimePurchaseConsent: { openModal: openFirstTimePurchaseConsentModal },
	} = useContext(ModalContext);
	const { trackPurchase, trackRedirectClick } = useContext(TrackingContext);

	const { isStoppedByPurchaseWarning } = usePurchaseWarning();
	const { isUserEligibleForPurchase } = usePurchaseEligibility();

	const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();
	const [productSectionType, setProductSectionType] = useState<
		BuyRobuxPageSectionType | undefined
	>();
	const [isSubscriptionProduct, setIsSubscriptionProduct] =
		useState<boolean>(false);
	const [isBonusProduct, setIsBonusProduct] = useState<boolean>(false);
	const [purchaseUrl, setPurchaseUrl] = useState<string>("");
	const [pendingConsentPurchase, setPendingConsentPurchase] = useState<{
		product: Product;
		isSub: boolean;
		isBonus: boolean;
		sectionType?: BuyRobuxPageSectionType;
	}>();

	const purchaseProductPostPurchaseWarning = useCallback(
		(product: Product, isSub: boolean, url: string): PurchaseStepOutcome => {
			if (window === undefined) {
				return { kind: "failed", reason: "noWindow" };
			}

			if (isWebCheckoutPlatform) {
				trackCounter("DesktopPurchaseRedirect");
				window.location.href = url;
				return { kind: "handedOff", to: "webCheckout" };
			}

			if (!isNativePurchasePlatform) {
				trackCounter("UnsupportedPlatform");
				return { kind: "failed", reason: "unsupportedPlatform" };
			}

			startNativePurchaseHandoffWatch(deviceMeta, isSub, product.productId);
			trackCounter("MobilePurchaseRedirect");
			window.location.href = url;
			return { kind: "handedOff", to: "nativeStore" };
		},
		[deviceMeta, isNativePurchasePlatform, isWebCheckoutPlatform],
	);

	const purchaseProductPostVerificationUpsell = useCallback(
		async (
			product: Product,
			isBonus: boolean,
			isSub: boolean,
			url: string,
		): Promise<PurchaseStepOutcome> => {
			if (isQuickPay && !isSub) {
				return preparePaymentForQuickPay(product, isBonus, isSub);
			}

			const isStopped = await isStoppedByPurchaseWarning(
				product,
				isSub,
				url,
				purchaseProductPostPurchaseWarning,
			);
			if (isStopped) {
				trackCounter("StoppedPurchaseWarning", { action: "PurchaseFlow" });
				return { kind: "modal", modal: "purchaseWarning" };
			}

			return purchaseProductPostPurchaseWarning(product, isSub, url);
		},
		[
			isQuickPay,
			preparePaymentForQuickPay,
			isStoppedByPurchaseWarning,
			purchaseProductPostPurchaseWarning,
		],
	);

	const purchaseProductPostSamsung = useCallback(
		async (
			product: Product,
			isSub: boolean,
			isBonus: boolean,
			sectionType?: BuyRobuxPageSectionType,
		): Promise<PurchaseStepOutcome> => {
			trackCounter("StartPurchase", {
				isQuickPay: isQuickPay ? "true" : "false",
			});
			trackPurchase(product, isSub, sectionType);
			const url = getPurchaseUrl(product, isSub);
			setPurchaseUrl(url);

			const eligibility = await isUserEligibleForPurchase();
			if (!eligibility.isEligible) {
				trackCounter("IneligiblePurchase");
				return eligibility.outcome;
			}

			return purchaseProductPostVerificationUpsell(
				product,
				isBonus,
				isSub,
				url,
			);
		},
		[
			isQuickPay,
			trackPurchase,
			getPurchaseUrl,
			isUserEligibleForPurchase,
			purchaseProductPostVerificationUpsell,
		],
	);

	const purchaseRedirectProduct = useCallback(
		({
			product,
			event,
			isSubscription,
		}: HandlePurchaseOptions): PurchaseStepOutcome => {
			trackRedirectClickTime();
			if (!redirect) {
				event.preventDefault();
				trackCounter("UnexpectedPurchaseRedirectCall");
				return { kind: "failed", reason: "missingRedirect" };
			}

			if (redirect.url === "") {
				event.preventDefault();
				trackCounter("PurchaseRedirectUrlEmpty");
				redirect.refreshAuthTicket();
				openRedirectErrorModal();
				return { kind: "modal", modal: "redirectError" };
			}

			stampRedirectStartTsOnClick(event);

			const loginRedirectVersion = redirect.isInExperiment
				? redirect.url.includes("/v2")
					? "v2"
					: "v1"
				: undefined;
			trackRedirectClick({
				isSubscriptionRedirect: isSubscription,
				loginRedirectVersion,
				product,
			});

			redirect.refreshAuthTicket();
			return { kind: "handedOff", to: "redirectLink" };
		},
		[redirect, trackRedirectClick, openRedirectErrorModal],
	);

	type bool = boolean;

	const purchaseProductPostConsent = useCallback(
		async (
			product: Product,
			isSub: bool = false,
			isBonus: bool = false,
			sectionType?: BuyRobuxPageSectionType,
		): Promise<PurchaseStepOutcome> => {
			setSelectedProduct(product);
			setProductSectionType(sectionType);
			setIsSubscriptionProduct(isSub);
			setIsBonusProduct(isBonus);

			if (deviceMeta.isSamsungGalaxyStoreApp) {
				openSamsungPaymentMethodsModal(product, isSub, isBonus);
				return { kind: "modal", modal: "samsungPaymentMethods" };
			}

			return purchaseProductPostSamsung(product, isSub, isBonus, sectionType);
		},
		[
			deviceMeta.isSamsungGalaxyStoreApp,
			openSamsungPaymentMethodsModal,
			purchaseProductPostSamsung,
		],
	);

	const purchaseNonRedirectProduct = useCallback(
		async (
			product: Product,
			isSub: bool = false,
			isBonus: bool = false,
			sectionType?: BuyRobuxPageSectionType,
		): Promise<void> => {
			if (shouldShowFirstTimePurchaseConsent === false) {
				await purchaseProductPostConsent(product, isSub, isBonus, sectionType);
				return;
			}

			if (shouldShowFirstTimePurchaseConsent === undefined) {
				trackCounter("FirstTimePurchaseConsentNotFetchedInTime");
				setPendingConsentPurchase({ product, isSub, isBonus, sectionType });
				return;
			}

			openFirstTimePurchaseConsentModal(() => {
				void purchaseProductPostConsent(product, isSub, isBonus, sectionType);
			});
		},
		[
			shouldShowFirstTimePurchaseConsent,
			openFirstTimePurchaseConsentModal,
			purchaseProductPostConsent,
		],
	);

	const purchaseProduct: PurchaseContextProps["purchaseProduct"] = useCallback(
		(purchaseOptions) => {
			const { product, isRedirect, isSubscription, isBonus, sectionType } =
				purchaseOptions;
			if (isRedirect) {
				try {
					loginRedirectService.logLayerExposure();
				} catch (error: unknown) {
					trackError("LoginRedirectLayerExposureError", null, error);
				}
				purchaseRedirectProduct(purchaseOptions);
			} else {
				void purchaseNonRedirectProduct(
					product,
					isSubscription,
					isBonus,
					sectionType,
				);
			}
		},
		[purchaseRedirectProduct, purchaseNonRedirectProduct],
	);

	useEffect(() => {
		if (
			shouldShowFirstTimePurchaseConsent === undefined ||
			!pendingConsentPurchase
		) {
			return;
		}

		setPendingConsentPurchase(undefined);

		const { product, isSub, isBonus, sectionType } = pendingConsentPurchase;

		if (shouldShowFirstTimePurchaseConsent) {
			openFirstTimePurchaseConsentModal(() => {
				void purchaseProductPostConsent(product, isSub, isBonus, sectionType);
			});
			return;
		}

		void purchaseProductPostConsent(product, isSub, isBonus, sectionType);
	}, [
		shouldShowFirstTimePurchaseConsent,
		pendingConsentPurchase,
		openFirstTimePurchaseConsentModal,
		purchaseProductPostConsent,
	]);

	useEffect(() => {
		if (!shouldRedirectToPurchaseForQuickPay || !selectedProduct) {
			return;
		}

		purchaseProductPostPurchaseWarning(
			selectedProduct,
			isSubscriptionProduct,
			purchaseUrl,
		);
		markQuickPayRedirectHandled();
	}, [
		shouldRedirectToPurchaseForQuickPay,
		selectedProduct,
		purchaseProductPostPurchaseWarning,
		isSubscriptionProduct,
		purchaseUrl,
		markQuickPayRedirectHandled,
	]);

	useEffect(() => {
		if (!shouldRedirectToPurchaseForSamsung || !selectedProduct) {
			return;
		}

		void purchaseProductPostSamsung(
			selectedProduct,
			isSubscriptionProduct,
			isBonusProduct,
			productSectionType,
		);
		markSamsungRedirectHandled();
	}, [
		shouldRedirectToPurchaseForSamsung,
		selectedProduct,
		purchaseProductPostSamsung,
		isSubscriptionProduct,
		isBonusProduct,
		productSectionType,
		markSamsungRedirectHandled,
	]);

	return useMemo(
		() => ({
			selectedProduct,
			purchaseProduct,
			purchaseNonRedirectProduct,
		}),
		[selectedProduct, purchaseProduct, purchaseNonRedirectProduct],
	);
}
