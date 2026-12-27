!(function () {
	try {
		var e =
			"u" > typeof window
				? window
				: "u" > typeof global
					? global
					: "u" > typeof globalThis
						? globalThis
						: "u" > typeof self
							? self
							: {};
		e.SENTRY_RELEASE = { id: "713ec6cddcfa4bff642e936c238bc1347ec6d813" };
		var t = new e.Error().stack;
		t &&
			((e._sentryDebugIds = e._sentryDebugIds || {}),
			(e._sentryDebugIds[t] = "b83778c6-7c62-45b9-8d46-eb5d26e975b5"),
			(e._sentryDebugIdIdentifier =
				"sentry-dbid-b83778c6-7c62-45b9-8d46-eb5d26e975b5"));
	} catch (e) {}
})(),
	(function () {
		var e = {
				199: function (e, t, n) {
					var r,
						i,
						o = n(844);
					(r = this),
						(i = function (e, t) {
							"use strict";
							function n(e, t) {
								var n = Object.keys(e);
								if (Object.getOwnPropertySymbols) {
									var r = Object.getOwnPropertySymbols(e);
									t &&
										(r = r.filter(function (t) {
											return Object.getOwnPropertyDescriptor(e, t).enumerable;
										})),
										n.push.apply(n, r);
								}
								return n;
							}
							function r(e) {
								for (var t = 1; t < arguments.length; t++) {
									var r = null != arguments[t] ? arguments[t] : {};
									t % 2
										? n(Object(r), !0).forEach(function (t) {
												o(e, t, r[t]);
											})
										: Object.getOwnPropertyDescriptors
											? Object.defineProperties(
													e,
													Object.getOwnPropertyDescriptors(r),
												)
											: n(Object(r)).forEach(function (t) {
													Object.defineProperty(
														e,
														t,
														Object.getOwnPropertyDescriptor(r, t),
													);
												});
								}
								return e;
							}
							function i(e) {
								return (i =
									"function" == typeof Symbol &&
									"symbol" == typeof Symbol.iterator
										? function (e) {
												return typeof e;
											}
										: function (e) {
												return e &&
													"function" == typeof Symbol &&
													e.constructor === Symbol &&
													e !== Symbol.prototype
													? "symbol"
													: typeof e;
											})(e);
							}
							function o(e, t, n) {
								return (
									t in e
										? Object.defineProperty(e, t, {
												value: n,
												enumerable: !0,
												configurable: !0,
												writable: !0,
											})
										: (e[t] = n),
									e
								);
							}
							function a(e, t) {
								return (
									(function (e) {
										if (Array.isArray(e)) return e;
									})(e) ||
									(function (e, t) {
										var n,
											r,
											i =
												e &&
												(("u" > typeof Symbol && e[Symbol.iterator]) ||
													e["@@iterator"]);
										if (null != i) {
											var o = [],
												a = !0,
												s = !1;
											try {
												for (
													i = i.call(e);
													!(a = (n = i.next()).done) &&
													(o.push(n.value), !t || o.length !== t);
													a = !0
												);
											} catch (e) {
												(s = !0), (r = e);
											} finally {
												try {
													a || null == i.return || i.return();
												} finally {
													if (s) throw r;
												}
											}
											return o;
										}
									})(e, t) ||
									(function (e, t) {
										if (e) {
											if ("string" == typeof e) return s(e, t);
											var n = Object.prototype.toString.call(e).slice(8, -1);
											if (
												("Object" === n &&
													e.constructor &&
													(n = e.constructor.name),
												"Map" === n || "Set" === n)
											)
												return Array.from(e);
											if (
												"Arguments" === n ||
												/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
											)
												return s(e, t);
										}
									})(e, t) ||
									(function () {
										throw TypeError(
											"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
										);
									})()
								);
							}
							function s(e, t) {
								(null == t || t > e.length) && (t = e.length);
								for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
								return r;
							}
							var u,
								c,
								l,
								d,
								p,
								f = { exports: {} };
							f.exports = (function () {
								if (p) return d;
								p = 1;
								var e = l
									? c
									: ((l = 1),
										(c = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"));
								function t() {}
								function n() {}
								return (
									(n.resetWarningCache = t),
									(d = function () {
										function r(t, n, r, i, o, a) {
											if (a !== e) {
												var s = Error(
													"Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
												);
												throw ((s.name = "Invariant Violation"), s);
											}
										}
										function i() {
											return r;
										}
										r.isRequired = r;
										var o = {
											array: r,
											bool: r,
											func: r,
											number: r,
											object: r,
											string: r,
											symbol: r,
											any: r,
											arrayOf: i,
											element: r,
											elementType: r,
											instanceOf: i,
											node: r,
											objectOf: i,
											oneOf: i,
											oneOfType: i,
											shape: i,
											exact: i,
											checkPropTypes: n,
											resetWarningCache: t,
										};
										return (o.PropTypes = o), o;
									})
								);
							})()();
							var h =
									(u = f.exports) &&
									u.__esModule &&
									Object.prototype.hasOwnProperty.call(u, "default")
										? u.default
										: u,
								m = function (e, n, r) {
									var i = !!r,
										o = t.useRef(r);
									t.useEffect(
										function () {
											o.current = r;
										},
										[r],
									),
										t.useEffect(
											function () {
												if (!i || !e) return function () {};
												var t = function () {
													o.current && o.current.apply(o, arguments);
												};
												return (
													e.on(n, t),
													function () {
														e.off(n, t);
													}
												);
											},
											[i, n, e, o],
										);
								},
								b = function (e) {
									var n = t.useRef(e);
									return (
										t.useEffect(
											function () {
												n.current = e;
											},
											[e],
										),
										n.current
									);
								},
								v = function (e) {
									return null !== e && "object" === i(e);
								},
								y = "[object Object]",
								g = function e(t, n) {
									if (!v(t) || !v(n)) return t === n;
									var r = Array.isArray(t);
									if (r !== Array.isArray(n)) return !1;
									var i = Object.prototype.toString.call(t) === y;
									if (i !== (Object.prototype.toString.call(n) === y))
										return !1;
									if (!i && !r) return t === n;
									var o = Object.keys(t),
										a = Object.keys(n);
									if (o.length !== a.length) return !1;
									for (var s = {}, u = 0; u < o.length; u += 1) s[o[u]] = !0;
									for (var c = 0; c < a.length; c += 1) s[a[c]] = !0;
									var l = Object.keys(s);
									return (
										l.length === o.length &&
										l.every(function (r) {
											return e(t[r], n[r]);
										})
									);
								},
								P = function (e, t, n) {
									return v(e)
										? Object.keys(e).reduce(function (i, a) {
												var s = !v(t) || !g(e[a], t[a]);
												return n.includes(a)
													? (s &&
															console.warn(
																"Unsupported prop change: options.".concat(
																	a,
																	" is not a mutable property.",
																),
															),
														i)
													: s
														? r(r({}, i || {}), {}, o({}, a, e[a]))
														: i;
											}, null)
										: null;
								},
								E =
									"Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
								S = function (e) {
									var t =
										arguments.length > 1 && void 0 !== arguments[1]
											? arguments[1]
											: E;
									if (
										null === e ||
										(v(e) &&
											"function" == typeof e.elements &&
											"function" == typeof e.createToken &&
											"function" == typeof e.createPaymentMethod &&
											"function" == typeof e.confirmCardPayment)
									)
										return e;
									throw Error(t);
								},
								w = function (e) {
									var t =
										arguments.length > 1 && void 0 !== arguments[1]
											? arguments[1]
											: E;
									if (v(e) && "function" == typeof e.then)
										return {
											tag: "async",
											stripePromise: Promise.resolve(e).then(function (e) {
												return S(e, t);
											}),
										};
									var n = S(e, t);
									return null === n
										? { tag: "empty" }
										: { tag: "sync", stripe: n };
								},
								C = function (e) {
									e &&
										e._registerWrapper &&
										e.registerAppInfo &&
										(e._registerWrapper({
											name: "react-stripe-js",
											version: "2.8.1",
										}),
										e.registerAppInfo({
											name: "react-stripe-js",
											version: "2.8.1",
											url: "https://stripe.com/docs/stripe-js/react",
										}));
								},
								T = t.createContext(null);
							T.displayName = "ElementsContext";
							var I = function (e, t) {
									if (!e)
										throw Error(
											"Could not find Elements context; You need to wrap the part of your app that ".concat(
												t,
												" in an <Elements> provider.",
											),
										);
									return e;
								},
								R = function (e) {
									var n = e.stripe,
										r = e.options,
										i = e.children,
										o = t.useMemo(
											function () {
												return w(n);
											},
											[n],
										),
										s = a(
											t.useState(function () {
												return {
													stripe: "sync" === o.tag ? o.stripe : null,
													elements:
														"sync" === o.tag ? o.stripe.elements(r) : null,
												};
											}),
											2,
										),
										u = s[0],
										c = s[1];
									t.useEffect(
										function () {
											var e = !0,
												t = function (e) {
													c(function (t) {
														return t.stripe
															? t
															: { stripe: e, elements: e.elements(r) };
													});
												};
											return (
												"async" !== o.tag || u.stripe
													? "sync" !== o.tag || u.stripe || t(o.stripe)
													: o.stripePromise.then(function (n) {
															n && e && t(n);
														}),
												function () {
													e = !1;
												}
											);
										},
										[o, u, r],
									);
									var l = b(n);
									t.useEffect(
										function () {
											null !== l &&
												l !== n &&
												console.warn(
													"Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it.",
												);
										},
										[l, n],
									);
									var d = b(r);
									return (
										t.useEffect(
											function () {
												if (u.elements) {
													var e = P(r, d, ["clientSecret", "fonts"]);
													e && u.elements.update(e);
												}
											},
											[r, d, u.elements],
										),
										t.useEffect(
											function () {
												C(u.stripe);
											},
											[u.stripe],
										),
										t.createElement(T.Provider, { value: u }, i)
									);
								};
							R.propTypes = { stripe: h.any, options: h.object };
							var x = function (e) {
									return I(t.useContext(T), e);
								},
								A = function (e) {
									return (0, e.children)(x("mounts <ElementsConsumer>"));
								};
							A.propTypes = { children: h.func.isRequired };
							var _ = ["on", "session"],
								O = t.createContext(null);
							O.displayName = "CustomCheckoutSdkContext";
							var D = function (e, t) {
									if (!e)
										throw Error(
											"Could not find CustomCheckoutProvider context; You need to wrap the part of your app that ".concat(
												t,
												" in an <CustomCheckoutProvider> provider.",
											),
										);
									return e;
								},
								N = t.createContext(null);
							N.displayName = "CustomCheckoutContext";
							var U = function (e, t) {
									if (!e) return null;
									e.on, e.session;
									var n = (function (e, t) {
										if (null == e) return {};
										var n,
											r,
											i = (function (e, t) {
												if (null == e) return {};
												var n,
													r,
													i = {},
													o = Object.keys(e);
												for (r = 0; r < o.length; r++)
													(n = o[r]), t.indexOf(n) >= 0 || (i[n] = e[n]);
												return i;
											})(e, t);
										if (Object.getOwnPropertySymbols) {
											var o = Object.getOwnPropertySymbols(e);
											for (r = 0; r < o.length; r++)
												(n = o[r]),
													!(t.indexOf(n) >= 0) &&
														Object.prototype.propertyIsEnumerable.call(e, n) &&
														(i[n] = e[n]);
										}
										return i;
									})(e, _);
									return t ? r(r({}, n), t) : r(r({}, n), e.session());
								},
								k = function (e) {
									var n = e.stripe,
										r = e.options,
										i = e.children,
										o = t.useMemo(
											function () {
												return w(
													n,
													"Invalid prop `stripe` supplied to `CustomCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
												);
											},
											[n],
										),
										s = a(t.useState(null), 2),
										u = s[0],
										c = s[1],
										l = a(
											t.useState(function () {
												return {
													stripe: "sync" === o.tag ? o.stripe : null,
													customCheckoutSdk: null,
												};
											}),
											2,
										),
										d = l[0],
										p = l[1],
										f = function (e, t) {
											p(function (n) {
												return n.stripe && n.customCheckoutSdk
													? n
													: { stripe: e, customCheckoutSdk: t };
											});
										},
										h = t.useRef(!1);
									t.useEffect(
										function () {
											var e = !0;
											return (
												"async" !== o.tag || d.stripe
													? "sync" === o.tag &&
														o.stripe &&
														!h.current &&
														((h.current = !0),
														o.stripe.initCustomCheckout(r).then(function (e) {
															e && (f(o.stripe, e), e.on("change", c));
														}))
													: o.stripePromise.then(function (t) {
															t &&
																e &&
																!h.current &&
																((h.current = !0),
																t.initCustomCheckout(r).then(function (e) {
																	e && (f(t, e), e.on("change", c));
																}));
														}),
												function () {
													e = !1;
												}
											);
										},
										[o, d, r, c],
									);
									var m = b(n);
									t.useEffect(
										function () {
											null !== m &&
												m !== n &&
												console.warn(
													"Unsupported prop change on CustomCheckoutProvider: You cannot change the `stripe` prop after setting it.",
												);
										},
										[m, n],
									);
									var y = b(r);
									t.useEffect(
										function () {
											if (d.customCheckoutSdk) {
												!r.clientSecret ||
													v(y) ||
													g(r.clientSecret, y.clientSecret) ||
													console.warn(
														"Unsupported prop change: options.client_secret is not a mutable property.",
													);
												var e,
													t,
													n =
														null == y || null == (e = y.elementsOptions)
															? void 0
															: e.appearance,
													i =
														null == r || null == (t = r.elementsOptions)
															? void 0
															: t.appearance;
												i &&
													!g(i, n) &&
													d.customCheckoutSdk.changeAppearance(i);
											}
										},
										[r, y, d.customCheckoutSdk],
									),
										t.useEffect(
											function () {
												C(d.stripe);
											},
											[d.stripe],
										);
									var P = t.useMemo(
										function () {
											return U(d.customCheckoutSdk, u);
										},
										[d.customCheckoutSdk, u],
									);
									return d.customCheckoutSdk
										? t.createElement(
												O.Provider,
												{ value: d },
												t.createElement(N.Provider, { value: P }, i),
											)
										: null;
								};
							k.propTypes = {
								stripe: h.any,
								options: h.shape({
									clientSecret: h.string.isRequired,
									elementsOptions: h.object,
								}).isRequired,
							};
							var M = function (e) {
									var n = t.useContext(O),
										r = t.useContext(T);
									if (n && r)
										throw Error(
											"You cannot wrap the part of your app that ".concat(
												e,
												" in both <CustomCheckoutProvider> and <Elements> providers.",
											),
										);
									return n ? D(n, e) : I(r, e);
								},
								L = function (e, n) {
									var r = "".concat(
											e.charAt(0).toUpperCase() + e.slice(1),
											"Element",
										),
										i = n
											? function (e) {
													M("mounts <".concat(r, ">"));
													var n = e.id,
														i = e.className;
													return t.createElement("div", {
														id: n,
														className: i,
													});
												}
											: function (n) {
													var i,
														o = n.id,
														s = n.className,
														u = n.options,
														c = void 0 === u ? {} : u,
														l = n.onBlur,
														d = n.onFocus,
														p = n.onReady,
														f = n.onChange,
														h = n.onEscape,
														v = n.onClick,
														y = n.onLoadError,
														g = n.onLoaderStart,
														E = n.onNetworksChange,
														S = n.onConfirm,
														w = n.onCancel,
														C = n.onShippingAddressChange,
														T = n.onShippingRateChange,
														I = M("mounts <".concat(r, ">")),
														R = "elements" in I ? I.elements : null,
														x =
															"customCheckoutSdk" in I
																? I.customCheckoutSdk
																: null,
														A = a(t.useState(null), 2),
														_ = A[0],
														O = A[1],
														D = t.useRef(null),
														N = t.useRef(null);
													m(_, "blur", l),
														m(_, "focus", d),
														m(_, "escape", h),
														m(_, "click", v),
														m(_, "loaderror", y),
														m(_, "loaderstart", g),
														m(_, "networkschange", E),
														m(_, "confirm", S),
														m(_, "cancel", w),
														m(_, "shippingaddresschange", C),
														m(_, "shippingratechange", T),
														m(_, "change", f),
														p &&
															(i =
																"expressCheckout" === e
																	? p
																	: function () {
																			p(_);
																		}),
														m(_, "ready", i),
														t.useLayoutEffect(
															function () {
																if (
																	null === D.current &&
																	null !== N.current &&
																	(R || x)
																) {
																	var t = null;
																	x
																		? (t = x.createElement(e, c))
																		: R && (t = R.create(e, c)),
																		(D.current = t),
																		O(t),
																		t && t.mount(N.current);
																}
															},
															[R, x, c],
														);
													var U = b(c);
													return (
														t.useEffect(
															function () {
																if (D.current) {
																	var e = P(c, U, ["paymentRequest"]);
																	e &&
																		"update" in D.current &&
																		D.current.update(e);
																}
															},
															[c, U],
														),
														t.useLayoutEffect(function () {
															return function () {
																if (
																	D.current &&
																	"function" == typeof D.current.destroy
																)
																	try {
																		D.current.destroy(), (D.current = null);
																	} catch (e) {}
															};
														}, []),
														t.createElement("div", {
															id: o,
															className: s,
															ref: N,
														})
													);
												};
									return (
										(i.propTypes = {
											id: h.string,
											className: h.string,
											onChange: h.func,
											onBlur: h.func,
											onFocus: h.func,
											onReady: h.func,
											onEscape: h.func,
											onClick: h.func,
											onLoadError: h.func,
											onLoaderStart: h.func,
											onNetworksChange: h.func,
											onConfirm: h.func,
											onCancel: h.func,
											onShippingAddressChange: h.func,
											onShippingRateChange: h.func,
											options: h.object,
										}),
										(i.displayName = r),
										(i.__elementType = e),
										i
									);
								},
								j = "u" < typeof window,
								B = t.createContext(null);
							B.displayName = "EmbeddedCheckoutProviderContext";
							var V = function () {
									var e = t.useContext(B);
									if (!e)
										throw Error(
											"<EmbeddedCheckout> must be used within <EmbeddedCheckoutProvider>",
										);
									return e;
								},
								F = j
									? function (e) {
											var n = e.id,
												r = e.className;
											return (
												V(), t.createElement("div", { id: n, className: r })
											);
										}
									: function (e) {
											var n = e.id,
												r = e.className,
												i = V().embeddedCheckout,
												o = t.useRef(!1),
												a = t.useRef(null);
											return (
												t.useLayoutEffect(
													function () {
														return (
															!o.current &&
																i &&
																null !== a.current &&
																(i.mount(a.current), (o.current = !0)),
															function () {
																if (o.current && i)
																	try {
																		i.unmount(), (o.current = !1);
																	} catch (e) {}
															}
														);
													},
													[i],
												),
												t.createElement("div", { ref: a, id: n, className: r })
											);
										},
								q = L("auBankAccount", j),
								z = L("card", j),
								K = L("cardNumber", j),
								H = L("cardExpiry", j),
								G = L("cardCvc", j),
								W = L("fpxBank", j),
								Y = L("iban", j),
								J = L("idealBank", j),
								X = L("p24Bank", j),
								Q = L("epsBank", j),
								$ = L("payment", j),
								Z = L("expressCheckout", j),
								ee = L("currencySelector", j),
								et = L("paymentRequestButton", j),
								en = L("linkAuthentication", j),
								er = L("address", j),
								ei = L("shippingAddress", j),
								eo = L("paymentMethodMessaging", j),
								ea = L("affirmMessage", j),
								es = L("afterpayClearpayMessage", j);
							(e.AddressElement = er),
								(e.AffirmMessageElement = ea),
								(e.AfterpayClearpayMessageElement = es),
								(e.AuBankAccountElement = q),
								(e.CardCvcElement = G),
								(e.CardElement = z),
								(e.CardExpiryElement = H),
								(e.CardNumberElement = K),
								(e.CurrencySelectorElement = ee),
								(e.CustomCheckoutProvider = k),
								(e.Elements = R),
								(e.ElementsConsumer = A),
								(e.EmbeddedCheckout = F),
								(e.EmbeddedCheckoutProvider = function (e) {
									var n = e.stripe,
										r = e.options,
										i = e.children,
										o = t.useMemo(
											function () {
												return w(
													n,
													"Invalid prop `stripe` supplied to `EmbeddedCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
												);
											},
											[n],
										),
										s = t.useRef(null),
										u = t.useRef(null),
										c = a(t.useState({ embeddedCheckout: null }), 2),
										l = c[0],
										d = c[1];
									t.useEffect(
										function () {
											if (!u.current && !s.current) {
												var e = function (e) {
													u.current ||
														s.current ||
														((u.current = e),
														(s.current = u.current
															.initEmbeddedCheckout(r)
															.then(function (e) {
																d({ embeddedCheckout: e });
															})));
												};
												"async" === o.tag &&
												!u.current &&
												(r.clientSecret || r.fetchClientSecret)
													? o.stripePromise.then(function (t) {
															t && e(t);
														})
													: "sync" === o.tag &&
														!u.current &&
														(r.clientSecret || r.fetchClientSecret) &&
														e(o.stripe);
											}
										},
										[o, r, l, u],
									),
										t.useEffect(
											function () {
												return function () {
													l.embeddedCheckout
														? ((s.current = null), l.embeddedCheckout.destroy())
														: s.current &&
															s.current.then(function () {
																(s.current = null),
																	l.embeddedCheckout &&
																		l.embeddedCheckout.destroy();
															});
												};
											},
											[l.embeddedCheckout],
										),
										t.useEffect(
											function () {
												C(u);
											},
											[u],
										);
									var p = b(n);
									t.useEffect(
										function () {
											null !== p &&
												p !== n &&
												console.warn(
													"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the `stripe` prop after setting it.",
												);
										},
										[p, n],
									);
									var f = b(r);
									return (
										t.useEffect(
											function () {
												if (null != f) {
													if (null == r)
														return void console.warn(
															"Unsupported prop change on EmbeddedCheckoutProvider: You cannot unset options after setting them.",
														);
													void 0 === r.clientSecret &&
														void 0 === r.fetchClientSecret &&
														console.warn(
															"Invalid props passed to EmbeddedCheckoutProvider: You must provide one of either `options.fetchClientSecret` or `options.clientSecret`.",
														),
														null != f.clientSecret &&
															r.clientSecret !== f.clientSecret &&
															console.warn(
																"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the client secret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead.",
															),
														null != f.fetchClientSecret &&
															r.fetchClientSecret !== f.fetchClientSecret &&
															console.warn(
																"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change fetchClientSecret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead.",
															),
														null != f.onComplete &&
															r.onComplete !== f.onComplete &&
															console.warn(
																"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onComplete option after setting it.",
															),
														null != f.onShippingDetailsChange &&
															r.onShippingDetailsChange !==
																f.onShippingDetailsChange &&
															console.warn(
																"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onShippingDetailsChange option after setting it.",
															),
														null != f.onLineItemsChange &&
															r.onLineItemsChange !== f.onLineItemsChange &&
															console.warn(
																"Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onLineItemsChange option after setting it.",
															);
												}
											},
											[f, r],
										),
										t.createElement(B.Provider, { value: l }, i)
									);
								}),
								(e.EpsBankElement = Q),
								(e.ExpressCheckoutElement = Z),
								(e.FpxBankElement = W),
								(e.IbanElement = Y),
								(e.IdealBankElement = J),
								(e.LinkAuthenticationElement = en),
								(e.P24BankElement = X),
								(e.PaymentElement = $),
								(e.PaymentMethodMessagingElement = eo),
								(e.PaymentRequestButtonElement = et),
								(e.ShippingAddressElement = ei),
								(e.useCustomCheckout = function () {
									D(t.useContext(O), "calls useCustomCheckout()");
									var e = t.useContext(N);
									if (!e)
										throw Error(
											"Could not find CustomCheckout Context; You need to wrap the part of your app that calls useCustomCheckout() in an <CustomCheckoutProvider> provider.",
										);
									return e;
								}),
								(e.useElements = function () {
									return x("calls useElements()").elements;
								}),
								(e.useStripe = function () {
									return M("calls useStripe()").stripe;
								});
						}),
						"object" === o._(t)
							? i(t, n(609))
							: "function" == typeof define && define.amd
								? define(["exports", "react"], i)
								: i(
										((r =
											"u" > typeof globalThis
												? globalThis
												: r || self).ReactStripe = {}),
										r.React,
									);
				},
				890: function (e, t) {
					"use strict";
					function n(e) {
						return (n =
							"function" == typeof Symbol && "symbol" == typeof Symbol.iterator
								? function (e) {
										return typeof e;
									}
								: function (e) {
										return e &&
											"function" == typeof Symbol &&
											e.constructor === Symbol &&
											e !== Symbol.prototype
											? "symbol"
											: typeof e;
									})(e);
					}
					var r,
						i = "https://js.stripe.com/v3",
						o = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/,
						a =
							"loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used",
						s = function () {
							for (
								var e = document.querySelectorAll(
										'script[src^="'.concat(i, '"]'),
									),
									t = 0;
								t < e.length;
								t++
							) {
								var n = e[t];
								if (o.test(n.src)) return n;
							}
							return null;
						},
						u = function (e) {
							var t =
									e && !e.advancedFraudSignals
										? "?advancedFraudSignals=false"
										: "",
								n = document.createElement("script");
							n.src = "".concat(i).concat(t);
							var r = document.head || document.body;
							if (!r)
								throw Error(
									"Expected document.body not to be null. Stripe.js requires a <body> element.",
								);
							return r.appendChild(n), n;
						},
						c = function (e, t) {
							e &&
								e._registerWrapper &&
								e._registerWrapper({
									name: "stripe-js",
									version: "3.4.1",
									startTime: t,
								});
						},
						l = null,
						d = null,
						p = null,
						f = function (e, t, n) {
							if (null === e) return null;
							var r = e.apply(void 0, t);
							return c(r, n), r;
						},
						h = function (e) {
							var t =
								"invalid load parameters; expected object of shape\n\n    {advancedFraudSignals: boolean}\n\nbut received\n\n    ".concat(
									JSON.stringify(e),
									"\n",
								);
							if (null === e || "object" !== n(e)) throw Error(t);
							if (
								1 === Object.keys(e).length &&
								"boolean" == typeof e.advancedFraudSignals
							)
								return e;
							throw Error(t);
						},
						m = !1,
						b = function () {
							for (var e, t = arguments.length, n = Array(t), i = 0; i < t; i++)
								n[i] = arguments[i];
							m = !0;
							var o = Date.now();
							return ((e = r),
							null !== l
								? l
								: (l = new Promise(function (t, n) {
										if ("u" < typeof window || "u" < typeof document)
											return void t(null);
										if ((window.Stripe && e && console.warn(a), window.Stripe))
											return void t(window.Stripe);
										try {
											var r,
												i = s();
											i && e
												? console.warn(a)
												: i
													? i &&
														null !== p &&
														null !== d &&
														(i.removeEventListener("load", p),
														i.removeEventListener("error", d),
														null == (r = i.parentNode) || r.removeChild(i),
														(i = u(e)))
													: (i = u(e)),
												(p = function () {
													window.Stripe
														? t(window.Stripe)
														: n(Error("Stripe.js not available"));
												}),
												(d = function () {
													n(Error("Failed to load Stripe.js"));
												}),
												i.addEventListener("load", p),
												i.addEventListener("error", d);
										} catch (e) {
											n(e);
											return;
										}
									})).catch(function (e) {
										return (l = null), Promise.reject(e);
									})).then(function (e) {
								return f(e, n, o);
							});
						};
					(b.setLoadParameters = function (e) {
						if (
							!(
								m &&
								r &&
								Object.keys(h(e)).reduce(function (t, n) {
									var i;
									return t && e[n] === (null == (i = r) ? void 0 : i[n]);
								}, !0)
							)
						) {
							if (m)
								throw Error(
									"You cannot change load parameters after calling loadStripe",
								);
							r = h(e);
						}
					}),
						(t.loadStripe = b);
				},
				696: function (e, t, n) {
					e.exports = n(890);
				},
				844: function (e, t, n) {
					"use strict";
					function r(e) {
						return e && "u" > typeof Symbol && e.constructor === Symbol
							? "symbol"
							: typeof e;
					}
					n.r(t),
						n.d(t, {
							_: function () {
								return r;
							},
						});
				},
				773: function (e, t) {
					"use strict";
					Object.defineProperty(t, "__esModule", { value: !0 });
					var n,
						r,
						i,
						o = { exports: {} },
						a = (o.exports = {});
					function s() {
						throw Error("setTimeout has not been defined");
					}
					function u() {
						throw Error("clearTimeout has not been defined");
					}
					try {
						n = "function" == typeof setTimeout ? setTimeout : s;
					} catch (e) {
						n = s;
					}
					try {
						r = "function" == typeof clearTimeout ? clearTimeout : u;
					} catch (e) {
						r = u;
					}
					function c(e) {
						if (n === setTimeout) return setTimeout(e, 0);
						if ((n === s || !n) && setTimeout)
							return (n = setTimeout), setTimeout(e, 0);
						try {
							return n(e, 0);
						} catch (t) {
							try {
								return n.call(null, e, 0);
							} catch (t) {
								return n.call(this, e, 0);
							}
						}
					}
					var l = [],
						d = !1,
						p = -1;
					function f() {
						d &&
							i &&
							((d = !1),
							i.length ? (l = i.concat(l)) : (p = -1),
							l.length && h());
					}
					function h() {
						if (!d) {
							var e = c(f);
							d = !0;
							for (var t = l.length; t; ) {
								for (i = l, l = []; ++p < t; ) i && i[p].run();
								(p = -1), (t = l.length);
							}
							(i = null),
								(d = !1),
								(function (e) {
									if (r === clearTimeout) return clearTimeout(e);
									if ((r === u || !r) && clearTimeout)
										return (r = clearTimeout), clearTimeout(e);
									try {
										r(e);
									} catch (t) {
										try {
											return r.call(null, e);
										} catch (t) {
											return r.call(this, e);
										}
									}
								})(e);
						}
					}
					function m(e, t) {
						(this.fun = e), (this.array = t);
					}
					function b() {}
					function v() {}
					(a.nextTick = function (e) {
						var t = Array(arguments.length - 1);
						if (arguments.length > 1)
							for (var n = 1; n < arguments.length; n++)
								t[n - 1] = arguments[n];
						l.push(new m(e, t)), 1 !== l.length || d || c(h);
					}),
						(m.prototype.run = function () {
							this.fun.apply(null, this.array);
						}),
						(a.title = "browser"),
						(a.browser = !0),
						(a.env = {}),
						(a.argv = []),
						(a.version = ""),
						(a.versions = {}),
						(a.on = b),
						(a.addListener = b),
						(a.once = b),
						(a.off = b),
						(a.removeListener = b),
						(a.removeAllListeners = b),
						(a.emit = b),
						(a.prependListener = b),
						(a.prependOnceListener = b),
						(a.listeners = function (e) {
							return [];
						}),
						(a.binding = function (e) {
							throw Error("process.binding is not supported");
						}),
						(a.cwd = function () {
							return "/";
						}),
						(a.chdir = function (e) {
							throw Error("process.chdir is not supported");
						}),
						(a.umask = function () {
							return 0;
						});
					var y = o.exports.browser,
						g = o.exports.binding,
						P = {},
						E = "browser",
						S = "browser",
						w = "browser",
						C = [],
						T = {
							nextTick: o.exports.nextTick,
							title: o.exports.title,
							browser: y,
							env: o.exports.env,
							argv: o.exports.argv,
							version: o.exports.version,
							versions: o.exports.versions,
							on: o.exports.on,
							addListener: o.exports.addListener,
							once: o.exports.once,
							off: o.exports.off,
							removeListener: o.exports.removeListener,
							removeAllListeners: o.exports.removeAllListeners,
							emit: o.exports.emit,
							emitWarning: v,
							prependListener: o.exports.prependListener,
							prependOnceListener: o.exports.prependOnceListener,
							listeners: o.exports.listeners,
							binding: g,
							cwd: o.exports.cwd,
							chdir: o.exports.chdir,
							umask: o.exports.umask,
							exit: v,
							pid: 1,
							features: P,
							kill: v,
							dlopen: v,
							uptime: v,
							memoryUsage: v,
							uvCounters: v,
							platform: E,
							arch: S,
							execPath: w,
							execArgv: C,
						};
					(t.addListener = o.exports.addListener),
						(t.arch = S),
						(t.argv = o.exports.argv),
						(t.binding = g),
						(t.browser = y),
						(t.chdir = o.exports.chdir),
						(t.cwd = o.exports.cwd),
						(t.default = T),
						(t.dlopen = v),
						(t.emit = o.exports.emit),
						(t.emitWarning = v),
						(t.env = o.exports.env),
						(t.execArgv = C),
						(t.execPath = w),
						(t.exit = v),
						(t.features = P),
						(t.kill = v),
						(t.listeners = o.exports.listeners),
						(t.memoryUsage = v),
						(t.nextTick = o.exports.nextTick),
						(t.off = o.exports.off),
						(t.on = o.exports.on),
						(t.once = o.exports.once),
						(t.pid = 1),
						(t.platform = E),
						(t.prependListener = o.exports.prependListener),
						(t.prependOnceListener = o.exports.prependOnceListener),
						(t.removeAllListeners = o.exports.removeAllListeners),
						(t.removeListener = o.exports.removeListener),
						(t.title = o.exports.title),
						(t.umask = o.exports.umask),
						(t.uptime = v),
						(t.uvCounters = v),
						(t.version = o.exports.version),
						(t.versions = o.exports.versions),
						(e.exports = T);
				},
				609: function (e) {
					"use strict";
					e.exports = window.React;
				},
			},
			t = {};
		function n(r) {
			var i = t[r];
			if (void 0 !== i) return i.exports;
			var o = (t[r] = { exports: {} });
			return e[r].call(o.exports, o, o.exports, n), o.exports;
		}
		(n.m = e),
			(n.n = function (e) {
				var t =
					e && e.__esModule
						? function () {
								return e.default;
							}
						: function () {
								return e;
							};
				return n.d(t, { a: t }), t;
			}),
			(n.d = function (e, t) {
				for (var r in t)
					n.o(t, r) &&
						!n.o(e, r) &&
						Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
			}),
			(n.o = function (e, t) {
				return Object.prototype.hasOwnProperty.call(e, t);
			}),
			(n.r = function (e) {
				"u" > typeof Symbol &&
					Symbol.toStringTag &&
					Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
					Object.defineProperty(e, "__esModule", { value: !0 });
			}),
			(n.rv = function () {
				return "1.7.12";
			}),
			(n.ruid = "bundler=rspack@1.7.12"),
			(function () {
				"use strict";
				var e,
					t,
					r,
					i,
					o,
					a,
					s,
					u,
					c,
					l,
					d,
					p,
					f,
					h,
					m = window.ReactJSX,
					b = n(609),
					v = n.n(b),
					y = window.ReactDOM,
					g = n.n(y),
					P = window.ReactUtilities,
					E = window.HeaderScripts,
					S = window.CoreUtilities,
					w = window.ReactRouterDOM;
				function C(e, t, n, r, i, o, a) {
					try {
						var s = e[o](a),
							u = s.value;
					} catch (e) {
						n(e);
						return;
					}
					s.done ? t(u) : Promise.resolve(u).then(r, i);
				}
				function T(e) {
					return function () {
						var t = this,
							n = arguments;
						return new Promise(function (r, i) {
							var o = e.apply(t, n);
							function a(e) {
								C(o, r, i, a, s, "next", e);
							}
							function s(e) {
								C(o, r, i, a, s, "throw", e);
							}
							a(void 0);
						});
					};
				}
				function I(e) {
					if (Array.isArray(e)) return e;
				}
				function R() {
					throw TypeError(
						"Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
					);
				}
				function x(e, t) {
					(null == t || t > e.length) && (t = e.length);
					for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
					return r;
				}
				function A(e, t) {
					if (e) {
						if ("string" == typeof e) return x(e, t);
						var n = Object.prototype.toString.call(e).slice(8, -1);
						if (
							("Object" === n && e.constructor && (n = e.constructor.name),
							"Map" === n || "Set" === n)
						)
							return Array.from(n);
						if (
							"Arguments" === n ||
							/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
						)
							return x(e, t);
					}
				}
				function _(e, t) {
					return (
						I(e) ||
						(function (e, t) {
							var n,
								r,
								i =
									null == e
										? null
										: ("u" > typeof Symbol && e[Symbol.iterator]) ||
											e["@@iterator"];
							if (null != i) {
								var o = [],
									a = !0,
									s = !1;
								try {
									for (
										i = i.call(e);
										!(a = (n = i.next()).done) &&
										(o.push(n.value), !t || o.length !== t);
										a = !0
									);
								} catch (e) {
									(s = !0), (r = e);
								} finally {
									try {
										a || null == i.return || i.return();
									} finally {
										if (s) throw r;
									}
								}
								return o;
							}
						})(e, t) ||
						A(e, t) ||
						R()
					);
				}
				function O(e, t) {
					var n,
						r,
						i,
						o = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						a = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						),
						s = Object.defineProperty;
					return (
						s(a, "next", { value: u(0) }),
						s(a, "throw", { value: u(1) }),
						s(a, "return", { value: u(2) }),
						"function" == typeof Symbol &&
							s(a, Symbol.iterator, {
								value: function () {
									return this;
								},
							}),
						a
					);
					function u(s) {
						return function (u) {
							var c = [s, u];
							if (n) throw TypeError("Generator is already executing.");
							for (; a && ((a = 0), c[0] && (o = 0)), o; )
								try {
									if (
										((n = 1),
										r &&
											(i =
												2 & c[0]
													? r.return
													: c[0]
														? r.throw || ((i = r.return) && i.call(r), 0)
														: r.next) &&
											!(i = i.call(r, c[1])).done)
									)
										return i;
									switch (((r = 0), i && (c = [2 & c[0], i.value]), c[0])) {
										case 0:
										case 1:
											i = c;
											break;
										case 4:
											return o.label++, { value: c[1], done: !1 };
										case 5:
											o.label++, (r = c[1]), (c = [0]);
											continue;
										case 7:
											(c = o.ops.pop()), o.trys.pop();
											continue;
										default:
											if (
												!(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
												(6 === c[0] || 2 === c[0])
											) {
												o = 0;
												continue;
											}
											if (3 === c[0] && (!i || (c[1] > i[0] && c[1] < i[3]))) {
												o.label = c[1];
												break;
											}
											if (6 === c[0] && o.label < i[1]) {
												(o.label = i[1]), (i = c);
												break;
											}
											if (i && o.label < i[2]) {
												(o.label = i[2]), o.ops.push(c);
												break;
											}
											i[2] && o.ops.pop(), o.trys.pop();
											continue;
									}
									c = t.call(e, o);
								} catch (e) {
									(c = [6, e]), (r = 0);
								} finally {
									n = i = 0;
								}
							if (5 & c[0]) throw c[1];
							return { value: c[0] ? c[1] : void 0, done: !0 };
						};
					}
				}
				var D = window.Roblox;
				function N(e, t, n) {
					return (
						t in e
							? Object.defineProperty(e, t, {
									value: n,
									enumerable: !0,
									configurable: !0,
									writable: !0,
								})
							: (e[t] = n),
						e
					);
				}
				var U =
						(((eb = {})[(eb.INVALID = 0)] = "INVALID"),
						(eb[(eb.DEVELOPER_SUBSCRIPTION_PRODUCT = 1)] =
							"DEVELOPER_SUBSCRIPTION_PRODUCT"),
						eb),
					k =
						(((ev = {})[(ev.INVALID = 0)] = "INVALID"),
						(ev[(ev.UNKNOWN = 1)] = "UNKNOWN"),
						(ev[(ev.INVALID_PRODUCT = 2)] = "INVALID_PRODUCT"),
						(ev[(ev.PRODUCT_NOT_FOR_SALE = 3)] = "PRODUCT_NOT_FOR_SALE"),
						(ev[(ev.USER_ALREADY_SUBSCRIBED = 4)] = "USER_ALREADY_SUBSCRIBED"),
						(ev[(ev.SAVED_CC_REQUIRED = 5)] = "SAVED_CC_REQUIRED"),
						(ev[(ev.VPC_REQUIRED = 6)] = "VPC_REQUIRED"),
						(ev[(ev.VPC_PENDING_APPROVAL = 7)] = "VPC_PENDING_APPROVAL"),
						(ev[(ev.INVALID_INPUT = 8)] = "INVALID_INPUT"),
						(ev[(ev.PURCHASE_PLATFORM_NOT_SUPPORTED = 9)] =
							"PURCHASE_PLATFORM_NOT_SUPPORTED"),
						(ev[(ev.INVALID_SALE_LOCATION = 10)] = "INVALID_SALE_LOCATION"),
						(ev[(ev.USER_HAS_SPEND_LIMIT_SET = 11)] =
							"USER_HAS_SPEND_LIMIT_SET"),
						(ev[(ev.RESTRICTED_USER = 12)] = "RESTRICTED_USER"),
						(ev[(ev.UNSUPPORTED_LOCALE = 13)] = "UNSUPPORTED_LOCALE"),
						(ev[(ev.UNAUTHORIZED = 14)] = "UNAUTHORIZED"),
						(ev[(ev.EXCEED_PARENTAL_SPEND_LIMIT = 15)] =
							"EXCEED_PARENTAL_SPEND_LIMIT"),
						ev),
					M =
						(((ey = {}).INVALID = "Invalid"),
						(ey.STRIPE = "Stripe"),
						(ey.APPLEAPPSTORE = "AppleAppStore"),
						(ey.GOOGLEPLAYSTORE = "GooglePlayStore"),
						(ey.CREDITBALANCE = "CreditBalance"),
						(ey.BRAINTREE = "Braintree"),
						ey),
					L = "Text.PerMonth",
					j = "Heading.GetSubscription",
					B = "Action.Subscribe",
					V = "Action.SubscribeWithRobloxCredit",
					F = "Action.SubscribeWithCreditDebitCard",
					q = "Action.SubscribePayAnotherWay",
					z = "Text.Subscribed",
					K = "Error.GenericError",
					H = "Heading.CannotSubscribe",
					G =
						(N((eg = {}), k.INVALID, K),
						N(eg, k.INVALID_INPUT, K),
						N(eg, k.INVALID_PRODUCT, K),
						N(eg, k.INVALID_SALE_LOCATION, K),
						N(eg, k.PURCHASE_PLATFORM_NOT_SUPPORTED, K),
						N(eg, k.RESTRICTED_USER, "Message.CannotPlayInExperience"),
						N(eg, k.SAVED_CC_REQUIRED, K),
						N(eg, k.UNKNOWN, K),
						N(
							eg,
							k.UNSUPPORTED_LOCALE,
							"Message.SubscriptionNotAvailableInCountry",
						),
						N(eg, k.USER_ALREADY_SUBSCRIBED, K),
						N(
							eg,
							k.USER_HAS_SPEND_LIMIT_SET,
							"Message.MonthlySpendRestrictions.SubscriptionUnavailable",
						),
						N(
							eg,
							k.EXCEED_PARENTAL_SPEND_LIMIT,
							"Message.MonthlySpendRestrictionsMonthlyLimitExceed",
						),
						N(eg, k.VPC_PENDING_APPROVAL, K),
						N(eg, k.VPC_REQUIRED, "Message.ParentPermissionVPC"),
						eg),
					W = function () {
						var e,
							t =
								(null == (e = document.getElementById("game-detail-meta-data"))
									? void 0
									: e.dataset) || {};
						return Object.keys(t).reduce(function (e, n) {
							var r = t[n].toLowerCase();
							return (
								"true" === r
									? (e[n] = !0)
									: "false" === r
										? (e[n] = !1)
										: (e[n] = t[n]),
								e
							);
						}, {});
					};
				function Y(e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = null != arguments[t] ? arguments[t] : {},
							r = Object.keys(n);
						"function" == typeof Object.getOwnPropertySymbols &&
							(r = r.concat(
								Object.getOwnPropertySymbols(n).filter(function (e) {
									return Object.getOwnPropertyDescriptor(n, e).enumerable;
								}),
							)),
							r.forEach(function (t) {
								N(e, t, n[t]);
							});
					}
					return e;
				}
				function J(e, t) {
					return null != t && "u" > typeof Symbol && t[Symbol.hasInstance]
						? !!t[Symbol.hasInstance](e)
						: e instanceof t;
				}
				var X = n(844),
					Q = function (e, t) {
						return (Q =
							Object.setPrototypeOf ||
							(J({ __proto__: [] }, Array) &&
								function (e, t) {
									e.__proto__ = t;
								}) ||
							function (e, t) {
								for (var n in t)
									Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
							})(e, t);
					};
				function $(e, t) {
					if ("function" != typeof t && null !== t)
						throw TypeError(
							"Class extends value " +
								String(t) +
								" is not a constructor or null",
						);
					function n() {
						this.constructor = e;
					}
					Q(e, t),
						(e.prototype =
							null === t
								? Object.create(t)
								: ((n.prototype = t.prototype), new n()));
				}
				var Z = function () {
					return (Z =
						Object.assign ||
						function (e) {
							for (var t, n = 1, r = arguments.length; n < r; n++)
								for (var i in (t = arguments[n]))
									Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
							return e;
						}).apply(this, arguments);
				};
				function ee(e, t, n, r) {
					return new (n || (n = Promise))(function (i, o) {
						function a(e) {
							try {
								u(r.next(e));
							} catch (e) {
								o(e);
							}
						}
						function s(e) {
							try {
								u(r.throw(e));
							} catch (e) {
								o(e);
							}
						}
						function u(e) {
							var t;
							e.done
								? i(e.value)
								: (J((t = e.value), n)
										? t
										: new n(function (e) {
												e(t);
											})
									).then(a, s);
						}
						u((r = r.apply(e, t || [])).next());
					});
				}
				function et(e, t) {
					var n,
						r,
						i,
						o = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						a = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						);
					return (
						(a.next = s(0)),
						(a.throw = s(1)),
						(a.return = s(2)),
						"function" == typeof Symbol &&
							(a[Symbol.iterator] = function () {
								return this;
							}),
						a
					);
					function s(s) {
						return function (u) {
							var c = [s, u];
							if (n) throw TypeError("Generator is already executing.");
							for (; a && ((a = 0), c[0] && (o = 0)), o; )
								try {
									if (
										((n = 1),
										r &&
											(i =
												2 & c[0]
													? r.return
													: c[0]
														? r.throw || ((i = r.return) && i.call(r), 0)
														: r.next) &&
											!(i = i.call(r, c[1])).done)
									)
										return i;
									switch (((r = 0), i && (c = [2 & c[0], i.value]), c[0])) {
										case 0:
										case 1:
											i = c;
											break;
										case 4:
											return o.label++, { value: c[1], done: !1 };
										case 5:
											o.label++, (r = c[1]), (c = [0]);
											continue;
										case 7:
											(c = o.ops.pop()), o.trys.pop();
											continue;
										default:
											if (
												!(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
												(6 === c[0] || 2 === c[0])
											) {
												o = 0;
												continue;
											}
											if (3 === c[0] && (!i || (c[1] > i[0] && c[1] < i[3]))) {
												o.label = c[1];
												break;
											}
											if (6 === c[0] && o.label < i[1]) {
												(o.label = i[1]), (i = c);
												break;
											}
											if (i && o.label < i[2]) {
												(o.label = i[2]), o.ops.push(c);
												break;
											}
											i[2] && o.ops.pop(), o.trys.pop();
											continue;
									}
									c = t.call(e, o);
								} catch (e) {
									(c = [6, e]), (r = 0);
								} finally {
									n = i = 0;
								}
							if (5 & c[0]) throw c[1];
							return { value: c[0] ? c[1] : void 0, done: !0 };
						};
					}
				}
				function en(e, t, n) {
					if (n || 2 == arguments.length)
						for (var r, i = 0, o = t.length; i < o; i++)
							(!r && i in t) ||
								(r || (r = Array.prototype.slice.call(t, 0, i)), (r[i] = t[i]));
					return e.concat(r || Array.prototype.slice.call(t));
				}
				"function" == typeof SuppressedError && SuppressedError;
				var er = { envName: "" },
					ei = !1,
					eo = function () {
						try {
							if ("u" < typeof window) return Z({}, er);
							var e = localStorage.getItem("Roblox.MrRouterConfig");
							if (null == e) return Z({}, er);
							var t = JSON.parse(e);
							if (
								"object" != (void 0 === t ? "undefined" : (0, X._)(t)) ||
								null === t
							)
								return Z({}, er);
							var n = Z(
								Z({}, er),
								"envName" in t &&
									"string" == typeof t.envName && { envName: t.envName },
							);
							return (
								n.envName &&
									!ei &&
									((ei = !0),
									console.warn(
										'[MrRouter] Routing to non-production environment: "'.concat(
											n.envName,
											'"',
										),
									)),
								n
							);
						} catch (e) {
							return Z({}, er);
						}
					},
					ea = "mrrouter-env",
					es = "tracestate",
					eu = "traceparent",
					ec = function (e) {
						var t = e.indexOf("=");
						return (-1 === t ? e : e.slice(0, t)).trim();
					},
					el = function (e, t) {
						var n = "".concat(ea, "=").concat(encodeURIComponent(t)),
							r = null == e ? void 0 : e.trim(),
							i = r ? r.split(",") : [],
							o = i.findIndex(function (e) {
								return ec(e) === ea;
							});
						if (-1 === o)
							return en(
								en(
									[],
									i.map(function (e) {
										return e.trim();
									}),
									!0,
								),
								[n],
								!1,
							).join(",");
						var a = i
							.filter(function (e) {
								return ec(e) !== ea;
							})
							.map(function (e) {
								return e.trim();
							});
						return a.splice(o, 0, n), a.join(",");
					},
					ed = function (e) {
						var t = new Uint8Array(e);
						return (
							crypto.getRandomValues(t),
							Array.from(t, function (e) {
								return e.toString(16).padStart(2, "0");
							}).join("")
						);
					},
					ep = "u" > typeof crypto && "function" == typeof crypto.randomUUID,
					ef = function () {
						return ep
							? crypto.randomUUID().replaceAll("-", "").slice(0, 32)
							: ed(16);
					},
					eh = function () {
						return ep
							? crypto.randomUUID().replaceAll("-", "").slice(0, 16)
							: ed(8);
					},
					em = function (e) {
						var t = eo().envName;
						if (t.length > 0 && ((e[es] = el(e[es], t)), !e[eu])) {
							var n = ef(),
								r = eh();
							e[eu] = "00-".concat(n, "-").concat(r, "-01");
						}
					};
				n(773);
				var eb,
					ev,
					ey,
					eg,
					eP,
					eE = function (e) {
						return e
							.replace(/#.*$/, "")
							.replace(/\?.*$/, "")
							.replace(/\/\d+/, "/number");
					},
					eS = function (e, t) {
						return (
							!1 === t.ok &&
								!1 === [401, 403, 404].includes(t.status) &&
								e(Error("Network error"), {
									tags: {
										apiUrl: eE(t.url),
										apiStatus: null == t ? void 0 : t.status,
										cors: !1,
									},
								}),
							t
						);
					},
					ew = function (e, t) {
						e(Error("Network error"), { tags: { apiUrl: eE(t), cors: !0 } });
					},
					eC = (function () {
						function e(e) {
							this.captureException = e;
						}
						return (
							(e.prototype.post = function (e) {
								return ee(this, void 0, void 0, function () {
									return et(this, function (t) {
										return [2, eS(this.captureException, e.response)];
									});
								});
							}),
							(e.prototype.onError = function (e) {
								return ee(this, void 0, void 0, function () {
									return et(this, function (t) {
										return ew(this.captureException, e.url), [2];
									});
								});
							}),
							e
						);
					})(),
					eT = function (e) {
						if (document) {
							var t,
								n,
								r = document.getElementById("hba-frame");
							return (
								null === r &&
									(((t = document.createElement("iframe")).id = "hba-frame"),
									(t.style.cssText =
										"position: fixed; top: 0; left: 0; width: 0%; height: 0%; z-index: -1"),
									(t.src = "https://www.".concat(e, "/hba/iframe")),
									(n = t),
									(r = (null == document ? void 0 : document.body)
										? document.body.appendChild(n)
										: null)),
								r
							);
						}
						return null;
					},
					eI = function () {
						var e = window.location.hostname.split(".").slice(0, -2).join(".");
						return e.includes("create")
							? "creator_hub"
							: e.includes("advertise")
								? "ads_manager"
								: "creator_hub";
					},
					eR = function (e, t) {
						try {
							fetch(
								"https://apis.".concat(
									e,
									"/account-security-service/v1/metrics/record",
								),
								{
									method: "POST",
									body: JSON.stringify({
										name: "load_time_hba_frame",
										value: t,
										labelValues: { origin_site: eI() },
									}),
								},
							);
						} catch (e) {}
					},
					ex = function (e, t) {
						try {
							fetch(
								"https://apis.".concat(
									e,
									"/account-security-service/v1/metrics/record",
								),
								{
									method: "POST",
									body: JSON.stringify({
										name: "response_time_hba_frame",
										value: t,
										labelValues: { origin_site: eI() },
									}),
								},
							);
						} catch (e) {}
					},
					eA = function (e, t, n) {
						return (
							void 0 === n && (n = 1500),
							new Promise(function (r, i) {
								var o,
									a,
									s = performance.now(),
									u = window.setTimeout(function () {
										eR(e, performance.now() - s),
											(function (e) {
												try {
													fetch(
														"https://apis.".concat(
															e,
															"/account-security-service/v1/metrics/record",
														),
														{
															method: "POST",
															body: JSON.stringify({
																name: "event_hba_frame",
																value: 1,
																labelValues: {
																	event_type: "FrameLoadTimedOut",
																	origin_site: eI(),
																},
															}),
														},
													);
												} catch (e) {}
											})(e),
											i(Error("Promise timed out after ".concat(n, " ms")));
									}, n),
									c = (o = function (t) {
										var n = t.data;
										t.origin === "https://www.".concat(e) &&
											"dataFromHbaFrame" === n.msg &&
											"loaded" === n.data.type &&
											(window.removeEventListener("message", o, !1),
											window.clearTimeout(u),
											eR(e, performance.now() - s),
											r());
									});
								window.addEventListener("message", c, !1),
									null == (a = t.contentWindow) ||
										a.postMessage(
											{ msg: "checkLoadedRequest" },
											"https://www.".concat(e),
										);
							})
						);
					},
					e_ = function (e, t, n, r, i, o, a) {
						var s;
						if ((void 0 === a && (a = 100), window)) {
							var u,
								c = performance.now(),
								l = window.setTimeout(function () {
									ex(n, performance.now() - c),
										(function (e) {
											try {
												fetch(
													"https://apis.".concat(
														e,
														"/account-security-service/v1/metrics/record",
													),
													{
														method: "POST",
														body: JSON.stringify({
															name: "event_hba_frame",
															value: 1,
															labelValues: {
																event_type: "FrameResponseTimedOut",
																origin_site: eI(),
															},
														}),
													},
												);
											} catch (e) {}
										})(n),
										e({ url: i.url, init: i.init });
								}, a),
								d = (u = function (t) {
									var r = t.data,
										a = i.url,
										s = i.init;
									if (
										t.origin === "https://www.".concat(n) &&
										"dataFromHbaFrame" === r.msg &&
										"batHeader" === r.data.type &&
										(!r.data.identifier || r.data.identifier === o)
									)
										if (!r.data.isError && r.data.batHeader) {
											window.clearTimeout(l),
												window.removeEventListener("message", u, !1),
												ex(n, performance.now() - c);
											var d = r.data.batHeader;
											e({
												url: a,
												init: Z(Z({}, s), {
													headers: Z(Z({}, s.headers), {
														"x-bound-auth-token": d["x-bound-auth-token"],
													}),
												}),
											});
										} else
											window.clearTimeout(l),
												window.removeEventListener("message", u, !1),
												ex(n, performance.now() - c),
												e({ url: a, init: s });
								});
							window.addEventListener("message", d, !1),
								null == (s = r.contentWindow) ||
									s.postMessage(
										{
											msg: "signSubdomainRequest",
											identifier: o,
											serializedSubdomainRequestData: JSON.stringify({
												url: i.url,
												requestInit: i.init,
											}),
										},
										"https://www.".concat(n),
									);
						}
					},
					eO = function () {
						return crypto.randomUUID();
					},
					eD = (function () {
						function e(e, t, n) {
							void 0 === t && (t = 1500),
								void 0 === n && (n = 100),
								(this.robloxSiteDomain = e),
								(this.hbaFrameAlreadyLoaded = !1),
								(this.hbaFrameLoadFailed = !1),
								(this.hbaFrame = null),
								(this.loadTimeOut = t),
								(this.dataTimeOut = n);
						}
						return (
							(e.prototype.getOrCreateHbaFrame = function () {
								return eT(this.robloxSiteDomain);
							}),
							(e.prototype.pre = function (e) {
								var t = this;
								return new Promise(function (n, r) {
									var i = e.url,
										o = e.init;
									if (
										((t.hbaFrame = t.getOrCreateHbaFrame()),
										null !== t.hbaFrame)
									) {
										var a = eO();
										t.hbaFrameAlreadyLoaded
											? e_(
													n,
													0,
													t.robloxSiteDomain,
													t.hbaFrame,
													e,
													a,
													t.dataTimeOut,
												)
											: t.hbaFrameLoadFailed
												? n({ url: i, init: o })
												: eA(t.robloxSiteDomain, t.hbaFrame, t.loadTimeOut)
														.then(function () {
															t.hbaFrame
																? ((t.hbaFrameAlreadyLoaded = !0),
																	e_(
																		n,
																		0,
																		t.robloxSiteDomain,
																		t.hbaFrame,
																		e,
																		a,
																		t.dataTimeOut,
																	))
																: n({ url: i, init: o });
														})
														.catch(function () {
															(t.hbaFrameLoadFailed = !0),
																n({ url: i, init: o });
														});
									} else n({ url: i, init: o });
								});
							}),
							e
						);
					})();
				((t = eP || (eP = {})).UNKNOWN = "unknown"),
					(t.INVALIDATED = "invalidated"),
					(t.ABANDONED = "abandoned"),
					(t.LOADFAILED = "loadfailed");
				var eN = (function (e) {
						function t(t) {
							var n =
								e.call(
									this,
									"challenge error for challenge kind ".concat(t.kind),
								) || this;
							return (n.parameters = t), n;
						}
						return (
							$(t, e),
							(t.prototype.match = function (e) {
								return (
									this.parameters.kind === e.parameters.kind &&
									JSON.stringify(this.parameters.data) ===
										JSON.stringify(e.parameters.data)
								);
							}),
							(t.prototype.matchAbandoned = function (e) {
								return this.match(e) && e.parameters.kind === eP.ABANDONED;
							}),
							t
						);
					})(Error),
					eU = "rblx-challenge-id",
					ek = "rblx-challenge-type",
					eM = "rblx-challenge-metadata",
					eL = function (e, t) {
						return (
							403 === e.status &&
							e.headers.has(eU) &&
							e.headers.has(ek) &&
							e.headers.has(eM) &&
							"iframe" === t
						);
					},
					ej = function (e) {
						var t,
							n,
							r,
							i,
							o,
							a,
							s,
							u,
							c,
							l = e.url,
							d = e.request,
							p = e.response,
							f = e.robloxSiteDomain,
							h =
								((o = new URLSearchParams([
									["challenge-type", "generic"],
									["dark-mode", "true"],
									["barista-mode", "true"],
									[
										"generic-challenge-type",
										null != (t = p.headers.get(ek)) ? t : "",
									],
									[
										"generic-challenge-id",
										null != (n = p.headers.get(eU)) ? n : "",
									],
									[
										"challenge-metadata-json",
										null != (r = p.headers.get(eM)) ? r : "",
									],
									[
										"origin",
										null !=
										(i = window.location.hostname
											.split(".")
											.slice(0, -2)
											.join("."))
											? i
											: "",
									],
								])),
								(a = new URL(
									"https://www."
										.concat(f, "/challenge/cdn/hybrid?")
										.concat(o.toString()),
								)),
								((s = document.createElement("iframe")).id = "challenge-frame"),
								(s.allowFullscreen = !0),
								s.setAttribute("allowtransparency", "true"),
								s.setAttribute(
									"allow",
									"publickey-credentials-get;publickey-credentials-create",
								),
								(s.style.cssText =
									"position: fixed; top: 0; left: 0; width: 100%; height: 100%; visibility: hidden; color-scheme: normal; border: none; z-index: 2147483647;"),
								(s.src = a.toString()),
								(s.onload = function () {
									s.style.visibility = "visible";
								}),
								(u = s),
								document && document.body
									? document.body.appendChild(u)
									: null);
						return new Promise(function (e, t) {
							window &&
								h &&
								((c = function (n) {
									var r, i, o, a, s, u, c, f, h, m, b;
									if (n.data && n.data.genericChallengeResponse)
										switch (n.data.genericChallengeResponse.type) {
											case "challengeAbandoned":
												t(
													new eN({
														kind: eP.ABANDONED,
														data: {
															challengeType:
																null != (r = p.headers.get(ek)) ? r : "",
														},
													}),
												);
												break;
											case "challengeDisplayed":
												break;
											case "challengeCompleted":
												(c = n.data.genericChallengeResponse.data)
													.challengeType && c.metadata
													? e(
															((f = c.metadata),
															fetch(
																l,
																Z(Z({}, d), {
																	headers: Z(
																		Z({}, d.headers),
																		(((h = {})[eU] =
																			null != (m = p.headers.get(eU)) ? m : ""),
																		(h[eM] = btoa(JSON.stringify(f))),
																		(h[ek] =
																			null != (b = p.headers.get(ek)) ? b : ""),
																		h),
																	),
																}),
															)),
														)
													: t(
															new eN({
																kind: eP.UNKNOWN,
																data: {
																	challengeType:
																		null != (i = p.headers.get(ek)) ? i : "",
																},
															}),
														);
												break;
											case "challengeInvalidated":
												t(
													(c = n.data.genericChallengeResponse.data) &&
														c.challengeType &&
														c.metadata
														? new eN({ kind: eP.INVALIDATED, data: c })
														: new eN({
																kind: eP.INVALIDATED,
																data: {
																	challengeType:
																		null != (o = p.headers.get(ek)) ? o : "",
																},
															}),
												);
												break;
											case "challengeParsed":
												!1 ===
													(c = n.data.genericChallengeResponse.data).parsed &&
													t(
														new eN({
															kind: eP.UNKNOWN,
															data: {
																challengeType:
																	null != (a = p.headers.get(ek)) ? a : "",
															},
														}),
													);
												break;
											case "challengeInitialized":
												!1 ===
													(c = n.data.genericChallengeResponse.data)
														.initialized &&
													t(
														new eN({
															kind: eP.UNKNOWN,
															data: {
																challengeType:
																	null != (s = p.headers.get(ek)) ? s : "",
															},
														}),
													);
												break;
											case "challengePageLoaded":
												!1 ===
													(c = n.data.genericChallengeResponse.data)
														.pageLoaded &&
													t(
														new eN({
															kind: eP.LOADFAILED,
															data: {
																challengeType:
																	null != (u = p.headers.get(ek)) ? u : "",
															},
														}),
													);
										}
								}),
								window.addEventListener("message", c, !1));
						}).finally(function () {
							null == h || h.remove(),
								c && window.removeEventListener("message", c, !1);
						});
					},
					eB = (function () {
						function e(e, t) {
							void 0 === t && (t = "iframe"),
								(this.robloxSiteDomain = e),
								(this.genericChallengeMiddlewareType = t);
						}
						return (
							(e.prototype.post = function (e) {
								var t = e.url,
									n = e.init,
									r = e.response;
								return eL(r, this.genericChallengeMiddlewareType)
									? ej({
											url: t,
											request: n,
											response: r,
											robloxSiteDomain: this.robloxSiteDomain,
										})
									: Promise.resolve(r);
							}),
							e
						);
					})(),
					eV = "x-csrf-token",
					eF = ["POST", "PATCH", "DELETE", "PUT"],
					eq = function (e) {
						return 403 === e.status && null !== e.headers.get(eV);
					},
					ez = function () {
						var e,
							t = "";
						try {
							"u" > typeof window &&
								(t = null != (e = localStorage.getItem(eV)) ? e : "");
						} catch (e) {
							console.warn(
								"Error reading localStorage key “".concat(eV, "”:"),
								e,
							);
						}
						return t;
					},
					eK = ez(),
					eH = function (e) {
						try {
							(eK = e), "u" > typeof window && localStorage.setItem(eV, e);
						} catch (e) {
							console.warn(
								"Error setting localStorage key “".concat(eV, "”:"),
								e,
							);
						}
					},
					eG = function (e) {
						var t = e.elapsedTime,
							n = e.url,
							r = e.status,
							i = e.schemaPath,
							o = e.baseUrl;
						return {
							eventName: "apiVitals",
							parameters: Z(
								{ elapsedTime: String(t), apiUrl: n, statusCode: String(r) },
								void 0 === i
									? {}
									: {
											schemaPath: o
												? ""
														.concat(o.replace(/\/+$/, ""), "/")
														.concat(i.replace(/^\/+/, ""))
												: i,
										},
							),
						};
					},
					eW = (function () {
						function e(e, t) {
							(this.unifiedLogger = e), (this.baseUrl = t);
						}
						return (
							(e.prototype.post = function (e) {
								return (
									eq(e.response) ||
										this.unifiedLogger.logApiVitalsEvent(
											eG({
												elapsedTime: e.elapsedTime,
												url: e.url,
												status: e.response.status,
												schemaPath: e.schemaPath,
												baseUrl: this.baseUrl,
											}),
										),
									Promise.resolve(e.response)
								);
							}),
							e
						);
					})(),
					eY = (function () {
						function e() {
							this.currentToken = ez();
						}
						return (
							(e.prototype.pre = function (e) {
								var t = e.url,
									n = e.init,
									r = this.currentToken;
								return (
									n.headers &&
										"object" == (0, X._)(n.headers) &&
										eV in n.headers &&
										(r = n.headers[eV]) &&
										((this.currentToken = r), eH(r)),
									n.method && eF.includes(n.method)
										? Promise.resolve({
												url: t,
												init: this.prepareRequestInit(n),
											})
										: Promise.resolve({ url: t, init: n })
								);
							}),
							(e.prototype.post = function (e) {
								var t = e.fetch,
									n = e.url,
									r = e.init,
									i = e.response;
								if (eq(i)) {
									var o = i.headers.get(eV);
									return (
										(this.currentToken = o),
										eH(o),
										t(n, this.prepareRequestInit(r))
									);
								}
								return Promise.resolve(i);
							}),
							(e.prototype.prepareRequestInit = function (e) {
								var t;
								return Z(Z({}, e), {
									headers: Z(
										Z({}, e.headers),
										(((t = {})[eV] = this.currentToken), t),
									),
								});
							}),
							e
						);
					})(),
					eJ = [],
					eX = function (e) {
						eJ = eJ.filter(function (t) {
							return t !== e;
						});
					},
					eQ = function (e) {
						var t = e.url;
						503 === e.status &&
							eJ.forEach(function (e) {
								return e(t);
							});
					},
					e$ = (function () {
						function e() {}
						return (
							(e.prototype.subscribe = function (e) {
								return (
									eJ.push(e),
									function () {
										return eX(e);
									}
								);
							}),
							(e.prototype.unsubscribe = function (e) {
								return eX(e);
							}),
							(e.prototype.post = function (e) {
								var t = e.response;
								return eQ(t), Promise.resolve(t);
							}),
							e
						);
					})(),
					eZ = (function () {
						function e() {}
						return (
							(e.prototype.pre = function (e) {
								var t = e.url,
									n = e.init;
								if (!eo().envName) return Promise.resolve({ url: t, init: n });
								var r = Z({}, n.headers);
								return (
									em(r),
									Promise.resolve({ url: t, init: Z(Z({}, n), { headers: r }) })
								);
							}),
							e
						);
					})(),
					e0 = new eY(),
					e1 = new e$(),
					e2 = [
						function (e) {
							return e.captureException ? new eC(e.captureException) : void 0;
						},
						function (e) {
							return e.robloxSiteDomain && e.enableBoundAuthToken
								? new eD(
										e.robloxSiteDomain,
										e.boundAuthTokenLoadTimeout,
										e.boundAuthTokenDataTimeout,
									)
								: void 0;
						},
						function (e) {
							return e.robloxSiteDomain
								? new eB(e.robloxSiteDomain, e.genericChallengeMiddlewareType)
								: void 0;
						},
						function (e) {
							return e.unifiedLogger
								? new eW(e.unifiedLogger, e.basePath)
								: void 0;
						},
						function () {
							return e0;
						},
						function () {
							return e1;
						},
						function (e) {
							return e.enableMrRouter ? new eZ() : void 0;
						},
					],
					e4 = (function () {
						function e(e) {
							void 0 === e && (e = {}), (this.configuration = e);
						}
						return (
							Object.defineProperty(e.prototype, "config", {
								set: function (e) {
									this.configuration = e;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "basePath", {
								get: function () {
									return this.configuration.basePath;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "fetchApi", {
								get: function () {
									return (
										this.configuration.fetchApi || window.fetch.bind(window)
									);
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "middleware", {
								get: function () {
									return this.configuration.middleware || [];
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "queryParamsStringify", {
								get: function () {
									return (
										this.configuration.queryParamsStringify ||
										function e(t, n) {
											return (
												void 0 === n && (n = ""),
												Object.keys(t)
													.map(function (r) {
														return (function t(n, r, i) {
															void 0 === i && (i = "");
															var o = i + (i.length ? "[".concat(n, "]") : n);
															if (J(r, Array)) {
																var a = r
																	.map(function (e) {
																		return encodeURIComponent(String(e));
																	})
																	.join("&".concat(encodeURIComponent(o), "="));
																return ""
																	.concat(encodeURIComponent(o), "=")
																	.concat(a);
															}
															return J(r, Set)
																? t(n, Array.from(r), i)
																: J(r, Date)
																	? ""
																			.concat(encodeURIComponent(o), "=")
																			.concat(
																				encodeURIComponent(r.toISOString()),
																			)
																	: J(r, Object)
																		? e(r, o)
																		: ""
																				.concat(encodeURIComponent(o), "=")
																				.concat(encodeURIComponent(String(r)));
														})(r, t[r], n);
													})
													.filter(function (e) {
														return e.length > 0;
													})
													.join("&")
											);
										}
									);
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "username", {
								get: function () {
									return this.configuration.username;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "password", {
								get: function () {
									return this.configuration.password;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "apiKey", {
								get: function () {
									var e = this.configuration.apiKey;
									if (e)
										return "function" == typeof e
											? e
											: function () {
													return e;
												};
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "accessToken", {
								get: function () {
									var e = this,
										t = this.configuration.accessToken;
									if (t)
										return "function" == typeof t
											? t
											: function () {
													return ee(e, void 0, void 0, function () {
														return et(this, function (e) {
															return [2, t];
														});
													});
												};
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "headers", {
								get: function () {
									return this.configuration.headers;
								},
								enumerable: !1,
								configurable: !0,
							}),
							Object.defineProperty(e.prototype, "credentials", {
								get: function () {
									return this.configuration.credentials;
								},
								enumerable: !1,
								configurable: !0,
							}),
							e
						);
					})(),
					e3 = new e4(),
					e5 = (function () {
						function e(e) {
							void 0 === e && (e = e3);
							var t = this;
							(this.configuration = e),
								(this.fetchApi = function (e, n, r) {
									return ee(t, void 0, void 0, function () {
										var t,
											i,
											o,
											a,
											s,
											u,
											c,
											l,
											d,
											p,
											f,
											h,
											m,
											b = this;
										return et(this, function (v) {
											switch (v.label) {
												case 0:
													(t = function (e, t) {
														return b.fetchApi(e, t, r);
													}),
														(i = { url: e, init: n }),
														(o = 0),
														(a = this.middleware),
														(v.label = 1);
												case 1:
													return o < a.length
														? (m = a[o]).pre
															? [4, m.pre(Z({ fetch: t }, i))]
															: [3, 3]
														: [3, 4];
												case 2:
													(i = v.sent() || i), (v.label = 3);
												case 3:
													return o++, [3, 1];
												case 4:
													(s = void 0), (u = performance.now()), (v.label = 5);
												case 5:
													return (
														v.trys.push([5, 7, , 12]),
														[
															4,
															(this.configuration.fetchApi || fetch)(
																i.url,
																i.init,
															),
														]
													);
												case 6:
													return (
														(s = v.sent()), (c = performance.now()), [3, 12]
													);
												case 7:
													(l = v.sent()),
														(c = performance.now()),
														(d = 0),
														(p = this.middleware),
														(v.label = 8);
												case 8:
													return d < p.length
														? (m = p[d]).onError
															? [
																	4,
																	m.onError({
																		fetch: t,
																		url: i.url,
																		init: i.init,
																		error: l,
																		response: s ? s.clone() : void 0,
																	}),
																]
															: [3, 10]
														: [3, 11];
												case 9:
													(s = v.sent() || s), (v.label = 10);
												case 10:
													return d++, [3, 8];
												case 11:
													if (void 0 === s)
														throw J(l, Error)
															? new e6(
																	l,
																	"The request failed and the interceptors did not return an alternative response",
																)
															: l;
													return [3, 12];
												case 12:
													(f = 0), (h = this.middleware), (v.label = 13);
												case 13:
													return f < h.length
														? (m = h[f]).post
															? [
																	4,
																	m.post({
																		fetch: t,
																		url: i.url,
																		init: i.init,
																		response: s.clone(),
																		elapsedTime: c - u,
																		schemaPath: r,
																	}),
																]
															: [3, 15]
														: [3, 16];
												case 14:
													(s = v.sent() || s), (v.label = 15);
												case 15:
													return f++, [3, 13];
												case 16:
													return [2, s];
											}
										});
									});
								}),
								(this.middleware = e.middleware);
						}
						return (
							(e.prototype.withMiddleware = function () {
								for (var e, t = [], n = 0; n < arguments.length; n++)
									t[n] = arguments[n];
								var r = this.clone();
								return (
									(r.middleware = (e = r.middleware).concat.apply(e, t)), r
								);
							}),
							(e.prototype.withPreMiddleware = function () {
								for (var e = [], t = 0; t < arguments.length; t++)
									e[t] = arguments[t];
								var n = e.map(function (e) {
									return { pre: e };
								});
								return this.withMiddleware.apply(this, n);
							}),
							(e.prototype.withPostMiddleware = function () {
								for (var e = [], t = 0; t < arguments.length; t++)
									e[t] = arguments[t];
								var n = e.map(function (e) {
									return { post: e };
								});
								return this.withMiddleware.apply(this, n);
							}),
							(e.prototype.isJsonMime = function (t) {
								return !!t && e.jsonRegex.test(t);
							}),
							(e.prototype.request = function (e, t) {
								return ee(this, void 0, void 0, function () {
									var n, r, i, o;
									return et(this, function (a) {
										switch (a.label) {
											case 0:
												return [4, this.createFetchParams(e, t)];
											case 1:
												return (
													(r = (n = a.sent()).url),
													(i = n.init),
													[4, this.fetchApi(r, i, e.schemaPath)]
												);
											case 2:
												if ((o = a.sent()) && o.status >= 200 && o.status < 300)
													return [2, o];
												throw new e8(
													o,
													"Response from "
														.concat(o.url, " returned an error code ")
														.concat(o.status),
												);
										}
									});
								});
							}),
							(e.prototype.createFetchParams = function (e, t) {
								return ee(this, void 0, void 0, function () {
									var n,
										r,
										i,
										o,
										a,
										s,
										u,
										c = this;
									return et(this, function (l) {
										var d, p;
										switch (l.label) {
											case 0:
												return (
													(n = this.configuration.basePath + e.path),
													void 0 !== e.query &&
														0 !== Object.keys(e.query).length &&
														(n +=
															"?" +
															this.configuration.queryParamsStringify(e.query)),
													Object.keys(
														(r = Object.assign(
															{},
															this.configuration.headers,
															e.headers,
														)),
													).forEach(function (e) {
														return void 0 === r[e] ? delete r[e] : {};
													}),
													(i =
														"function" == typeof t
															? t
															: function () {
																	return ee(c, void 0, void 0, function () {
																		return et(this, function (e) {
																			return [2, t];
																		});
																	});
																}),
													(o = {
														method: e.method,
														headers: r,
														body: e.body,
														credentials: this.configuration.credentials,
													}),
													(s = [Z({}, o)]),
													[4, i({ init: o, context: e })]
												);
											case 1:
												return (
													(a = Z.apply(void 0, s.concat([l.sent()]))),
													(u = Z(Z({}, a), {
														body:
															((d = a.body),
															("u" > typeof FormData && J(d, FormData)) ||
															J(a.body, URLSearchParams) ||
															((p = a.body), "u" > typeof Blob && J(p, Blob))
																? a.body
																: JSON.stringify(a.body)),
													})),
													[2, { url: n, init: u }]
												);
										}
									});
								});
							}),
							(e.prototype.clone = function () {
								var e = new (0, this.constructor)(this.configuration);
								return (e.middleware = this.middleware.slice()), e;
							}),
							(e.jsonRegex = RegExp(
								"^(:?application/json|[^;/ 	]+/[^;/ 	]+[+]json)[ 	]*(:?;.*)?$",
								"i",
							)),
							e
						);
					})(),
					e8 = (function (e) {
						function t(t, n) {
							var r = e.call(this, n) || this;
							return (r.response = t), (r.name = "ResponseError"), r;
						}
						return $(t, e), t;
					})(Error),
					e6 = (function (e) {
						function t(t, n) {
							var r = e.call(this, n) || this;
							return (r.cause = t), (r.name = "FetchError"), r;
						}
						return $(t, e), t;
					})(Error),
					e7 = (function (e) {
						function t(t, n) {
							var r = e.call(this, n) || this;
							return (r.field = t), (r.name = "RequiredError"), r;
						}
						return $(t, e), t;
					})(Error);
				function e9(e, t) {
					return null != e[t];
				}
				var te = (function () {
						function e(e, t) {
							void 0 === t &&
								(t = function (e) {
									return e;
								}),
								(this.raw = e),
								(this.transformer = t);
						}
						return (
							(e.prototype.value = function () {
								return ee(this, void 0, void 0, function () {
									var e;
									return et(this, function (t) {
										switch (t.label) {
											case 0:
												return (e = this.transformer), [4, this.raw.json()];
											case 1:
												return [2, e.apply(this, [t.sent()])];
										}
									});
								});
							}),
							e
						);
					})(),
					tt = (function () {
						function e(e) {
							this.raw = e;
						}
						return (
							(e.prototype.value = function () {
								return ee(this, void 0, void 0, function () {
									return et(this, function (e) {
										return [2, void 0];
									});
								});
							}),
							e
						);
					})(),
					tn =
						((function (e) {
							this.raw = e;
						}.prototype.value = function () {
							return ee(this, void 0, void 0, function () {
								return et(this, function (e) {
									switch (e.label) {
										case 0:
											return [4, this.raw.blob()];
										case 1:
											return [2, e.sent()];
									}
								});
							});
						}),
						(function (e) {
							this.raw = e;
						}.prototype.value = function () {
							return ee(this, void 0, void 0, function () {
								return et(this, function (e) {
									switch (e.label) {
										case 0:
											return [4, this.raw.text()];
										case 1:
											return [2, e.sent()];
									}
								});
							});
						}),
						(function (e) {
							function t(t) {
								void 0 === t && (t = {});
								var n,
									r = Z({}, t),
									i = r.middleware || [];
								return (
									i.unshift.apply(
										i,
										((n = t),
										e2
											.map(function (e) {
												return e(n);
											})
											.filter(function (e) {
												return e;
											})),
									),
									(r.middleware = i),
									e.call(this, r) || this
								);
							}
							return $(t, e), t;
						})(e4)),
					tr = function (e, t) {
						return (tr =
							Object.setPrototypeOf ||
							(J({ __proto__: [] }, Array) &&
								function (e, t) {
									e.__proto__ = t;
								}) ||
							function (e, t) {
								for (var n in t)
									Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
							})(e, t);
					};
				function ti(e, t) {
					if ("function" != typeof t && null !== t)
						throw TypeError(
							"Class extends value " +
								String(t) +
								" is not a constructor or null",
						);
					function n() {
						this.constructor = e;
					}
					tr(e, t),
						(e.prototype =
							null === t
								? Object.create(t)
								: ((n.prototype = t.prototype), new n()));
				}
				function to(e, t, n, r) {
					return new (n || (n = Promise))(function (i, o) {
						function a(e) {
							try {
								u(r.next(e));
							} catch (e) {
								o(e);
							}
						}
						function s(e) {
							try {
								u(r.throw(e));
							} catch (e) {
								o(e);
							}
						}
						function u(e) {
							var t;
							e.done
								? i(e.value)
								: (J((t = e.value), n)
										? t
										: new n(function (e) {
												e(t);
											})
									).then(a, s);
						}
						u((r = r.apply(e, t || [])).next());
					});
				}
				function ta(e, t) {
					var n,
						r,
						i,
						o = {
							label: 0,
							sent: function () {
								if (1 & i[0]) throw i[1];
								return i[1];
							},
							trys: [],
							ops: [],
						},
						a = Object.create(
							("function" == typeof Iterator ? Iterator : Object).prototype,
						);
					return (
						(a.next = s(0)),
						(a.throw = s(1)),
						(a.return = s(2)),
						"function" == typeof Symbol &&
							(a[Symbol.iterator] = function () {
								return this;
							}),
						a
					);
					function s(s) {
						return function (u) {
							var c = [s, u];
							if (n) throw TypeError("Generator is already executing.");
							for (; a && ((a = 0), c[0] && (o = 0)), o; )
								try {
									if (
										((n = 1),
										r &&
											(i =
												2 & c[0]
													? r.return
													: c[0]
														? r.throw || ((i = r.return) && i.call(r), 0)
														: r.next) &&
											!(i = i.call(r, c[1])).done)
									)
										return i;
									switch (((r = 0), i && (c = [2 & c[0], i.value]), c[0])) {
										case 0:
										case 1:
											i = c;
											break;
										case 4:
											return o.label++, { value: c[1], done: !1 };
										case 5:
											o.label++, (r = c[1]), (c = [0]);
											continue;
										case 7:
											(c = o.ops.pop()), o.trys.pop();
											continue;
										default:
											if (
												!(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
												(6 === c[0] || 2 === c[0])
											) {
												o = 0;
												continue;
											}
											if (3 === c[0] && (!i || (c[1] > i[0] && c[1] < i[3]))) {
												o.label = c[1];
												break;
											}
											if (6 === c[0] && o.label < i[1]) {
												(o.label = i[1]), (i = c);
												break;
											}
											if (i && o.label < i[2]) {
												(o.label = i[2]), o.ops.push(c);
												break;
											}
											i[2] && o.ops.pop(), o.trys.pop();
											continue;
									}
									c = t.call(e, o);
								} catch (e) {
									(c = [6, e]), (r = 0);
								} finally {
									n = i = 0;
								}
							if (5 & c[0]) throw c[1];
							return { value: c[0] ? c[1] : void 0, done: !0 };
						};
					}
				}
				function ts(e) {
					return e;
				}
				"function" == typeof SuppressedError && SuppressedError;
				function tu(e) {
					var t;
					return null == (t = e) ? t : { type: t.type, id: t.id };
				}
				function tc(e) {
					if (void 0 !== e)
						return null === e ? null : { type: e.type, id: e.id };
				}
				function tl(e) {
					var t;
					return null == (t = e)
						? t
						: {
								assetId: t.assetId,
								startTimestampMs: t.startTimestampMs,
								endTimestampMs: t.endTimestampMs,
							};
				}
				function td(e, t) {
					return null == e
						? e
						: { currencyCode: e.currencyCode, units: e.units, nanos: e.nanos };
				}
				function tp(e) {
					return e;
				}
				function tf(e) {
					var t, n;
					return null == (t = e)
						? t
						: {
								offerType: e9(t, "offerType") ? t.offerType : void 0,
								freeTrialOffer: e9(t, "freeTrialOffer")
									? null == (n = t.freeTrialOffer)
										? n
										: {
												periodType: n.periodType,
												duration: n.duration,
												estimatedTrialEndDate: e9(n, "estimatedTrialEndDate")
													? null === n.estimatedTrialEndDate
														? null
														: new Date(n.estimatedTrialEndDate)
													: void 0,
											}
									: void 0,
							};
				}
				function th(e) {
					var t;
					return null == (t = e)
						? t
						: {
								tierId: t.tierId,
								periodIndex: t.periodIndex,
								discountPercent: t.discountPercent,
							};
				}
				function tm(e) {
					var t, n, r, i, o, a, s, u, c;
					return null == (t = e)
						? t
						: {
								productKey: tu(t.productKey),
								periodType: t.periodType,
								periodCount: t.periodCount,
								localizedPrice: td(t.localizedPrice),
								localizedPriceDisplayString: t.localizedPriceDisplayString,
								localizedStrikethroughPrice: td(t.localizedStrikethroughPrice),
								localizedStrikethroughPriceDisplayString:
									t.localizedStrikethroughPriceDisplayString,
								productTypeDetails:
									null == (n = t.productTypeDetails)
										? n
										: {
												currencySubscriptionProductDetails: e9(
													n,
													"currencySubscriptionProductDetails",
												)
													? null == (r = n.currencySubscriptionProductDetails)
														? r
														: {
																currencyType: r.currencyType,
																entitledAmountMicros: r.entitledAmountMicros,
															}
													: void 0,
												developerSubscriptionProductDetails: e9(
													n,
													"developerSubscriptionProductDetails",
												)
													? null == (i = n.developerSubscriptionProductDetails)
														? i
														: {
																universeId: i.universeId,
																imageAssetId: i.imageAssetId,
																localizedName: i.localizedName,
																localizedDescription: i.localizedDescription,
															}
													: void 0,
												robloxSubscriptionProductDetails: e9(
													n,
													"robloxSubscriptionProductDetails",
												)
													? null == (o = n.robloxSubscriptionProductDetails)
														? o
														: {
																featureConfig:
																	null == (a = o.featureConfig)
																		? a
																		: {
																				virtualTransactionDiscounts:
																					null === a.virtualTransactionDiscounts
																						? null
																						: a.virtualTransactionDiscounts.map(
																								th,
																							),
																				isRobuxTransferEnabled:
																					a.isRobuxTransferEnabled,
																				isTradingEnabled: a.isTradingEnabled,
																				isUgcPublishingEnabled:
																					a.isUgcPublishingEnabled,
																				privateServerDiscounts:
																					null === a.privateServerDiscounts
																						? null
																						: a.privateServerDiscounts.map(th),
																				currencySubscriptionConfig:
																					null ==
																					(s = a.currencySubscriptionConfig)
																						? s
																						: {
																								currencyType: s.currencyType,
																								entitledAmountMicros:
																									s.entitledAmountMicros,
																							},
																				coreContentPublishingConfig:
																					null ==
																					(u = a.coreContentPublishingConfig)
																						? u
																						: {
																								minimumPeriodIndex:
																									u.minimumPeriodIndex,
																							},
																				isAppThemesEnabled:
																					a.isAppThemesEnabled,
																				isProfileFrameEnabled:
																					a.isProfileFrameEnabled,
																				isAiBackgroundEnabled:
																					a.isAiBackgroundEnabled,
																				robuxTransferConfig:
																					null == (c = a.robuxTransferConfig)
																						? c
																						: {
																								isElevatedLimitEnabled:
																									c.isElevatedLimitEnabled,
																							},
																				referralConfig: a.referralConfig,
																			},
															}
													: void 0,
											},
								eligibleOffers: t.eligibleOffers.map(tf),
							};
				}
				function tb(e) {
					var t;
					return null == (t = e)
						? t
						: {
								planChangeId: t.planChangeId,
								currentSubscriptionProductKey: tu(
									t.currentSubscriptionProductKey,
								),
								targetSubscriptionProductKey: tu(
									t.targetSubscriptionProductKey,
								),
								status: t.status,
								scheduledTimestampMs: t.scheduledTimestampMs,
								createdTimestampMs: t.createdTimestampMs,
								updatedTimestampMs: t.updatedTimestampMs,
							};
				}
				function tv(e) {
					var t;
					return null == (t = e)
						? t
						: {
								referralId: t.referralId,
								senderUserId: t.senderUserId,
								status: t.status,
								createdTimestampMs: t.createdTimestampMs,
							};
				}
				function ty(e) {
					var t, n, r, i, o, a, s;
					return null == (t = e)
						? t
						: {
								subscriptionId: t.subscriptionId,
								productKey: tu(t.productKey),
								periodType: t.periodType,
								displayPrice: td(t.displayPrice),
								recurringDisplayPrice: e9(t, "recurringDisplayPrice")
									? td(t.recurringDisplayPrice)
									: void 0,
								activationTimestampMs: t.activationTimestampMs,
								paidTenureStartTimestampMs: e9(t, "paidTenureStartTimestampMs")
									? t.paidTenureStartTimestampMs
									: void 0,
								expirationTimestampMs: t.expirationTimestampMs,
								nextRenewalTimestampMs: t.nextRenewalTimestampMs,
								paymentProvider: tp(t.paymentProvider),
								purchasePlatform: t.purchasePlatform,
								paymentProfile:
									null == (n = t.paymentProfile)
										? n
										: {
												id: n.id,
												cardInfo:
													null == (r = n.cardInfo)
														? r
														: {
																cardNetwork: r.cardNetwork,
																lastFourDigits: r.lastFourDigits,
																expirationMonth: r.expirationMonth,
																expirationYear: r.expirationYear,
															},
											},
								activeOffers: t.activeOffers.map(tf),
								productTypeMembershipDetails:
									null == (i = t.productTypeMembershipDetails)
										? i
										: {
												robloxSubscriptionMembershipDetails: e9(
													i,
													"robloxSubscriptionMembershipDetails",
												)
													? null == (o = i.robloxSubscriptionMembershipDetails)
														? o
														: {
																features:
																	null == (a = o.features)
																		? a
																		: {
																				productType: a.productType,
																				virtualTransactionDiscountTierId:
																					a.virtualTransactionDiscountTierId,
																				isRobuxTransferEnabled:
																					a.isRobuxTransferEnabled,
																				isTradingEnabled: a.isTradingEnabled,
																				isUgcPublishingEnabled:
																					a.isUgcPublishingEnabled,
																				privateServerDiscountTierId:
																					a.privateServerDiscountTierId,
																				isCoreContentPublishingEnabled:
																					a.isCoreContentPublishingEnabled,
																				isAppThemesEnabled:
																					a.isAppThemesEnabled,
																				isProfileFrameEnabled:
																					a.isProfileFrameEnabled,
																				isAiBackgroundEnabled:
																					a.isAiBackgroundEnabled,
																				isRobuxTransferElevatedLimitEnabled:
																					a.isRobuxTransferElevatedLimitEnabled,
																			},
																currencySubscriptionBenefit:
																	null == (s = o.currencySubscriptionBenefit)
																		? s
																		: {
																				currencyType: s.currencyType,
																				entitledAmountMicrosPerGrantingPeriod:
																					s.entitledAmountMicrosPerGrantingPeriod,
																				grantingPeriodType:
																					s.grantingPeriodType,
																			},
															}
													: void 0,
											},
								productInfo: tm(t.productInfo),
							};
				}
				var tg = e5;
				function tP() {
					return (null !== tg && tg.apply(this, arguments)) || this;
				}
				ti(tP, tg),
					(tP.prototype.subscriptionEventsClaimEventEasterEggRaw = function (
						e,
						t,
					) {
						return to(this, void 0, void 0, function () {
							var n, r;
							return ta(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(n = {}),
											((r = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/easter-egg/claim",
														schemaPath: "/v2/events/easter-egg/claim",
														method: "POST",
														headers: r,
														query: n,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: tc(
																				e.subscriptionProductKey,
																			),
																		};
														})(e.claimEventEasterEggRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new te(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: e9(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsClaimEventEasterEgg = function () {
						return to(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								ta(this, function (n) {
									switch (n.label) {
										case 0:
											return [
												4,
												this.subscriptionEventsClaimEventEasterEggRaw(e, t),
											];
										case 1:
											return [4, n.sent().value()];
										case 2:
											return [2, n.sent()];
									}
								})
							);
						});
					}),
					(tP.prototype.subscriptionEventsClaimEventSubscriptionRaw = function (
						e,
						t,
					) {
						return to(this, void 0, void 0, function () {
							var n, r;
							return ta(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(n = {}),
											((r = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/claim",
														schemaPath: "/v2/events/claim",
														method: "POST",
														headers: r,
														query: n,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: tc(
																				e.subscriptionProductKey,
																			),
																		};
														})(e.claimEventSubscriptionRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new te(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: e9(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsClaimEventSubscription = function () {
						return to(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								ta(this, function (n) {
									switch (n.label) {
										case 0:
											return [
												4,
												this.subscriptionEventsClaimEventSubscriptionRaw(e, t),
											];
										case 1:
											return [4, n.sent().value()];
										case 2:
											return [2, n.sent()];
									}
								})
							);
						});
					}),
					(tP.prototype.subscriptionEventsClaimItemRaw = function (e, t) {
						return to(this, void 0, void 0, function () {
							var n, r;
							return ta(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(n = {}),
											((r = {})["Content-Type"] =
												"application/json-patch+json"),
											[
												4,
												this.request(
													{
														path: "/v2/events/items/claim",
														schemaPath: "/v2/events/items/claim",
														method: "POST",
														headers: r,
														query: n,
														body: (function (e) {
															if (void 0 !== e)
																return null === e
																	? null
																	: {
																			eventType: e.eventType,
																			subscriptionProductKey: tc(
																				e.subscriptionProductKey,
																			),
																			assetId: e.assetId,
																		};
														})(e.claimItemRequest),
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new te(i.sent(), function (e) {
												return null == e ? e : { status: e.status };
											}),
										];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsClaimItem = function () {
						return to(this, arguments, void 0, function (e, t) {
							return (
								void 0 === e && (e = {}),
								ta(this, function (n) {
									switch (n.label) {
										case 0:
											return [4, this.subscriptionEventsClaimItemRaw(e, t)];
										case 1:
											return [4, n.sent().value()];
										case 2:
											return [2, n.sent()];
									}
								})
							);
						});
					}),
					(tP.prototype.subscriptionEventsGetEventEligibilityRaw = function (
						e,
						t,
					) {
						return to(this, void 0, void 0, function () {
							var n, r;
							return ta(this, function (i) {
								switch (i.label) {
									case 0:
										if (null === e.eventType || void 0 === e.eventType)
											throw new e7(
												"eventType",
												"Required parameter requestParameters.eventType was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										if (
											null === e.subscriptionProductType ||
											void 0 === e.subscriptionProductType
										)
											throw new e7(
												"subscriptionProductType",
												"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										if (
											null === e.subscriptionProductId ||
											void 0 === e.subscriptionProductId
										)
											throw new e7(
												"subscriptionProductId",
												"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionEventsGetEventEligibility.",
											);
										return (
											(n = {}),
											(r = {}),
											[
												4,
												this.request(
													{
														path: "/v2/events/{eventType}/products/{subscriptionProductType}/{subscriptionProductId}/eligibility"
															.replace(
																"{".concat("eventType", "}"),
																encodeURIComponent(String(e.eventType)),
															)
															.replace(
																"{".concat("subscriptionProductType", "}"),
																encodeURIComponent(
																	String(e.subscriptionProductType),
																),
															)
															.replace(
																"{".concat("subscriptionProductId", "}"),
																encodeURIComponent(
																	String(e.subscriptionProductId),
																),
															),
														schemaPath:
															"/v2/events/{eventType}/products/{subscriptionProductType}/{subscriptionProductId}/eligibility",
														method: "GET",
														headers: r,
														query: n,
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new te(i.sent(), function (e) {
												return null == e
													? e
													: {
															status: e.status,
															reason: e9(e, "reason") ? e.reason : void 0,
														};
											}),
										];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsGetEventEligibility = function (
						e,
						t,
					) {
						return to(this, void 0, void 0, function () {
							return ta(this, function (n) {
								switch (n.label) {
									case 0:
										return [
											4,
											this.subscriptionEventsGetEventEligibilityRaw(e, t),
										];
									case 1:
										return [4, n.sent().value()];
									case 2:
										return [2, n.sent()];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsListEventItemsRaw = function (e, t) {
						return to(this, void 0, void 0, function () {
							var n, r;
							return ta(this, function (i) {
								switch (i.label) {
									case 0:
										if (null === e.eventType || void 0 === e.eventType)
											throw new e7(
												"eventType",
												"Required parameter requestParameters.eventType was null or undefined when calling subscriptionEventsListEventItems.",
											);
										return (
											(n = {}),
											(r = {}),
											[
												4,
												this.request(
													{
														path: "/v2/events/{eventType}/items".replace(
															"{".concat("eventType", "}"),
															encodeURIComponent(String(e.eventType)),
														),
														schemaPath: "/v2/events/{eventType}/items",
														method: "GET",
														headers: r,
														query: n,
													},
													t,
												),
											]
										);
									case 1:
										return [
											2,
											new te(i.sent(), function (e) {
												return null == e ? e : { items: e.items.map(tl) };
											}),
										];
								}
							});
						});
					}),
					(tP.prototype.subscriptionEventsListEventItems = function (e, t) {
						return to(this, void 0, void 0, function () {
							return ta(this, function (n) {
								switch (n.label) {
									case 0:
										return [4, this.subscriptionEventsListEventItemsRaw(e, t)];
									case 1:
										return [4, n.sent().value()];
									case 2:
										return [2, n.sent()];
								}
							});
						});
					});
				var tE = (function (e) {
						function t() {
							return (null !== e && e.apply(this, arguments)) || this;
						}
						return (
							ti(t, e),
							(t.prototype.subscriptionsV2CancelSubscriptionPlanChangeRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new e7(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2CancelSubscriptionPlanChange.",
														);
													return (
														(n = {}),
														((r = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/cancel-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/cancel-plan-change",
																	method: "POST",
																	headers: r,
																	query: n,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: { planChangeId: e.planChangeId };
																	})(e.cancelSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [2, new tt(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CancelSubscriptionPlanChange =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2CancelSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return n.sent(), [2];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CheckSubscriptionReferralEligibilityRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(n = {}),
														void 0 !== e.referrerId &&
															(n.referrerId = e.referrerId),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referral-eligibility",
																	schemaPath: "/v2/referral-eligibility",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		eligibility: e.eligibility,
																		ineligibilityReason: e9(
																			e,
																			"ineligibilityReason",
																		)
																			? e.ineligibilityReason
																			: void 0,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CheckSubscriptionReferralEligibility =
								function () {
									return to(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											ta(this, function (n) {
												switch (n.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2CheckSubscriptionReferralEligibilityRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, n.sent().value()];
													case 2:
														return [2, n.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ClaimSubscriptionProductRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new e7(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2ClaimSubscriptionProduct.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new e7(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2ClaimSubscriptionProduct.",
														);
													return (
														(n = {}),
														void 0 !== e.grantType &&
															(n.grantType = e.grantType),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/claim"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}/claim",
																	method: "POST",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [2, new te(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ClaimSubscriptionProduct = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									return ta(this, function (n) {
										switch (n.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2ClaimSubscriptionProductRaw(e, t),
												];
											case 1:
												return [4, n.sent().value()];
											case 2:
												return [2, n.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(n = {}),
														void 0 !== e.referrerId &&
															(n.referrerId = e.referrerId),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referrals",
																	schemaPath: "/v2/referrals",
																	method: "POST",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: { referralId: e.referralId };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferral =
								function () {
									return to(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											ta(this, function (n) {
												switch (n.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2CreateSubscriptionReferralRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, n.sent().value()];
													case 2:
														return [2, n.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralLinkRaw =
								function (e) {
									return to(this, void 0, void 0, function () {
										var t, n;
										return ta(this, function (r) {
											switch (r.label) {
												case 0:
													return (
														(t = {}),
														(n = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referral-links",
																	schemaPath: "/v2/referral-links",
																	method: "POST",
																	headers: n,
																	query: t,
																},
																e,
															),
														]
													);
												case 1:
													return [
														2,
														new te(r.sent(), function (e) {
															return null == e
																? e
																: { deepLinkUrl: e.deepLinkUrl };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2CreateSubscriptionReferralLink =
								function (e) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (t) {
											switch (t.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2CreateSubscriptionReferralLinkRaw(
															e,
														),
													];
												case 1:
													return [4, t.sent().value()];
												case 2:
													return [2, t.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetProductDisplayPriceRaw = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									var n, r;
									return ta(this, function (i) {
										switch (i.label) {
											case 0:
												if (
													null === e.subscriptionProductType ||
													void 0 === e.subscriptionProductType
												)
													throw new e7(
														"subscriptionProductType",
														"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetProductDisplayPrice.",
													);
												if (
													null === e.subscriptionProductId ||
													void 0 === e.subscriptionProductId
												)
													throw new e7(
														"subscriptionProductId",
														"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetProductDisplayPrice.",
													);
												return (
													(n = {}),
													(r = {}),
													void 0 !== e.robloxPlaceId &&
														null !== e.robloxPlaceId &&
														(r["Roblox-Place-Id"] = String(e.robloxPlaceId)),
													[
														4,
														this.request(
															{
																path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/display-price"
																	.replace(
																		"{".concat("subscriptionProductType", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductType),
																		),
																	)
																	.replace(
																		"{".concat("subscriptionProductId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductId),
																		),
																	),
																schemaPath:
																	"/v2/products/{subscriptionProductType}/{subscriptionProductId}/display-price",
																method: "GET",
																headers: r,
																query: n,
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new te(i.sent(), function (e) {
														return null == e
															? e
															: { displayPrice: td(e.displayPrice) };
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetProductDisplayPrice = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									return ta(this, function (n) {
										switch (n.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2GetProductDisplayPriceRaw(e, t),
												];
											case 1:
												return [4, n.sent().value()];
											case 2:
												return [2, n.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetProductPaymentMetadataRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new e7(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetProductPaymentMetadata.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new e7(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetProductPaymentMetadata.",
														);
													return (
														(n = {}),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/payment-metadata"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}/payment-metadata",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		paymentMethods: e.paymentMethods.map(ts),
																		paymentProviders:
																			e.paymentProviders.map(tp),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetProductPaymentMetadata = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									return ta(this, function (n) {
										switch (n.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2GetProductPaymentMetadataRaw(
														e,
														t,
													),
												];
											case 1:
												return [4, n.sent().value()];
											case 2:
												return [2, n.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2GetSubscriptionProductInfoRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionProductType ||
														void 0 === e.subscriptionProductType
													)
														throw new e7(
															"subscriptionProductType",
															"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2GetSubscriptionProductInfo.",
														);
													if (
														null === e.subscriptionProductId ||
														void 0 === e.subscriptionProductId
													)
														throw new e7(
															"subscriptionProductId",
															"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2GetSubscriptionProductInfo.",
														);
													return (
														(n = {}),
														void 0 !== e.referrerId &&
															(n.referrerId = e.referrerId),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}"
																		.replace(
																			"{".concat(
																				"subscriptionProductType",
																				"}",
																			),
																			encodeURIComponent(
																				String(e.subscriptionProductType),
																			),
																		)
																		.replace(
																			"{".concat("subscriptionProductId", "}"),
																			encodeURIComponent(
																				String(e.subscriptionProductId),
																			),
																		),
																	schemaPath:
																		"/v2/products/{subscriptionProductType}/{subscriptionProductId}",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		subscriptionProductInfo: tm(
																			e.subscriptionProductInfo,
																		),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2GetSubscriptionProductInfo =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2GetSubscriptionProductInfoRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, n.sent().value()];
												case 2:
													return [2, n.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListAvailableSubscriptionProductsRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(n = {}),
														void 0 !== e.productType &&
															(n.ProductType = e.productType),
														void 0 !== e.includePurchased &&
															(n.IncludePurchased = e.includePurchased),
														void 0 !== e.includeBundles &&
															(n.IncludeBundles = e.includeBundles),
														void 0 !== e.purchasePlatform &&
															(n.PurchasePlatform = e.purchasePlatform),
														void 0 !== e.skipEligibilityCheck &&
															(n.SkipEligibilityCheck = e.skipEligibilityCheck),
														void 0 !== e.grantType &&
															(n.GrantType = e.grantType),
														void 0 !== e.paymentProvider &&
															(n.PaymentProvider = e.paymentProvider),
														void 0 !== e.includeExtendedTermProducts &&
															(n.IncludeExtendedTermProducts =
																e.includeExtendedTermProducts),
														void 0 !== e.referrerId &&
															(n.ReferrerId = e.referrerId),
														void 0 !== e.includePlanChanges &&
															(n.IncludePlanChanges = e.includePlanChanges),
														void 0 !== e.includeUpgrades &&
															(n.IncludeUpgrades = e.includeUpgrades),
														void 0 !== e.subscriptionId &&
															(n.SubscriptionId = e.subscriptionId),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/products",
																	schemaPath: "/v2/products",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		productKeys: e.productKeys.map(tu),
																		products: e.products.map(tm),
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListAvailableSubscriptionProducts =
								function () {
									return to(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											ta(this, function (n) {
												switch (n.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2ListAvailableSubscriptionProductsRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, n.sent().value()];
													case 2:
														return [2, n.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionPlanChangesRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new e7(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2ListSubscriptionPlanChanges.",
														);
													return (
														(n = {}),
														void 0 !== e.status && (n.status = e.status),
														void 0 !== e.pageSize && (n.pageSize = e.pageSize),
														void 0 !== e.cursor && (n.cursor = e.cursor),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/plan-changes".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/plan-changes",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		planChanges: e.planChanges.map(tb),
																		nextCursor: e.nextCursor,
																		hasMore: e.hasMore,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionPlanChanges =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ListSubscriptionPlanChangesRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, n.sent().value()];
												case 2:
													return [2, n.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionReferralsRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													return (
														(n = {}),
														void 0 !== e.status && (n.Status = e.status),
														void 0 !== e.earliestCreatedTimestampMs &&
															(n.EarliestCreatedTimestampMs =
																e.earliestCreatedTimestampMs),
														void 0 !== e.pageSize && (n.PageSize = e.pageSize),
														void 0 !== e.cursor && (n.Cursor = e.cursor),
														(r = {}),
														[
															4,
															this.request(
																{
																	path: "/v2/referrals",
																	schemaPath: "/v2/referrals",
																	method: "GET",
																	headers: r,
																	query: n,
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: {
																		referrals: e.referrals.map(tv),
																		nextCursor: e.nextCursor,
																		hasMore: e.hasMore,
																	};
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionReferrals =
								function () {
									return to(this, arguments, void 0, function (e, t) {
										return (
											void 0 === e && (e = {}),
											ta(this, function (n) {
												switch (n.label) {
													case 0:
														return [
															4,
															this.subscriptionsV2ListSubscriptionReferralsRaw(
																e,
																t,
															),
														];
													case 1:
														return [4, n.sent().value()];
													case 2:
														return [2, n.sent()];
												}
											})
										);
									});
								}),
							(t.prototype.subscriptionsV2ListSubscriptionsRaw = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									var n, r;
									return ta(this, function (i) {
										switch (i.label) {
											case 0:
												return (
													(n = {}),
													void 0 !== e.productType &&
														(n.ProductType = e.productType),
													void 0 !== e.expirationTimestampMsStart &&
														(n.ExpirationTimestampMsStart =
															e.expirationTimestampMsStart),
													void 0 !== e.expirationTimestampMsEnd &&
														(n.ExpirationTimestampMsEnd =
															e.expirationTimestampMsEnd),
													void 0 !== e.cursor && (n.Cursor = e.cursor),
													void 0 !== e.resultsPerPage &&
														(n.ResultsPerPage = e.resultsPerPage),
													void 0 !== e.descendingOrder &&
														(n.DescendingOrder = e.descendingOrder),
													(r = {}),
													[
														4,
														this.request(
															{
																path: "/v2/user/subscriptions",
																schemaPath: "/v2/user/subscriptions",
																method: "GET",
																headers: r,
																query: n,
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new te(i.sent(), function (e) {
														return null == e
															? e
															: {
																	subscriptions: e.subscriptions.map(ty),
																	hasMore: e.hasMore,
																	cursor: e.cursor,
																};
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2ListSubscriptions = function () {
								return to(this, arguments, void 0, function (e, t) {
									return (
										void 0 === e && (e = {}),
										ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ListSubscriptionsRaw(e, t),
													];
												case 1:
													return [4, n.sent().value()];
												case 2:
													return [2, n.sent()];
											}
										})
									);
								});
							}),
							(t.prototype.subscriptionsV2PreparePurchaseV2Raw = function (
								e,
								t,
							) {
								return to(this, void 0, void 0, function () {
									var n, r;
									return ta(this, function (i) {
										switch (i.label) {
											case 0:
												if (
													null === e.subscriptionProductType ||
													void 0 === e.subscriptionProductType
												)
													throw new e7(
														"subscriptionProductType",
														"Required parameter requestParameters.subscriptionProductType was null or undefined when calling subscriptionsV2PreparePurchaseV2.",
													);
												if (
													null === e.subscriptionProductId ||
													void 0 === e.subscriptionProductId
												)
													throw new e7(
														"subscriptionProductId",
														"Required parameter requestParameters.subscriptionProductId was null or undefined when calling subscriptionsV2PreparePurchaseV2.",
													);
												return (
													(n = {}),
													((r = {})["Content-Type"] =
														"application/json-patch+json"),
													void 0 !== e.robloxUniverseId &&
														null !== e.robloxUniverseId &&
														(r["Roblox-Universe-Id"] = String(
															e.robloxUniverseId,
														)),
													[
														4,
														this.request(
															{
																path: "/v2/products/{subscriptionProductType}/{subscriptionProductId}/prepare-purchase"
																	.replace(
																		"{".concat("subscriptionProductType", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductType),
																		),
																	)
																	.replace(
																		"{".concat("subscriptionProductId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionProductId),
																		),
																	),
																schemaPath:
																	"/v2/products/{subscriptionProductType}/{subscriptionProductId}/prepare-purchase",
																method: "POST",
																headers: r,
																query: n,
																body: (function (e) {
																	if (void 0 !== e)
																		return null === e
																			? null
																			: {
																					paymentProvider: e.paymentProvider,
																					universeId: e.universeId,
																					paymentProviderPurchaseOptions:
																						(function (e) {
																							if (void 0 !== e)
																								return null === e
																									? null
																									: {
																											stripePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	cancelUrlPathName:
																																		e.cancelUrlPathName,
																																	successUrlPathName:
																																		e.successUrlPathName,
																																	uiMode:
																																		e.uiMode,
																																	returnUrlPathName:
																																		e.returnUrlPathName,
																																};
																												})(
																													e.stripePurchaseOptions,
																												),
																											appleAppStorePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	providerCountryCode:
																																		e.providerCountryCode,
																																};
																												})(
																													e.appleAppStorePurchaseOptions,
																												),
																											braintreePurchaseOptions:
																												(function (e) {
																													if (void 0 !== e)
																														return null === e
																															? null
																															: {
																																	paymentMethod:
																																		e.paymentMethod,
																																};
																												})(
																													e.braintreePurchaseOptions,
																												),
																										};
																						})(
																							e.paymentProviderPurchaseOptions,
																						),
																					paymentSessionId: e.paymentSessionId,
																					referrerId: e.referrerId,
																				};
																})(e.preparePurchaseV2Request),
															},
															t,
														),
													]
												);
											case 1:
												return [
													2,
													new te(i.sent(), function (e) {
														var t, n, r, i, o, a;
														return null == e
															? e
															: {
																	paymentProvider: tp(e.paymentProvider),
																	providerPurchasePayload:
																		null == (t = e.providerPurchasePayload)
																			? t
																			: {
																					stripePurchasePayload: e9(
																						t,
																						"stripePurchasePayload",
																					)
																						? null ==
																							(n = t.stripePurchasePayload)
																							? n
																							: {
																									checkoutUrl: e9(
																										n,
																										"checkoutUrl",
																									)
																										? n.checkoutUrl
																										: void 0,
																									clientSecret: e9(
																										n,
																										"clientSecret",
																									)
																										? n.clientSecret
																										: void 0,
																									allowSavePaymentMethod: e9(
																										n,
																										"allowSavePaymentMethod",
																									)
																										? n.allowSavePaymentMethod
																										: void 0,
																								}
																						: void 0,
																					appleAppStorePurchasePayload: e9(
																						t,
																						"appleAppStorePurchasePayload",
																					)
																						? null ==
																							(r =
																								t.appleAppStorePurchasePayload)
																							? r
																							: {
																									appAccountToken:
																										r.appAccountToken,
																									partnerBillingJwtToken:
																										r.partnerBillingJwtToken,
																									partnerBillingGenericProductId:
																										r.partnerBillingGenericProductId,
																								}
																						: void 0,
																					googlePlayStorePurchasePayload: e9(
																						t,
																						"googlePlayStorePurchasePayload",
																					)
																						? null ==
																							(i =
																								t.googlePlayStorePurchasePayload)
																							? i
																							: {
																									providerProductId:
																										i.providerProductId,
																									providerProductType:
																										i.providerProductType,
																									chargeRequestId:
																										i.chargeRequestId,
																									offerId: e9(i, "offerId")
																										? i.offerId
																										: void 0,
																								}
																						: void 0,
																					creditBalancePurchasePayload: e9(
																						t,
																						"creditBalancePurchasePayload",
																					)
																						? null ==
																							(o =
																								t.creditBalancePurchasePayload)
																							? o
																							: {
																									checkoutUrl: o.checkoutUrl,
																									checkoutToken: e9(
																										o,
																										"checkoutToken",
																									)
																										? o.checkoutToken
																										: void 0,
																									robloxManagedTax: e9(
																										o,
																										"robloxManagedTax",
																									)
																										? o.robloxManagedTax
																										: void 0,
																									requiresBillingAddress: e9(
																										o,
																										"requiresBillingAddress",
																									)
																										? o.requiresBillingAddress
																										: void 0,
																									chargeRequestId: e9(
																										o,
																										"chargeRequestId",
																									)
																										? o.chargeRequestId
																										: void 0,
																									baseAmount: e9(
																										o,
																										"baseAmount",
																									)
																										? o.baseAmount
																										: void 0,
																									taxAmount: e9(o, "taxAmount")
																										? o.taxAmount
																										: void 0,
																									totalAmount: e9(
																										o,
																										"totalAmount",
																									)
																										? o.totalAmount
																										: void 0,
																									currencyCode: e9(
																										o,
																										"currencyCode",
																									)
																										? o.currencyCode
																										: void 0,
																								}
																						: void 0,
																					braintreePurchasePayload: e9(
																						t,
																						"braintreePurchasePayload",
																					)
																						? null ==
																							(a = t.braintreePurchasePayload)
																							? a
																							: {
																									productToken: a.productToken,
																									price: a.price,
																									currencyCode: a.currencyCode,
																									clientAuthorizationToken:
																										a.clientAuthorizationToken,
																								}
																						: void 0,
																				},
																	nativeProviderPurchasePayloadString:
																		e.nativeProviderPurchasePayloadString,
																};
													}),
												];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2PreparePurchaseV2 = function (e, t) {
								return to(this, void 0, void 0, function () {
									return ta(this, function (n) {
										switch (n.label) {
											case 0:
												return [
													4,
													this.subscriptionsV2PreparePurchaseV2Raw(e, t),
												];
											case 1:
												return [4, n.sent().value()];
											case 2:
												return [2, n.sent()];
										}
									});
								});
							}),
							(t.prototype.subscriptionsV2PrepareSubscriptionPlanChangeRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new e7(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2PrepareSubscriptionPlanChange.",
														);
													return (
														(n = {}),
														((r = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/prepare-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/prepare-plan-change",
																	method: "POST",
																	headers: r,
																	query: n,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: {
																						targetSubscriptionProductKey: tc(
																							e.targetSubscriptionProductKey,
																						),
																					};
																	})(e.prepareSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [
														2,
														new te(i.sent(), function (e) {
															return null == e
																? e
																: { planChangeId: e.planChangeId };
														}),
													];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2PrepareSubscriptionPlanChange =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2PrepareSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return [4, n.sent().value()];
												case 2:
													return [2, n.sent()];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ReserveSubscriptionPlanChangeRaw =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										var n, r;
										return ta(this, function (i) {
											switch (i.label) {
												case 0:
													if (
														null === e.subscriptionId ||
														void 0 === e.subscriptionId
													)
														throw new e7(
															"subscriptionId",
															"Required parameter requestParameters.subscriptionId was null or undefined when calling subscriptionsV2ReserveSubscriptionPlanChange.",
														);
													return (
														(n = {}),
														((r = {})["Content-Type"] =
															"application/json-patch+json"),
														[
															4,
															this.request(
																{
																	path: "/v2/subscriptions/{subscriptionId}/reserve-plan-change".replace(
																		"{".concat("subscriptionId", "}"),
																		encodeURIComponent(
																			String(e.subscriptionId),
																		),
																	),
																	schemaPath:
																		"/v2/subscriptions/{subscriptionId}/reserve-plan-change",
																	method: "POST",
																	headers: r,
																	query: n,
																	body: (function (e) {
																		if (void 0 !== e)
																			return null === e
																				? null
																				: { planChangeId: e.planChangeId };
																	})(e.reserveSubscriptionPlanChangeRequest),
																},
																t,
															),
														]
													);
												case 1:
													return [2, new tt(i.sent())];
											}
										});
									});
								}),
							(t.prototype.subscriptionsV2ReserveSubscriptionPlanChange =
								function (e, t) {
									return to(this, void 0, void 0, function () {
										return ta(this, function (n) {
											switch (n.label) {
												case 0:
													return [
														4,
														this.subscriptionsV2ReserveSubscriptionPlanChangeRaw(
															e,
															t,
														),
													];
												case 1:
													return n.sent(), [2];
											}
										});
									});
								}),
							t
						);
					})(e5),
					tS = D.EnvironmentUrls.apiGatewayUrl,
					tw = D.EnvironmentUrls.premiumFeaturesApi,
					tC = {
						url: {
							getAbuseReportRevampUrl: function (e) {
								var t = new URLSearchParams({
									abuseVector: e.abuseVector,
									submitterId: e.submitterId,
									targetId: e.targetId,
									custom: e.custom || "",
								});
								return "/report-abuse/?".concat(t.toString());
							},
							getSubscriptions: {
								url: "".concat(
									tS,
									"/v1/subscriptions/active-subscription-products",
								),
								withCredentials: !0,
							},
							getSubscriptionStatuses: function (e) {
								return {
									url: "".concat(tS, "/v1/subscriptions/statuses?").concat(
										e
											.map(function (e) {
												return "subscriptionProductTargetKeys=".concat(e);
											})
											.join("&"),
									),
									withCredentials: !0,
								};
							},
							getSubscriptionMetadata: {
								url: "".concat(tS, "/v1/subscriptions/metadata"),
								withCredentials: !0,
							},
							getSubscriptionPaymentMethods: function (e) {
								return {
									url: ""
										.concat(tS, "/v1/subscriptions/payment-methods/")
										.concat(e),
									withCredentials: !0,
								};
							},
							purchaseSubscription: function (e) {
								return {
									url: ""
										.concat(tS, "/v1/subscriptions/prepare-purchase/")
										.concat(e, "/web"),
									withCredentials: !0,
								};
							},
							purchaseWithRobux: function (e) {
								return {
									url: ""
										.concat(tS, "/v1/subscriptions/purchase-with-robux/")
										.concat(e),
									withCredentials: !0,
								};
							},
							getUserPremiumSubscription: function (e) {
								return {
									url: ""
										.concat(tw, "/v1/users/")
										.concat(e, "/subscriptions/details"),
									withCredentials: !0,
								};
							},
							getUserSubscriptions: {
								url: "".concat(tS, "/v1/subscriptions/user"),
								withCredentials: !0,
							},
							cancelSubscription: function (e) {
								return {
									url: "".concat(tS, "/v1/subscriptions/").concat(e, "/cancel"),
									withCredentials: !0,
								};
							},
							cancelPremiumSubscription: function (e) {
								return {
									url: ""
										.concat(tw, "/v1/users/")
										.concat(e, "/subscriptions/cancel"),
									withCredentials: !0,
								};
							},
							dismissSubscriptionNotification: function (e) {
								return {
									url: ""
										.concat(tS, "/v1/subscriptions/")
										.concat(e, "/dismiss-notification"),
									withCredentials: !0,
								};
							},
							updateSubscriptionPaymentProfile: function (e) {
								return {
									withCredentials: !0,
									url: ""
										.concat(
											D.EnvironmentUrls.apiGatewayUrl,
											"/v1/subscriptions/",
										)
										.concat(e, "/payment-methods"),
								};
							},
							verifyPaymentProfileCreation: function (e) {
								return {
									url: ""
										.concat(
											tS,
											"/payments-gateway/v1/payment-profile/by-provider-id/",
										)
										.concat(M.STRIPE, "/")
										.concat(e),
									withCredentials: !0,
								};
							},
							getSavedPaymentProfiles: function () {
								return {
									withCredentials: !0,
									url: "".concat(
										D.EnvironmentUrls.apiGatewayUrl,
										"/payments-gateway/v1/payment-profiles",
									),
								};
							},
							getPaymentProfileSetupUrlConfig: function () {
								return {
									withCredentials: !0,
									url: "".concat(
										D.EnvironmentUrls.apiGatewayUrl,
										"/payments-gateway/v1/payment-profile/prepare",
									),
								};
							},
							getStripeEnabledForUserConfig: function () {
								return {
									withCredentials: !0,
									url: "".concat(
										D.EnvironmentUrls.apiGatewayUrl,
										"/payments-gateway/v1/stripe/enabled-for-user",
									),
								};
							},
							updatePaymentProfile: function (e) {
								return {
									url: ""
										.concat(tS, "/payments-gateway/v1/payment-profile/")
										.concat(e),
									withCredentials: !0,
								};
							},
							submitSafetyEvent: {
								url: "".concat(tS, "/abuse-reporting/v1/safety-event"),
								retryable: !0,
								withCredentials: !0,
							},
							getUserCreditBalance: function () {
								return {
									url: "".concat(tS, "/credit-balance/v1/get-credit-balance"),
									withCredentials: !0,
								};
							},
							getUserBirthdateUrlConfig: function () {
								return {
									withCredentials: !0,
									url: "".concat(D.EnvironmentUrls.usersApi, "/v1/birthdate"),
								};
							},
							getSubscriptionResubscribeEligibility: function (e) {
								return {
									withCredentials: !0,
									url: ""
										.concat(tS, "/v1/subscriptions/")
										.concat(e, "/eligibility"),
								};
							},
							resubscribeSubscription: function (e) {
								return {
									withCredentials: !0,
									url: ""
										.concat(tS, "/v1/subscriptions/")
										.concat(e, "/resubscribe"),
								};
							},
							updateVipServerSubscription: function (e) {
								return {
									withCredentials: !0,
									url: ""
										.concat(D.EnvironmentUrls.gamesApi, "/v1/vip-servers/")
										.concat(e, "/subscription"),
								};
							},
						},
					},
					tT = function (e) {
						return T(function () {
							return O(this, function (t) {
								switch (t.label) {
									case 0:
										return [
											4,
											S.httpService.get(
												tC.url.getSubscriptionPaymentMethods(e),
											),
										];
									case 1:
										return [2, t.sent().data];
								}
							});
						})();
					};
				new tE(
					new tn({
						basePath: "".concat(
							D.EnvironmentUrls.apiGatewayUrl,
							"/subscriptions",
						),
						credentials: "include",
					}),
				);
				var tI = window.ReactStyleGuide,
					tR = window.EventTracker,
					tx = window.RobloxThumbnails,
					tA = window.RobloxItemPurchase;
				function t_(e, t) {
					if (null == e) return {};
					var n,
						r,
						i,
						o = {};
					if ("u" > typeof Reflect && Reflect.ownKeys) {
						for (i = 0, n = Reflect.ownKeys(Object(e)); i < n.length; i++)
							(r = n[i]),
								!(t.indexOf(r) >= 0) &&
									Object.prototype.propertyIsEnumerable.call(e, r) &&
									(o[r] = e[r]);
						return o;
					}
					if (
						((o = (function (e, t) {
							if (null == e) return {};
							var n,
								r,
								i = {},
								o = Object.getOwnPropertyNames(e);
							for (r = 0; r < o.length; r++)
								(n = o[r]),
									!(t.indexOf(n) >= 0) &&
										Object.prototype.propertyIsEnumerable.call(e, n) &&
										(i[n] = e[n]);
							return i;
						})(e, t)),
						Object.getOwnPropertySymbols)
					)
						for (i = 0, n = Object.getOwnPropertySymbols(e); i < n.length; i++)
							(r = n[i]),
								!(t.indexOf(r) >= 0) &&
									Object.prototype.propertyIsEnumerable.call(e, r) &&
									(o[r] = e[r]);
					return o;
				}
				function tO(e) {
					if (
						("u" > typeof Symbol && null != e[Symbol.iterator]) ||
						null != e["@@iterator"]
					)
						return Array.from(e);
				}
				function tD(e) {
					return I(e) || tO(e) || A(e) || R();
				}
				var tN = function () {
						for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
							(e = arguments[n]) &&
								(t = (function e(t) {
									var n,
										r,
										i = "";
									if ("string" == typeof t || "number" == typeof t) i += t;
									else if (
										"object" == (void 0 === t ? "undefined" : (0, X._)(t))
									)
										if (Array.isArray(t)) {
											var o = t.length;
											for (n = 0; n < o; n++)
												t[n] && (r = e(t[n])) && (i && (i += " "), (i += r));
										} else for (r in t) t[r] && (i && (i += " "), (i += r));
									return i;
								})(e)) &&
								(r && (r += " "), (r += t));
						return r;
					},
					tU = {
						XSmall: "size-[var(--icon-size-xsmall)]",
						Small: "size-[var(--icon-size-small)]",
						Medium: "size-[var(--icon-size-medium)]",
						Large: "size-[var(--icon-size-large)]",
						XLarge: "size-[var(--icon-size-xlarge)]",
						XXLarge: "size-[var(--icon-size-xxlarge)]",
					},
					tk = v().forwardRef(function (e, t) {
						var n = tD([e, t]),
							r = n[0],
							i = n.slice(1),
							o = r.name,
							a = r.size,
							s = r.className,
							u =
								(r.children, t_(r, ["name", "size", "className", "children"])),
							c = _(i, 1)[0];
						return v().createElement(
							"span",
							Y(
								{
									ref: c,
									"aria-hidden": "true",
									"data-testid": "foundation-web-icon",
									className: tN(
										"grow-0 shrink-0 basis-auto icon",
										o,
										tU[void 0 === a ? "Medium" : a],
										s,
									),
								},
								u,
							),
						);
					});
				function tM(e, t) {
					return (
						(t = null != t ? t : {}),
						Object.getOwnPropertyDescriptors
							? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
							: (function (e) {
									var t = Object.keys(e);
									if (Object.getOwnPropertySymbols) {
										var n = Object.getOwnPropertySymbols(e);
										t.push.apply(t, n);
									}
									return t;
								})(Object(t)).forEach(function (n) {
									Object.defineProperty(
										e,
										n,
										Object.getOwnPropertyDescriptor(t, n),
									);
								}),
						e
					);
				}
				tk.displayName = "Icon";
				var tL =
						"relative clip group/interactable focus-visible:outline-focus disabled:outline-none",
					tj = function (e) {
						var t = e.className;
						return v().createElement("div", {
							"aria-hidden": !0,
							"data-testid": "foundation-web-state-layer",
							className: tN(
								"absolute inset-[0] transition-colors group-hover/interactable:bg-[var(--color-state-hover)] group-active/interactable:bg-[var(--color-state-press)] group-disabled/interactable:bg-none",
								t,
							),
						});
					},
					tB = "opacity-[0.5]",
					tV = function (e) {
						var t = e.width,
							n = e.height;
						return v().createElement(
							"svg",
							{
								className: "foundation-web-loading-spinner",
								width: t,
								height: n,
								viewBox: "0 0 20 20",
								fill: "none",
								xmlns: "http://www.w3.org/2000/svg",
							},
							v().createElement("path", {
								fillRule: "evenodd",
								clipRule: "evenodd",
								fill: "currentColor",
								d: "M10 2.75C8.56609 2.75 7.16438 3.1752 5.97212 3.97185C4.77986 4.76849 3.85061 5.90078 3.30188 7.22554C2.75314 8.55031 2.60957 10.008 2.88931 11.4144C3.16905 12.8208 3.85955 14.1126 4.87348 15.1265C5.88741 16.1405 7.17924 16.831 8.5856 17.1107C9.99196 17.3904 11.4497 17.2469 12.7745 16.6981C14.0992 16.1494 15.2315 15.2201 16.0282 14.0279C16.8248 12.8356 17.25 11.4339 17.25 10C17.25 9.58579 17.5858 9.25 18 9.25C18.4142 9.25 18.75 9.58579 18.75 10C18.75 11.7306 18.2368 13.4223 17.2754 14.8612C16.3139 16.3002 14.9473 17.4217 13.3485 18.0839C11.7496 18.7462 9.9903 18.9195 8.29296 18.5819C6.59563 18.2443 5.03653 17.4109 3.81282 16.1872C2.58911 14.9635 1.75575 13.4044 1.41813 11.707C1.08051 10.0097 1.25379 8.25037 1.91606 6.65152C2.57832 5.05267 3.69983 3.6861 5.13876 2.72464C6.57769 1.76318 8.26942 1.25 10 1.25C10.4142 1.25 10.75 1.58579 10.75 2C10.75 2.41421 10.4142 2.75 10 2.75Z",
							}),
						);
					},
					tF = (0, b.createContext)(null);
				function tq(e) {
					return (
						(function (e) {
							if (Array.isArray(e)) return x(e);
						})(e) ||
						tO(e) ||
						A(e) ||
						(function () {
							throw TypeError(
								"Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
							);
						})()
					);
				}
				function tz(e, t) {
					if ("function" == typeof e) return e(t);
					null != e && (e.current = t);
				}
				(0, b.forwardRef)(function (e, t) {
					var n = tD([e, t]),
						r = n[0],
						i = n.slice(1),
						o = r.size,
						a = void 0 === o ? "Medium" : o,
						s = r.orientation,
						u = r.fillBehavior,
						c = void 0 === u ? "Hug" : u,
						l = r.className,
						d = r.children,
						p = t_(r, [
							"size",
							"orientation",
							"fillBehavior",
							"className",
							"children",
						]),
						f = _(i, 1)[0],
						h = "Vertical" === (void 0 === s ? "Horizontal" : s),
						m = !h && "Fill" === c,
						y = (0, b.useMemo)(
							function () {
								return { size: a, fill: m };
							},
							[a, m],
						);
					return v().createElement(
						"div",
						tM(Y({}, p), {
							ref: f,
							role: "group",
							className: tN(
								"foundation-web-button-group flex gap-small min-width-0 max-width-full",
								h || "Fill" === c ? "width-full" : null,
								h ? "flex-col items-stretch" : null,
								l,
							),
						}),
						v().createElement(tF.Provider, { value: y }, d),
					);
				}).displayName = "ButtonGroup";
				var tK = Symbol.for("react.lazy"),
					tH = b[" use ".trim().toString()];
				function tG(e) {
					var t;
					return (
						null != e &&
						(void 0 === e ? "undefined" : (0, X._)(e)) === "object" &&
						"$$typeof" in e &&
						e.$$typeof === tK &&
						"_payload" in e &&
						(void 0 === (t = e._payload) ? "undefined" : (0, X._)(t)) ===
							"object" &&
						null !== t &&
						"then" in t
					);
				}
				var tW =
						(((e = b.forwardRef(function (e, t) {
							var n = e.children,
								r = t_(e, ["children"]);
							if (
								(tG(n) && "function" == typeof tH && (n = tH(n._payload)),
								b.isValidElement(n))
							) {
								var i,
									o,
									a,
									s,
									u,
									c = (u =
										(s =
											null ==
											(o = Object.getOwnPropertyDescriptor(
												(i = n).props,
												"ref",
											))
												? void 0
												: o.get) &&
										"isReactWarning" in s &&
										s.isReactWarning)
										? i.ref
										: (u =
													(s =
														null ==
														(a = Object.getOwnPropertyDescriptor(i, "ref"))
															? void 0
															: a.get) &&
													"isReactWarning" in s &&
													s.isReactWarning)
											? i.props.ref
											: i.props.ref || i.ref,
									l = (function (e, t) {
										var n = Y({}, t);
										for (var r in t)
											!(function (r) {
												var i = e[r],
													o = t[r];
												/^on[A-Z]/.test(r)
													? i && o
														? (n[r] = function () {
																for (
																	var e = arguments.length, t = Array(e), n = 0;
																	n < e;
																	n++
																)
																	t[n] = arguments[n];
																var r = o.apply(void 0, tq(t));
																return i.apply(void 0, tq(t)), r;
															})
														: i && (n[r] = i)
													: "style" === r
														? (n[r] = Y({}, i, o))
														: "className" === r &&
															(n[r] = [i, o].filter(Boolean).join(" "));
											})(r);
										return Y({}, e, n);
									})(r, n.props);
								return (
									n.type !== b.Fragment &&
										(l.ref = t
											? (function () {
													for (
														var e = arguments.length, t = Array(e), n = 0;
														n < e;
														n++
													)
														t[n] = arguments[n];
													return function (e) {
														var n = !1,
															r = t.map(function (t) {
																var r = tz(t, e);
																return (
																	n || "function" != typeof r || (n = !0), r
																);
															});
														if (n)
															return function () {
																for (var e = 0; e < r.length; e++) {
																	var n = r[e];
																	"function" == typeof n ? n() : tz(t[e], null);
																}
															};
													};
												})(t, c)
											: c),
									b.cloneElement(n, l)
								);
							}
							return b.Children.count(n) > 1 ? b.Children.only(null) : null;
						})).displayName = "".concat("Slot", ".SlotClone")),
						(r = e),
						((i = b.forwardRef(function (e, t) {
							var n = e.children,
								i = t_(e, ["children"]);
							tG(n) && "function" == typeof tH && (n = tH(n._payload));
							var o = b.Children.toArray(n),
								a = o.find(tJ);
							if (a) {
								var s = a.props.children,
									u = o.map(function (e) {
										return e !== a
											? e
											: b.Children.count(s) > 1
												? b.Children.only(null)
												: b.isValidElement(s)
													? s.props.children
													: null;
									});
								return (0, m.jsx)(
									r,
									tM(Y({}, i), {
										ref: t,
										children: b.isValidElement(s)
											? b.cloneElement(s, void 0, u)
											: null,
									}),
								);
							}
							return (0, m.jsx)(r, tM(Y({}, i), { ref: t, children: n }));
						})).displayName = "".concat("Slot", ".Slot")),
						i),
					tY = Symbol("radix.slottable");
				function tJ(e) {
					return (
						b.isValidElement(e) &&
						"function" == typeof e.type &&
						"__radixId" in e.type &&
						e.type.__radixId === tY
					);
				}
				var tX = { Large: 24, Medium: 20, Small: 16, XSmall: 12 },
					tQ = {
						Large: [
							"radius-medium",
							"text-label-large",
							"height-1200",
							"padding-x-medium",
						],
						Medium: [
							"radius-medium",
							"text-label-medium",
							"height-1000",
							"padding-x-medium",
						],
						Small: [
							"radius-medium",
							"text-label-small",
							"height-800",
							"padding-x-small",
						],
						XSmall: [
							"radius-small",
							"text-label-small",
							"height-600",
							"padding-x-small",
						],
					},
					t$ = {
						Emphasis: ["bg-action-emphasis", "content-action-emphasis"],
						Standard: ["bg-action-standard", "content-action-standard"],
						SoftEmphasis: [
							"bg-action-soft-emphasis",
							"content-action-soft-emphasis",
						],
						Utility: ["bg-action-subtle", "content-action-standard"],
						Link: ["bg-action-link", "content-system-emphasis"],
						Alert: ["bg-action-alert", "content-action-alert"],
						ActionUtility: ["bg-action-subtle", "content-action-standard"],
					},
					tZ = {
						Emphasis: ["bg-action-standard", "content-action-standard"],
						Standard: ["bg-action-standard", "content-action-standard"],
						SoftEmphasis: ["bg-action-standard", "content-action-standard"],
						Utility: ["bg-action-subtle", "content-action-standard"],
						Link: ["bg-action-link", "content-system-emphasis"],
						Alert: ["bg-action-standard", "content-action-standard"],
						ActionUtility: ["bg-action-subtle", "content-action-standard"],
					},
					t0 = (0, b.forwardRef)(function (e, t) {
						var n,
							r,
							i = tD([e, t]),
							o = i[0],
							a = i.slice(1),
							s = o.children,
							u = o.className,
							c = o.style,
							l = o.isDisabled,
							d = void 0 !== l && l,
							p = o.isLoading,
							f = void 0 !== p && p,
							h = o.icon,
							m = o.size,
							y = o.variant,
							g = void 0 === y ? "Emphasis" : y,
							P = o.asChild,
							E = t_(o, [
								"children",
								"className",
								"style",
								"isDisabled",
								"isLoading",
								"icon",
								"size",
								"variant",
								"asChild",
							]),
							S = _(a, 1)[0],
							w = (0, b.useContext)(tF),
							C =
								null != (n = null != (r = null == w ? void 0 : w.size) ? r : m)
									? n
									: "Large",
							T = tN(
								"foundation-web-button",
								d ? tB : [tL, "cursor-pointer"],
								"relative clip flex items-center justify-center stroke-none padding-y-none select-none",
								tQ[C],
								d ? tZ[g] : t$[g],
								(null == w ? void 0 : w.fill) ? "fill basis-0" : null,
								u,
							),
							I = Y({ textDecoration: "none" }, c),
							R = function (e) {
								return v().createElement(
									v().Fragment,
									null,
									v().createElement(tj, null),
									f &&
										v().createElement(
											"div",
											{ "aria-hidden": "true", className: "absolute flex" },
											v().createElement(tV, { width: tX[C], height: tX[C] }),
										),
									v().createElement(
										"span",
										{
											className: tN(
												"flex items-center min-width-0",
												"Large" === C || "Medium" === C
													? "gap-small"
													: "gap-xsmall",
												f && "invisible",
											),
										},
										h && v().createElement(tk, { name: h, size: C }),
										v().createElement(
											"span",
											{
												className:
													"padding-y-xsmall text-truncate-end text-no-wrap",
											},
											e,
										),
									),
								);
							};
						if (P) {
							E.as;
							var x = t_(E, ["as"]),
								A = v().Children.only(s);
							return v().createElement(
								tW,
								tM(Y({ ref: S }, x), {
									className: T,
									style: I,
									"aria-disabled": d || void 0,
								}),
								v().cloneElement(A, {}, R(A.props.children)),
							);
						}
						if ("a" === E.as) {
							E.as;
							var O = E.href,
								D = t_(E, ["as", "href"]);
							return v().createElement(
								"a",
								tM(Y({ ref: S }, D), {
									"aria-disabled": d,
									href: d ? void 0 : O,
									className: T,
									style: I,
								}),
								R(s),
							);
						}
						E.as;
						var N = t_(E, ["as"]);
						return v().createElement(
							"button",
							tM(Y({ ref: S, type: "button" }, N), {
								disabled: d,
								className: T,
								style: I,
							}),
							R(s),
						);
					}),
					t1 = S.urlService.getAbsoluteUrl(
						"/upgrades/redeem?ap=0&subscriptionTargetKey=",
					);
				S.urlService.getAbsoluteUrl("/upgrades/checkout/success"),
					S.urlService.getAbsoluteUrl("/redeem"),
					S.urlService.getAbsoluteUrl("/giftcards");
				var t2 = S.urlService.getAbsoluteUrl("/my/account#!/billing"),
					t4 = (0, b.createContext)(null),
					t3 = function () {
						var e = (0, b.useContext)(t4);
						if (null === e)
							throw Error(
								"System feedback context was not provided in the current scope!",
							);
						return e;
					},
					t5 = (0, b.createContext)({
						openModal: function () {
							return {};
						},
						closeModal: function () {
							return {};
						},
						updateModalContent: function (e, t, n, r, i, o) {
							return {};
						},
					});
				function t8() {
					return (0, b.useContext)(t5);
				}
				t5.displayName = "singleButtonModal";
				var t6 =
					(((o = {}).LOAD_SUBSCRIPTIONS = "LOAD_SUBSCRIPTIONS"),
					(o.OPEN_STRIPE_MODAL = "OPEN_STRIPE_MODAL"),
					(o.CLOSE_STRIPE_MODAL = "CLOSE_STRIPE_MODAL"),
					(o.SEND_STORE_PAGE_LOAD_EVENT = "SEND_STORE_PAGE_LOAD_EVENT"),
					(o.MARK_SUBSCRIBED = "MARK_SUBSCRIBED"),
					o);
				function t7(e, t) {
					if (!J(e, t)) throw TypeError("Cannot call a class as a function");
				}
				var t9 = function e() {
						var t =
							arguments.length > 0 && void 0 !== arguments[0]
								? arguments[0]
								: { baseUrl: "" };
						t7(this, e),
							N(this, "configuration", void 0),
							N(this, "baseUrl", void 0),
							(this.configuration = t),
							(this.baseUrl = t.baseUrl);
					},
					ne = (function () {
						var e;
						function t() {
							var e =
								arguments.length > 0 && void 0 !== arguments[0]
									? arguments[0]
									: new t9();
							t7(this, t),
								N(this, "configuration", void 0),
								N(this, "baseUrl", void 0),
								(this.configuration = e),
								(this.baseUrl = e.baseUrl);
						}
						return (
							(e = [
								{
									key: "sendEvent",
									value: function (e) {
										var t = e.localTime,
											n = e.target,
											r = e.eventType,
											i = e.context,
											o = e.additionalProperties,
											a = e.currentUrl,
											s = e.guestId,
											u = e.sessionId,
											c = t.toISOString(),
											l = new URL("".concat(this.baseUrl, "/pe"));
										return (
											l.searchParams.append("t", n),
											l.searchParams.append("evt", r),
											l.searchParams.append("ctx", i),
											l.searchParams.append("lt", c),
											l.searchParams.append("url", a || window.location.href),
											void 0 !== s && l.searchParams.append("gid", s),
											void 0 !== u && l.searchParams.append("sid", u),
											void 0 !== o &&
												Object.keys(o).forEach(function (e) {
													var t;
													l.searchParams.append(
														e,
														(null != (t = o[e]) ? t : "").toString(),
													);
												}),
											fetch(l.href, { credentials: "same-origin" })
										);
									},
								},
								{
									key: "sendEventViaImg",
									value: function (e, t) {
										var n = this.buildEventUrl(e),
											r = new Image();
										return (
											(r.src = n.href),
											(r.onload = function () {
												void 0 !== t && t(!0);
											}),
											(r.onerror = function () {
												void 0 !== t && t(!1);
											}),
											r
										);
									},
								},
								{
									key: "sendEventViaFetch",
									value: function (e, t) {
										return T(function () {
											var n;
											return O(this, function (r) {
												switch (r.label) {
													case 0:
														return [
															4,
															fetch(this.buildEventUrl(e).href, {
																mode: "cors",
																credentials: "include",
																keepalive: !0,
															}).then(
																function (e) {
																	return e.ok;
																},
																function () {
																	return !1;
																},
															),
														];
													case 1:
														return (n = r.sent()), null == t || t(n), [2];
												}
											});
										}).call(this);
									},
								},
								{
									key: "buildEventUrl",
									value: function (e) {
										var t = e.localTime,
											n = e.target,
											r = e.eventType,
											i = e.context,
											o = e.additionalProperties,
											a = e.currentUrl,
											s = e.guestId,
											u = e.sessionId,
											c = t.toISOString(),
											l = new URL("".concat(this.baseUrl, "/e.png"));
										return (
											l.searchParams.append("t", n),
											l.searchParams.append("evt", r),
											l.searchParams.append("ctx", i),
											l.searchParams.append("lt", c),
											l.searchParams.append("url", a || window.location.href),
											void 0 !== s && l.searchParams.append("gid", s),
											void 0 !== u && l.searchParams.append("sid", u),
											void 0 !== o &&
												Object.keys(o).forEach(function (e) {
													var t;
													l.searchParams.append(
														e,
														(null != (t = o[e]) ? t : "").toString(),
													);
												}),
											l
										);
									},
								},
							]),
							(function (e, t) {
								for (var n = 0; n < t.length; n++) {
									var r = t[n];
									(r.enumerable = r.enumerable || !1),
										(r.configurable = !0),
										"value" in r && (r.writable = !0),
										Object.defineProperty(e, r.key, r);
								}
							})(t.prototype, e),
							t
						);
					})(),
					nt = D.EnvironmentUrls.domain,
					nn =
						(((a = {}).IMPRESSION = "Impression"),
						(a.USER_INPUT = "UserInput"),
						(a.VIEW_SHOWN = "ViewShown"),
						a),
					nr =
						(((s = {}).SUBSCRIBE = "Subscribe"),
						(s.OPEN_PURCHASE_MODAL = "OpenPurchaseModal"),
						(s.CANCEL = "Cancel"),
						(s.I_AM_A_PARENT_OR_GUARDIAN_BUTTON = "IAmAParentOrGuardianButton"),
						(s.SAVE_NEW_PAYMENT_METHOD = "SaveNewPaymentMethod"),
						(s.ASK_PARENT_BUTTON = "AskParentButton"),
						s),
					ni =
						(((u = {}).GAME_DETAILS = "GameDetails"),
						(u.PURCHASE_MODAL = "PurchaseModal"),
						(u.PARENT_PERMISSION_NEEDED_MODAL = "ParentPermissionNeededModal"),
						(u.VPC_NEW_PAYMENT_MODAL = "VPCNewPaymentModal"),
						(u.PURCHASE_DISABLED_PAYMENT_MODAL =
							"PurchaseDisabledPaymentModal"),
						(u.DEVSUB_CARD = "DevSubCard"),
						(u.STRIPE_CHECKOUT = "StripeCheckout"),
						(u.CREDIT_BALANCE_CHECKOUT = "CreditBalanceCheckout"),
						(u.ERROR = "Error"),
						u),
					no = new ne(new t9({ baseUrl: "https://ecsv2.".concat(nt, "/www") })),
					na = N(
						{},
						"UserInput",
						(N(
							(h = {}),
							"PurchaseModal",
							(N(
								(f = {}),
								"Subscribe",
								"GameSubscriptionsPurchaseModalSubscribeClicked",
							),
							N(f, "Cancel", "GameSubscriptionsPurchaseModalCancelClicked"),
							f),
						),
						N(
							h,
							"DevSubCard",
							N(
								{},
								"OpenPurchaseModal",
								"GameSubscriptionsDevSubCardOpenPurchaseModalClicked",
							),
						),
						h),
					),
					ns = function (e) {
						if (e.purchaseFlowEventType && e.viewName && e.inputType) {
							var t,
								n,
								r = e.purchaseFlowEventType,
								i = e.viewName,
								o = e.inputType,
								a = null == (n = na[r]) || null == (t = n[i]) ? void 0 : t[o];
							a && (0, tR.fireEvent)(a);
						}
					},
					nu = function (e, t, n, r, i) {
						if (e) {
							var o = {
								purchaseFlowUuid: e,
								purchaseFlowEventType: t,
								viewName: n,
							};
							i && (o.inputType = i),
								(o.subscriptionProviderId = r.subscriptionProviderId);
							var a = _(r.subscriptionTargetKey.split("-"), 2),
								s = a[0],
								u = a[1];
							(o.subscriptionProductTypePrefix = s),
								(o.subscriptionId = u),
								(o.localizedSubscriptionName = r.name),
								(o.localizedSubscriptionDescription = r.description),
								(o.priceInCentsUsd = r.priceTier),
								(o.displayPrice = r.displayPrice);
							var c = {
								target: "www",
								localTime: new Date(),
								eventType: "SubscriptionPurchase",
								context: "",
								additionalProperties: Y({}, o),
							};
							return ns(o), no.sendEventViaImg(c);
						}
						return null;
					},
					nc = {
						subscriptions: [],
						impressionsSent: !1,
						stripeClientSecret: "",
						showStripeModal: !1,
						purchaseFlowUuid: S.uuidService.generateRandomUuid(),
						selectedSubscription: null,
						pathName:
							((c = window.location.pathname),
							(null === D.Endpoints || void 0 === D.Endpoints
								? void 0
								: D.Endpoints.supportLocalizedUrls) &&
								(c = D.Endpoints.removeUrlLocale(c)),
							(l = c.substring(1)).startsWith("games/store-section")
								? l
								: "".concat(l, "#!/store")),
					};
				function nl(e, t) {
					switch (t.type) {
						case t6.LOAD_SUBSCRIPTIONS:
							return tM(Y({}, e), { subscriptions: t.subscriptions });
						case t6.OPEN_STRIPE_MODAL:
							return tM(Y({}, e), {
								showStripeModal: !0,
								stripeClientSecret: t.clientSecret,
								selectedSubscription: t.subscription,
							});
						case t6.CLOSE_STRIPE_MODAL:
							return tM(Y({}, e), { showStripeModal: !1 });
						case t6.MARK_SUBSCRIBED:
							var n = e.subscriptions.map(function (e) {
								return e.subscriptionTargetKey === t.subscriptionTargetKey
									? tM(Y({}, e), { isForSale: !1 })
									: e;
							});
							return tM(Y({}, e), { subscriptions: n });
						case t6.SEND_STORE_PAGE_LOAD_EVENT:
							if (!e.impressionsSent)
								return (
									e.subscriptions.forEach(function (t) {
										nu(e.purchaseFlowUuid, nn.IMPRESSION, ni.GAME_DETAILS, t);
									}),
									tM(Y({}, e), { impressionsSent: !0 })
								);
							return e;
						default:
							return e;
					}
				}
				var nd = (0, b.createContext)(null);
				function np() {
					var e = (0, b.useContext)(nd);
					if (null == e)
						throw Error(
							"GameSubscriptionsContext was not provided in the current scope.",
						);
					return e;
				}
				var nf =
					(((d = {}).FraudPaymentAuthorizationAttempt =
						"FraudPaymentAuthorizationAttempt"),
					(d.FraudVirtualEconomyAbuse = "FraudVirtualEconomyAbuse"),
					(d.FraudAbuseOfAffiliateSystem = "FraudAbuseOfAffiliateSystem"),
					(d.FraudAttemptedUnauthorizedPaymentMethodUse =
						"FraudAttemptedUnauthorizedPaymentMethodUse"),
					(d.FraudRepeatedRefundRequests = "FraudRepeatedRefundRequests"),
					(d.FraudSuspiciousRefundRequests = "FraudSuspiciousRefundRequests"),
					(d.FraudUnauthorizedPurchase = "FraudUnauthorizedPurchase"),
					(d.FraudUseOfUnauthorizedOffPlatformTransactions =
						"FraudUseOfUnauthorizedOffPlatformTransactions"),
					(d.FraudUseOfUnauthorizedPaymentMethod =
						"FraudUseOfUnauthorizedPaymentMethod"),
					(d.FraudSuspiciousAccountPatterns = "FraudSuspiciousAccountPatterns"),
					(d.FraudChargeback = "FraudChargeback"),
					d);
				function nh(e, t) {
					switch (t) {
						case "FraudPaymentAuthorizationAttempt":
						default:
							return e("Label.Sublabel.FraudPaymentAbuse");
						case "FraudVirtualEconomyAbuse":
							return e("Label.Sublabel.FraudVirtualEconomyAbuse");
						case "FraudAbuseOfAffiliateSystem":
							return e("Label.Sublabel.FraudAbuseOfTheAffiliateSystem");
						case "FraudAttemptedUnauthorizedPaymentMethodUse":
							return e(
								"Label.Sublabel.FraudAttemptedUnauthorizedPaymentMethodUse",
							);
						case "FraudRepeatedRefundRequests":
							return e("Label.Sublabel.FraudRepeatedRefundRequests");
						case "FraudSuspiciousRefundRequests":
							return e("Label.Sublabel.FraudSuspiciousRefundRequests");
						case "FraudUnauthorizedPurchase":
							return e("Label.Sublabel.FraudUnauthorizedPurchase");
						case "FraudUseOfUnauthorizedOffPlatformTransactions":
							return e(
								"Label.Sublabel.FraudUseOfUnauthorizedOffPlatformTransactions",
							);
						case "FraudUseOfUnauthorizedPaymentMethod":
							return e("Label.Sublabel.FraudUseOfUnauthorizedPaymentMethod");
						case "FraudSuspiciousAccountPatterns":
							return e("Label.Sublabel.FraudSuspiciousAccountPatterns");
						case "FraudChargeback":
							return e("Label.AbuseType.Chargeback");
					}
				}
				function nm(e, t, n) {
					var r = Math.ceil(n / 60);
					if (r > 24) {
						var i = Math.ceil(r / 24);
						return e("Text.EconomicRestrictionsDays", {
							violation: nh(e, t),
							day: i,
						});
					}
					return e("Text.EconomicRestrictionsHours", {
						violation: nh(e, t),
						hour: r,
					});
				}
				var nb = function (e) {
						return null != e.priceInRobux && e.priceInRobux > 0;
					},
					nv = function (e, t, n, r, i, o, a, s) {
						return T(function () {
							var u, c, l, d, p, f, h;
							return O(this, function (m) {
								var b, v;
								switch (m.label) {
									case 0:
										return (
											m.trys.push([0, 2, , 3]),
											[
												4,
												((b = {
													targetKey: i.subscriptionTargetKey,
													stripeCancelUrlPathName: a,
													paymentProvider: s,
												}),
												T(function () {
													return O(this, function (e) {
														switch (e.label) {
															case 0:
																return [
																	4,
																	S.httpService.post(
																		tC.url.purchaseSubscription(b.targetKey),
																		Y({}, b),
																	),
																];
															case 1:
																return [2, e.sent().data];
														}
													});
												})()),
											]
										);
									case 1:
										if (
											void 0 !== (u = m.sent()).invalidReason &&
											null !== u.invalidReason
										) {
											if (
												((l = (c = _(u.invalidReason.split("/"), 3))[0]),
												(d = c[1]),
												(p = c[2]),
												"EconomicRestrictions" !== l ||
													!Object.values(nf).includes(d) ||
													void 0 === p)
											)
												return [2];
											return (
												n({
													failureReason: d,
													expirationTimeInMinutes: parseInt(p, 10),
												}),
												[2]
											);
										}
										return (
											s === M.STRIPE && u.providerPayload
												? (f = JSON.parse(u.providerPayload)).CheckoutUrl &&
													(nu(
														o,
														nn.VIEW_SHOWN,
														ni.STRIPE_CHECKOUT,
														i,
														nr.SUBSCRIBE,
													),
													r(),
													(window.location.href = f.CheckoutUrl))
												: s === M.CREDITBALANCE && u.providerPayload
													? (nu(
															o,
															nn.VIEW_SHOWN,
															ni.CREDIT_BALANCE_CHECKOUT,
															i,
															nr.SUBSCRIBE,
														),
														r(),
														(window.location.href =
															((v = i.subscriptionTargetKey),
															"".concat(t1).concat(v))))
													: e(),
											[3, 3]
										);
									case 2:
										return 500 === (h = m.sent()).status && e(), t(h), [3, 3];
									case 3:
										return [2];
								}
							});
						})();
					},
					ny = function (e) {
						var t = e.title,
							n = e.show,
							r = e.assetId,
							i = e.provider,
							o = e.name,
							a = e.displayPrice,
							s = e.description,
							u = e.isForSale,
							c = e.cadence,
							l = e.cadenceDisclaimer,
							d = e.closeModal,
							p = e.primaryPaymentProviderType,
							f = e.allPaymentProviderTypes,
							h = e.subscription,
							v = t3().systemFeedbackService,
							y = t8(),
							g = y.updateModalContent,
							E = y.openModal,
							w = y.closeModal,
							C = _((0, b.useState)(!0), 2),
							I = C[0],
							R = C[1],
							x = (0, P.useTranslation)().translate,
							A = np(),
							D = A.state,
							N = A.dispatch,
							U = D.purchaseFlowUuid,
							L = D.pathName,
							j = f.length > 1,
							W = (0, b.useCallback)(
								function () {
									nu(
										U,
										nn.USER_INPUT,
										ni.PURCHASE_DISABLED_PAYMENT_MODAL,
										h,
										nr.ASK_PARENT_BUTTON,
									),
										(window.location.href = t2);
								},
								[U, h],
							),
							Y = nb(h),
							J = (0, b.useCallback)(
								function (e, t) {
									if (
										(nu(U, nn.USER_INPUT, ni.PURCHASE_MODAL, h, nr.SUBSCRIBE),
										e.stopPropagation(),
										R(!0),
										Y)
									) {
										var n,
											r,
											i = function () {
												R(!1), d();
											},
											o = function (e) {
												v.warning(e || x(K)), i();
											};
										(n = function () {
											N({
												type: t6.MARK_SUBSCRIBED,
												subscriptionTargetKey: h.subscriptionTargetKey,
											}),
												i();
										}),
											(r = function (e) {
												o(e.data.errorMessage);
											}),
											T(function () {
												var e, t, i;
												return O(this, function (a) {
													switch (a.label) {
														case 0:
															var s;
															return (
																a.trys.push([0, 2, , 3]),
																[
																	4,
																	((s = {
																		subscriptionProductTargetKey:
																			h.subscriptionTargetKey,
																		priceInRobux:
																			null != (e = h.priceInRobux) ? e : 0,
																	}),
																	T(function () {
																		var e, t, n;
																		return O(this, function (r) {
																			switch (r.label) {
																				case 0:
																					return (
																						(e =
																							s.subscriptionProductTargetKey),
																						(t = s.priceInRobux),
																						(n = tC.url.purchaseWithRobux(e)),
																						[
																							4,
																							S.httpService.post(n, {
																								priceInRobux: t,
																							}),
																						]
																					);
																				case 1:
																					return [2, r.sent().data];
																			}
																		});
																	})()),
																]
															);
														case 1:
															return (
																(t = a.sent()).isSuccess
																	? (nu(
																			U,
																			nn.VIEW_SHOWN,
																			ni.PURCHASE_MODAL,
																			h,
																			nr.SUBSCRIBE,
																		),
																		n())
																	: o(t.errorMessage),
																[3, 3]
															);
														case 2:
															return (
																500 === (i = a.sent()).status && o(""),
																r(i),
																[3, 3]
															);
														case 3:
															return [2];
													}
												});
											})();
										return;
									}
									nv(
										function () {
											v.warning(x(K)), d();
										},
										function (e) {
											var t,
												n,
												r = e.data,
												i = r.clientHint,
												o = r.errorCode;
											switch ((R(!1), o)) {
												case k.SAVED_CC_REQUIRED:
													d(),
														i
															? N({
																	type: t6.OPEN_STRIPE_MODAL,
																	clientSecret: i,
																	subscription: h,
																})
															: v.warning(x(K));
													break;
												case k.VPC_REQUIRED:
													nu(
														U,
														nn.VIEW_SHOWN,
														ni.PURCHASE_DISABLED_PAYMENT_MODAL,
														h,
														nr.SUBSCRIBE,
													),
														g(
															x("Label.AskParent"),
															x("Description.SpendingRestrictionWithSettings"),
															x("Action.GoToSettings"),
															!1,
															function () {
																return W;
															},
															x("Action.Cancel"),
														),
														d(),
														E();
													break;
												case k.EXCEED_PARENTAL_SPEND_LIMIT:
												case k.USER_HAS_SPEND_LIMIT_SET:
												case k.RESTRICTED_USER:
												case k.UNSUPPORTED_LOCALE:
													g(
														x(H),
														null != (t = x(null != (n = G[o]) ? n : ""))
															? t
															: x(K),
														x("Action.OK"),
														!0,
														function () {
															return w;
														},
													),
														d(),
														E();
													break;
												default:
													v.warning(x(K));
											}
											d();
										},
										function (e) {
											R(!1),
												g(
													x(H),
													nm(x, e.failureReason, e.expirationTimeInMinutes),
													x("Action.OK"),
													!0,
													function () {
														return w;
													},
												),
												d(),
												E();
										},
										function () {
											return R(!1);
										},
										h,
										U,
										L,
										t,
									);
								},
								[w, d, N, Y, E, L, U, h, v, x, g],
							);
						(0, b.useEffect)(
							function () {
								(Y || p) && R(!1);
							},
							[Y, p],
						);
						var X = (0, b.useMemo)(
							function () {
								if (!u)
									return (0, m.jsx)(tI.Button, {
										width: tI.Button.widths.full,
										size: tI.Button.sizes.large,
										onClick: function (e) {
											return J(e, p);
										},
										isDisabled: !0,
										children: x(z),
									});
								if (!j)
									return (0, m.jsx)(tI.Button, {
										width: tI.Button.widths.full,
										size: tI.Button.sizes.large,
										onClick: function (e) {
											return J(e, M.STRIPE);
										},
										children: x(B),
									});
								var e = F,
									t = f[1];
								return (
									p === M.CREDITBALANCE && (e = V),
									(0, m.jsxs)("div", {
										children: [
											(0, m.jsx)(tI.Button, {
												width: tI.Button.widths.full,
												size: tI.Button.sizes.large,
												onClick: function (e) {
													return J(e, p);
												},
												children: x(e) || p,
											}),
											(0, m.jsx)(tI.Button, {
												width: tI.Button.widths.full,
												size: tI.Button.sizes.large,
												className: "btn-secondary-lg btn-secondary-margin",
												onClick: function (e) {
													return J(e, t || "");
												},
												children: x(q) || t,
											}),
										],
									})
								);
							},
							[u, j, f, p, x, J],
						);
						return (0, m.jsxs)(tI.Modal, {
							show: n,
							onHide: d,
							size: "md",
							className: "rbx-subscription-modal",
							centered: !0,
							scrollable: !1,
							children: [
								(0, m.jsx)(tI.Modal.Header, {
									title: t,
									showCloseButton: !0,
									onClose: d,
								}),
								(0, m.jsxs)(tI.Modal.Body, {
									children: [
										(0, m.jsxs)("div", {
											className: "modal-body-sub-info",
											children: [
												(0, m.jsx)("div", {
													className: "thumbnail-container",
													children: (0, m.jsx)(tx.Thumbnail2d, {
														type: tx.ThumbnailTypes.assetThumbnail,
														targetId: r,
														altName: o,
														imgClassName: "subscription-thumbnail",
														containerClass: "subscription-thumbnail",
													}),
												}),
												(0, m.jsx)("span", {
													className:
														"font-header-2 text-emphasis sub-info sub-text-normal",
													children: i,
												}),
												(0, m.jsx)("span", {
													className:
														"font-header-1 text-emphasis sub-info sub-text-title",
													children: o,
												}),
												(0, m.jsxs)("span", {
													className: "sub-info",
													children: [
														(0, m.jsx)("span", {
															className:
																"font-header-2 text-emphasis sub-text-normal",
															children: a,
														}),
														(0, m.jsx)("span", {
															className:
																"font-header-2 text-default sub-text-normal",
															children: c,
														}),
													],
												}),
												(0, m.jsx)("span", {
													className:
														"font-header-2 text-default sub-info sub-text-normal",
													children: l,
												}),
											],
										}),
										(0, m.jsx)("div", {
											className:
												"font-header-2 text-default description sub-info sub-text-normal",
											children: s,
										}),
									],
								}),
								(0, m.jsx)(tI.Modal.Footer, {
									className: j ? "modal-footer-2-button" : "",
									children: I
										? (0, m.jsx)("span", {
												className: "spinner spinner-default",
											})
										: X,
								}),
							],
						});
					};
				(0, b.createContext)(null), (0, b.createContext)(null);
				var ng = (0, b.createContext)(null),
					nP = { Small: "XSmall", Medium: "Small", Large: "Medium" },
					nE = {
						Small: ["height-600", "text-label-small"],
						Medium: ["height-800", "text-label-medium"],
						Large: ["height-1000", "text-label-medium"],
					},
					nS = {
						Small: "padding-left-small",
						Medium: "padding-left-medium",
						Large: "padding-left-large",
					},
					nw = {
						Small: "padding-left-small",
						Medium: "padding-left-medium",
						Large: "padding-left-medium",
					},
					nC = {
						Small: "padding-right-small",
						Medium: "padding-right-medium",
						Large: "padding-right-large",
					},
					nT = {
						Small: "padding-right-small",
						Medium: "padding-right-medium",
						Large: "padding-right-medium",
					},
					nI = {
						Small: "padding-left-xsmall",
						Medium: "padding-left-[var(--size-150)]",
						Large: "padding-left-small",
					},
					nR = {
						Small: "padding-right-[var(--size-150)]",
						Medium: "padding-right-small",
						Large: "padding-right-[var(--size-250)]",
					},
					nx = { Standard: "bg-shift-300", Utility: "bg-none" },
					nA = {
						Small: "size-[var(--icon-size-xsmall)]",
						Medium: "size-[var(--icon-size-small)]",
						Large: "size-[var(--icon-size-medium)]",
					},
					n_ = function (e) {
						var t = e.iconName,
							n = e.node,
							r = e.size;
						return null != t
							? v().createElement(tk, { name: t, size: nP[r] })
							: null != n
								? v().createElement(
										"span",
										{
											className: tN(
												"inline-flex items-center justify-center shrink-0",
												nA[r],
											),
										},
										n,
									)
								: null;
					},
					nO = (0, b.forwardRef)(function (e, t) {
						var n,
							r = tD([e, t]),
							i = r[0],
							o = r.slice(1),
							a = i.className,
							s = i.style,
							u = i.text,
							c = i.isDisabled,
							l = i.size,
							d = i.variant,
							p = void 0 === d ? "Standard" : d,
							f = i.leadingIconName,
							h = i.leadingIconNode,
							m = i.trailingIconName,
							y = i.trailingIconNode,
							g = t_(i, [
								"className",
								"style",
								"text",
								"isDisabled",
								"size",
								"variant",
								"leadingIconName",
								"leadingIconNode",
								"trailingIconName",
								"trailingIconNode",
							]),
							P = _(o, 1)[0],
							E = (0, b.useContext)(ng),
							S =
								null != (n = null == E ? void 0 : E.size)
									? n
									: void 0 === l
										? "Medium"
										: l,
							w =
								(void 0 !== c && c) ||
								(null == E ? void 0 : E.isDisabled) ||
								!1,
							C = null != f || null != h,
							T = null != m || null != y,
							I = tN(
								w ? tB : [tL, "cursor-pointer"],
								"relative flex justify-center items-center radius-circle stroke-none",
								C ? nw[S] : nS[S],
								T ? nT[S] : nC[S],
								nE[S],
								a,
							),
							R = v().createElement(
								v().Fragment,
								null,
								v().createElement(tj, null),
								v().createElement(n_, { iconName: f, node: h, size: S }),
								v().createElement(
									"span",
									{
										className: tN(
											"padding-y-xsmall text-no-wrap text-truncate-end",
											C && nI[S],
											T && nR[S],
										),
									},
									u,
								),
								v().createElement(n_, { iconName: m, node: y, size: S }),
							),
							x = Y({ textDecoration: "none" }, s);
						if (g.asChild) {
							g.as, g.asChild;
							var A = g.children,
								O = t_(g, ["as", "asChild", "children"]),
								D = v().Children.only(A),
								N = function (e) {
									e.preventDefault(), e.stopPropagation();
								};
							return v().createElement(
								tW,
								tM(Y({ ref: P }, O), {
									"aria-disabled": w || void 0,
									tabIndex: w ? -1 : O.tabIndex,
									onClickCapture: w ? N : O.onClickCapture,
									onAuxClickCapture: w ? N : O.onAuxClickCapture,
									className: tN(I, nx[p], "content-action-utility"),
									style: x,
								}),
								v().cloneElement(D, {}, R),
							);
						}
						if ("a" === g.as) {
							g.as;
							var U = g.href,
								k = t_(g, ["as", "href"]);
							return v().createElement(
								"a",
								tM(Y({ ref: P }, k), {
									"aria-disabled": w,
									href: w ? void 0 : U,
									className: tN(I, nx[p], "content-action-utility"),
									style: x,
								}),
								R,
							);
						}
						g.as;
						var M = g.isChecked,
							L = g.onCheckedChange,
							j = t_(g, ["as", "isChecked", "onCheckedChange"]);
						return v().createElement(
							"button",
							tM(Y({ ref: P, type: "button" }, j), {
								className: tN(
									M ? "bg-inverse-surface-0" : nx[p],
									M ? "content-inverse-emphasis" : "content-action-utility",
									I,
								),
								style: x,
								"aria-pressed": M,
								disabled: w,
								onClick:
									null == L
										? void 0
										: function () {
												return L(!M);
											},
							}),
							R,
						);
					}),
					nD = (0, b.forwardRef)(function (e, t) {
						var n = tD([e, t]),
							r = n[0],
							i = n.slice(1),
							o = r.className,
							a = r.style,
							s = r.orientation,
							u = void 0 === s ? "horizontal" : s,
							c = r.variant,
							l = void 0 === c ? "Standard" : c,
							d = t_(r, ["className", "style", "orientation", "variant"]),
							p = _(i, 1)[0],
							f = "vertical" === u,
							h = {};
						return (
							f || "Inset" !== l
								? f || "InsetLeft" !== l
									? f ||
										"InsetRight" !== l ||
										(h = { marginRight: "var(--padding-xlarge)" })
									: (h = { marginLeft: "var(--padding-xlarge)" })
								: (h = {
										marginLeft: "var(--padding-xlarge)",
										marginRight: "var(--padding-xlarge)",
									}),
							v().createElement(
								"div",
								tM(Y({ ref: p }, d), {
									role: "separator",
									"data-orientation": u,
									"aria-orientation": u,
									style: Y(
										{
											borderRightWidth: 0,
											borderBottomWidth: 0,
											boxSizing: "border-box",
											borderStyle: "solid",
										},
										f
											? {
													height: "100%",
													width: 0,
													borderLeftWidth: "var(--stroke-standard)",
													borderTopWidth: 0,
												}
											: "Thick" === l
												? {
														height: "var(--size-250)",
														borderTop: "var(--stroke-standard)",
														borderLeftWidth: 0,
														background:
															"var(--color-common-heavydivider, rgba(0, 0, 0, 0.50))",
													}
												: {
														height: 0,
														borderTopWidth: "var(--stroke-standard)",
														borderLeftWidth: 0,
													},
										h,
										a,
									),
									className: tN("stroke-default self-stretch", o),
								}),
							)
						);
					});
				nD.displayName = "Divider";
				var nN = {
						Small: "padding-xsmall",
						Medium: "padding-small",
						Large: "padding-small",
					},
					nU = { Utility: "bg-action-link", OverMedia: "bg-over-media-100" },
					nk = function (e) {
						var t = e.variant,
							n = e.size,
							r = e.isCircular,
							i = e.className,
							o = t_(e, ["variant", "size", "isCircular", "className"]);
						return v().createElement(
							"button",
							Y(
								{
									type: "button",
									className: tN(
										"foundation-web-close-affordance flex stroke-none bg-none cursor-pointer",
										tL,
										nU[t],
										nN[n],
										r && "radius-circle",
										i,
									),
								},
								o,
							),
							v().createElement(tj, null),
							v().createElement(tk, { name: "icon-regular-x", size: n }),
						);
					},
					nM = (0, b.forwardRef)(function (e, t) {
						var n = tD([e, t]),
							r = n[0],
							i = n.slice(1),
							o = r.title,
							a = r.icon,
							s = r.actionLabel,
							u = r.onAction,
							c = r.actions,
							l = r.onClose,
							d = r.closeIconAriaLabel,
							p = r.shouldAutoDismiss,
							f = r.autoDismissDurationMs,
							h = r.className,
							m = t_(r, [
								"title",
								"icon",
								"actionLabel",
								"onAction",
								"actions",
								"onClose",
								"closeIconAriaLabel",
								"shouldAutoDismiss",
								"autoDismissDurationMs",
								"className",
							]),
							y = _(i, 1)[0],
							g = _((0, b.useState)("enter"), 2),
							P = g[0],
							E = g[1],
							S = (0, b.useRef)(void 0),
							w = (0, b.useRef)(void 0),
							C = (0, b.useRef)(void 0),
							T = (0, b.useRef)(null),
							I =
								null != c
									? c
									: s &&
										u &&
										v().createElement(
											t0,
											{
												size: "Small",
												variant: "Utility",
												className: "content-inverse-emphasis",
												onClick: u,
												ref: T,
											},
											s,
										),
							R = !!I,
							x = o.length > 80,
							A = null == p || p,
							O = 4e3;
						R && (O = x ? 1e4 : 7e3);
						var D = null != f ? f : O,
							N = (0, b.useCallback)(
								function () {
									"exit" !== P &&
										(E("exit"),
										void 0 !== w.current &&
											(window.clearTimeout(w.current), (w.current = void 0)),
										(C.current = window.setTimeout(function () {
											null == l || l();
										}, 150)));
								},
								[l, P],
							);
						(0, b.useEffect)(function () {
							return (
								(S.current = window.requestAnimationFrame(function () {
									E("idle");
								})),
								function () {
									void 0 !== S.current &&
										window.cancelAnimationFrame(S.current);
								}
							);
						}, []),
							(0, b.useEffect)(
								function () {
									void 0 !== w.current &&
										(window.clearTimeout(w.current), (w.current = void 0)),
										A &&
											"exit" !== P &&
											(w.current = window.setTimeout(function () {
												N();
											}, D));
								},
								[D, A, P, N],
							),
							(0, b.useEffect)(
								function () {
									var e;
									R && (null == (e = T.current) || e.focus());
								},
								[R],
							),
							(0, b.useEffect)(function () {
								return function () {
									void 0 !== w.current && window.clearTimeout(w.current),
										void 0 !== C.current && window.clearTimeout(C.current),
										void 0 !== S.current &&
											window.cancelAnimationFrame(S.current);
								};
							}, []);
						var U = {
								position: "fixed",
								left: "50%",
								bottom:
									"max(var(--padding-xxlarge, 32px), env(safe-area-inset-bottom))",
								transform: "translate(-50%, ".concat(
									"idle" === P ? "0" : "120%",
									")",
								),
								zIndex: "var(--foundation-portal-zindex, 9999)",
							},
							k = m.style ? Y({}, U, m.style) : U;
						return v().createElement(
							"div",
							Y(
								{
									ref: y,
									role: "status",
									"aria-live": "polite",
									className: tN(
										"flex items-center gap-xxlarge radius-medium shadow-transient-low bg-inverse-surface-0 padding-x-medium padding-y-medium stroke-standard shrink-0",
										"max-width-[480px] min-height-[48px]",
										"min-width-[min(100%-max(2_*_var(--margin-small),env(safe-area-inset-left)+env(safe-area-inset-right)),393px)]",
										"foundation-web-portal-zindex pointer-events-auto",
										"exit" === P ? "ease-standard-in" : "ease-standard-out",
										h,
									),
									style: tM(Y({}, k), {
										transitionDuration: "".concat(
											"exit" === P ? 150 : 200,
											"ms",
										),
										transitionProperty: "transform",
									}),
								},
								m,
							),
							v().createElement(
								"div",
								{
									className:
										"flex items-center gap-medium grow-1 basis-0 min-h-[40px]",
								},
								a &&
									v().createElement(tk, {
										name: a,
										size: "Small",
										className: "shrink-0 content-inverse-emphasis",
									}),
								v().createElement(
									"div",
									{
										className:
											"grow-1 basis-0 text-caption-large content-inverse-emphasis text-truncate-end",
									},
									o,
								),
							),
							v().createElement(
								"div",
								{
									className: "flex items-center justify-end gap-small shrink-0",
								},
								I,
								l &&
									v().createElement(nk, {
										variant: "Utility",
										size: "Small",
										isCircular: !0,
										className: "content-inverse-emphasis",
										"aria-label": void 0 === d ? "Dismiss snackbar" : d,
										onClick: N,
									}),
							),
						);
					}),
					nL = function (e) {
						var t = e.show,
							n = e.subscription,
							r = e.onClose,
							i = e.onSubscribe,
							o = e.onReport,
							a = e.translate,
							s = n.name,
							u = n.subscriptionProviderName,
							c = n.description,
							l = n.displayPrice,
							d = n.iconImageAssetId,
							p = n.isForSale,
							f = nb(n),
							h = _((0, b.useState)(!1), 2),
							y = h[0],
							P = h[1],
							E = _((0, b.useState)(!1), 2),
							S = E[0],
							w = E[1],
							C = (0, b.useRef)(null),
							I = (0, b.useCallback)(function () {
								var e = C.current;
								e && w(e.scrollHeight - e.scrollTop - e.clientHeight <= 2);
							}, []),
							R = (0, b.useCallback)(
								function (e) {
									"Escape" === e.key && r();
								},
								[r],
							);
						(0, b.useEffect)(
							function () {
								return (
									t
										? (document.addEventListener("keydown", R),
											(document.body.style.overflow = "hidden"),
											requestAnimationFrame(I))
										: w(!1),
									function () {
										document.removeEventListener("keydown", R),
											(document.body.style.overflow = "");
									}
								);
							},
							[t, R, I],
						);
						var x = (0, b.useCallback)(
								function () {
									return T(function () {
										var e, t;
										return O(this, function (r) {
											switch (r.label) {
												case 0:
													return (
														r.trys.push([0, 2, , 3]),
														(e = ""
															.concat(window.location.origin)
															.concat(window.location.pathname)),
														(t = ""
															.concat(e, "#!/store?subscription=")
															.concat(
																encodeURIComponent(n.subscriptionTargetKey),
															)),
														[4, navigator.clipboard.writeText(t)]
													);
												case 1:
													return r.sent(), P(!0), [3, 3];
												case 2:
													return r.sent(), [3, 3];
												case 3:
													return [2];
											}
										});
									})();
								},
								[n.subscriptionTargetKey],
							),
							A = (0, b.useCallback)(
								function (e) {
									e.target === e.currentTarget && r();
								},
								[r],
							),
							D = (0, m.jsxs)(v().Fragment, {
								children: [
									(0, m.jsx)("div", {
										className: "subscription-drawer-overlay".concat(
											t ? " open" : "",
										),
										onClick: A,
									}),
									(0, m.jsxs)("div", {
										className: "subscription-drawer".concat(t ? " open" : ""),
										children: [
											(0, m.jsx)("div", {
												className: "subscription-drawer-header",
												children: (0, m.jsx)(tk, {
													name: "icon-filled-x",
													size: "Large",
													onClick: r,
												}),
											}),
											(0, m.jsxs)("div", {
												className: "subscription-drawer-body",
												ref: C,
												onScroll: I,
												children: [
													(0, m.jsx)("div", {
														className: "drawer-thumbnail-container-wrapper",
														children: (0, m.jsx)("div", {
															className: "drawer-thumbnail-container",
															children: (0, m.jsx)(tx.Thumbnail2d, {
																type: tx.ThumbnailTypes.assetThumbnail,
																size: tx.DefaultThumbnailSize,
																targetId: d,
																altName: s,
																imgClassName: "subscription-thumbnail",
																containerClass: "subscription-thumbnail",
															}),
														}),
													}),
													(0, m.jsx)("span", {
														className:
															"text-heading-small content-emphasis drawer-sub-name",
														children: s,
													}),
													(0, m.jsx)("p", {
														className:
															"text-body-large content-default drawer-provider-name",
														children: u,
													}),
													p &&
														(0, m.jsxs)("div", {
															className: "drawer-price-row",
															children: [
																f
																	? (0, m.jsxs)(v().Fragment, {
																			children: [
																				(0, m.jsx)(tk, {
																					name: "icon-filled-robux",
																					size: "Small",
																					className: "content-emphasis",
																				}),
																				(0, m.jsx)("span", {
																					className:
																						"text-title-large content-emphasis",
																					children: l,
																				}),
																			],
																		})
																	: (0, m.jsx)("span", {
																			className:
																				"text-title-large content-emphasis",
																			children: l,
																		}),
																(0, m.jsx)("span", {
																	className:
																		"text-title-large content-emphasis drawer-price-cadence",
																	children: a(L),
																}),
															],
														}),
													(0, m.jsxs)("div", {
														className: "drawer-chips-row",
														children: [
															(0, m.jsx)(nO, {
																size: "Medium",
																text: a("Action.Share"),
																variant: "Standard",
																isChecked: !1,
																leadingIconName:
																	"icon-regular-arrow-thick-to-right",
																onCheckedChange: x,
															}),
															(0, m.jsx)(nO, {
																size: "Medium",
																text: a("Action.Report"),
																variant: "Standard",
																isChecked: !1,
																leadingIconName: "icon-regular-flag",
																onCheckedChange: o,
															}),
														],
													}),
													(0, m.jsx)("div", {
														className: "font-body drawer-description",
														children: c,
													}),
												],
											}),
											(0, m.jsxs)("div", {
												className: "subscription-drawer-footer",
												children: [
													!S &&
														(0, m.jsx)(nD, {
															orientation: "horizontal",
															variant: "Standard",
														}),
													(0, m.jsx)(t0, {
														as: "button",
														size: "Large",
														variant: "Emphasis",
														isDisabled: !p,
														onClick: i,
														children: a(p ? B : z),
													}),
												],
											}),
										],
									}),
									y &&
										(0, m.jsx)("div", {
											className: "subscription-drawer-snackbar",
											children: (0, m.jsx)(nM, {
												title: a("Message.LinkCopied"),
												shouldAutoDismiss: !0,
												onClose: function () {
													return P(!1);
												},
											}),
										}),
								],
							});
						return g().createPortal(D, document.body);
					},
					nj = D.EnvironmentUrls.domain,
					nB =
						(((p = {}).INVALID = "INVALID"),
						(p.PAGE_LOAD = "PAGE_LOAD"),
						(p.VIEW_ACTIVE = "VIEW_ACTIVE"),
						(p.VIEW_INACTIVE = "VIEW_INACTIVE"),
						(p.CLICK_CANCEL = "CLICK_CANCEL"),
						(p.CANCEL_SUCCESS = "CANCEL_SUCCESS"),
						(p.EMAIL_REFERER_PAGE_LOAD = "EMAIL_REFERER_PAGE_LOAD"),
						(p.CLICK_EDIT_PAYMENT_METHOD = "CLICK_EDIT_PAYMENT_METHOD"),
						(p.CLICK_UPDATE_PAYMENT_METHOD = "CLICK_UPDATE_PAYMENT_METHOD"),
						(p.UPDATE_PAYMENT_METHOD_SUCCESS = "UPDATE_PAYMENT_METHOD_SUCCESS"),
						(p.UPDATE_PAYMENT_METHOD_EXPIRATION_SUCCESS =
							"UPDATE_PAYMENT_METHOD_EXPIRATION_SUCCESS"),
						(p.UPDATE_PAYMENT_METHOD_ADD_CARD_CLICKED =
							"UPDATE_PAYMENT_METHOD_ADD_CARD_CLICKED"),
						(p.UPDATE_PAYMENT_METHOD_ADD_CARD_SUCCESS =
							"UPDATE_PAYMENT_METHOD_ADD_CARD_SUCCESS"),
						(p.UPDATE_PAYMENT_METHOD_FAILURE = "UPDATE_PAYMENT_METHOD_FAILURE"),
						(p.UPDATE_PAYMENT_METHOD_EXPIRATION_FAILURE =
							"UPDATE_PAYMENT_METHOD_EXPIRATION_FAILURE"),
						(p.UPDATE_PAYMENT_METHOD_ADD_CARD_FAILURE =
							"UPDATE_PAYMENT_METHOD_ADD_CARD_FAILURE"),
						(p.RESUBSCRIBE_SUCCESS = "RESUBSCRIBE_SUCCESS"),
						(p.CLICK_RESUBSCRIBE = "CLICK_RESUBSCRIBE"),
						p);
				new ne(new t9({ baseUrl: "https://ecsv2.".concat(nj, "/www") }));
				var nV = "GetPaymentMethodsFailed";
				nB.CLICK_UPDATE_PAYMENT_METHOD,
					nB.UPDATE_PAYMENT_METHOD_SUCCESS,
					nB.UPDATE_PAYMENT_METHOD_FAILURE,
					nB.EMAIL_REFERER_PAGE_LOAD,
					nB.UPDATE_PAYMENT_METHOD_ADD_CARD_CLICKED,
					nB.UPDATE_PAYMENT_METHOD_ADD_CARD_SUCCESS,
					nB.UPDATE_PAYMENT_METHOD_ADD_CARD_FAILURE,
					nB.CLICK_RESUBSCRIBE,
					nB.RESUBSCRIBE_SUCCESS;
				var nF = null,
					nq = function (e) {
						var t = e.subscription,
							n = _((0, b.useState)(!1), 2),
							r = n[0],
							i = n[1],
							o = _((0, b.useState)(!1), 2),
							a = o[0],
							s = o[1],
							u = _((0, b.useState)(""), 2),
							c = u[0],
							l = u[1],
							d = _((0, b.useState)([""]), 2),
							p = d[0],
							f = d[1],
							h = t3().systemFeedbackService,
							v = (0, P.useTranslation)().translate,
							y = np(),
							g = y.state,
							E = y.dispatch,
							w = g.purchaseFlowUuid,
							C = g.pathName,
							I = t.name,
							R = t.subscriptionProviderName,
							x = t.description,
							A = t.displayPrice,
							N = t.iconImageAssetId,
							U = t.subscriptionTargetKey,
							k = t.isForSale,
							H = t.priceInRobux,
							G = t.userBasePriceInRobux,
							W = t.priceDiscountDetails,
							Y = nb(t),
							J = (0, b.useMemo)(
								function () {
									if (!G || !(null == W ? void 0 : W.length) || !H) return null;
									var e = G - H;
									return e <= 0
										? null
										: {
												originalPrice: G,
												totalDiscountAmount: e,
												totalDiscountPercentage: Math.round((e / G) * 100),
												discounts: W.map(function (e) {
													return {
														discountAmount: e.amountInRobux,
														discountPercentage: e.percent,
														discountCampaign: e.type,
													};
												}),
											};
								},
								[G, W, H],
							);
						(0, b.useEffect)(
							function () {
								var e = window.location,
									t = e.hash,
									n = e.pathname,
									r = e.search,
									i = t.indexOf("?");
								if (
									-1 !== i &&
									new URLSearchParams(t.substring(i)).get("subscription") === U
								) {
									s(!0);
									var o = t.substring(0, i);
									window.history.replaceState(
										null,
										"",
										"".concat(n).concat(r).concat(o),
									);
								}
							},
							[U],
						);
						var X = (0, b.useMemo)(
								function () {
									return (0, m.jsx)(tx.Thumbnail2d, {
										type: tx.ThumbnailTypes.assetThumbnail,
										size: tx.DefaultThumbnailSize,
										targetId: N,
										altName: I,
										imgClassName: "subscription-thumbnail",
										containerClass: "subscription-thumbnail-container-class",
									});
								},
								[N, I],
							),
							Q = (0, b.useCallback)(function () {
								return T(function () {
									var e, t;
									return O(this, function (n) {
										switch (n.label) {
											case 0:
												return [
													4,
													T(function () {
														var e;
														return O(this, function (t) {
															switch (t.label) {
																case 0:
																	if (nF) return [2, nF];
																	t.label = 1;
																case 1:
																	return (
																		t.trys.push([1, 3, , 4]),
																		[
																			4,
																			D.Guac.callBehaviour(
																				"abuse-reporting-revamp",
																			),
																		]
																	);
																case 2:
																	if (!(e = t.sent()))
																		return [2, { EnableSubscriptions: !1 }];
																	return [
																		2,
																		(nF = Promise.resolve({
																			EnableSubscriptions:
																				!!e.EnableSubscriptions,
																		})),
																	];
																case 3:
																	return (
																		t.sent(), [2, { EnableSubscriptions: !1 }]
																	);
																case 4:
																	return [2];
															}
														});
													})(),
												];
											case 1:
												var r;
												if (
													null == (e = n.sent())
														? void 0
														: e.EnableSubscriptions
												)
													return (
														(t = tC.url.getAbuseReportRevampUrl({
															abuseVector: "subscriptions",
															submitterId: D.CurrentUser.userId,
															targetId: U,
															custom: JSON.stringify({
																stringId: N.toString(),
															}),
														})),
														(window.location.href = t),
														[2]
													);
												return (
													((r = {
														subscriptionTargetKey: U,
														imageAssetId: N.toString(),
														reporterId: D.CurrentUser.userId,
													}),
													T(function () {
														return O(this, function (e) {
															switch (e.label) {
																case 0:
																	return [
																		4,
																		S.httpService.post(
																			tC.url.submitSafetyEvent,
																			{
																				safetyEvent: {
																					eventTime: Date.now(),
																					idempotencyKey: "subscriptions/"
																						.concat(
																							r.subscriptionTargetKey,
																							"/",
																						)
																						.concat(r.reporterId),
																					tags: {
																						SUBMITTER_USER_ID: {
																							valueList: [
																								{ data: r.reporterId },
																							],
																						},
																						REPORTED_ABUSE_VECTOR: {
																							valueList: [
																								{ data: "subscriptions" },
																							],
																						},
																						REPORT_TARGET_SUBSCRIPTION_TARGET_KEY:
																							{
																								valueList: [
																									{
																										data: r.subscriptionTargetKey,
																									},
																								],
																							},
																						REPORT_TARGET_ASSET_ID: {
																							valueList: [
																								{ data: r.imageAssetId },
																							],
																						},
																						ENTRY_POINT: {
																							valueList: [{ data: "website" }],
																						},
																						REPORTED_ABUSE_CATEGORY: {
																							valueList: [
																								{ data: "ABUSE_TYPE_OTHER" },
																							],
																						},
																						REPORTER_COMMENT: {
																							valueList: [{ data: "" }],
																						},
																					},
																				},
																			},
																		),
																	];
																case 1:
																	return [2, e.sent().data.id];
															}
														});
													})())
														.then(function () {
															return h.success(v("Message.ReportSubmitted"));
														})
														.catch(function () {
															return h.warning(v(K));
														}),
													[2]
												);
										}
									});
								})();
							}, []),
							$ = _(
								(0, b.useMemo)(function () {
									return (0, tA.createItemPurchase)({ forceUnifiedModal: !0 });
								}, []),
								2,
							),
							Z = $[0],
							ee = $[1],
							et = (0, b.useCallback)(
								function () {
									if (
										(nu(
											w,
											nn.USER_INPUT,
											ni.DEVSUB_CARD,
											t,
											nr.OPEN_PURCHASE_MODAL,
										),
										ee)
									) {
										Y
											? l("Robux")
											: tT(t.subscriptionTargetKey)
													.then(function (e) {
														l(e.primaryPaymentProviderType),
															f(e.allPaymentProviderTypes);
													})
													.catch(function () {
														(0, tR.fireEvent)(nV), l(M.STRIPE), f([M.STRIPE]);
													}),
											ee.start();
										return;
									}
									Y
										? (l("Robux"), f(["Robux"]))
										: tT(t.subscriptionTargetKey)
												.then(function (e) {
													l(e.primaryPaymentProviderType),
														f(e.allPaymentProviderTypes);
												})
												.catch(function () {
													(0, tR.fireEvent)(nV), l(M.STRIPE), f([M.STRIPE]);
												}),
										i(!0);
								},
								[Y, ee, w, t],
							),
							en = (0, b.useCallback)(
								function () {
									E({ type: t6.MARK_SUBSCRIBED, subscriptionTargetKey: U });
								},
								[E, U],
							);
						return (0, m.jsxs)("div", {
							className: "subscription-card-item bg-shift-200",
							children: [
								(0, m.jsxs)("div", {
									className: "subscription-card-info",
									onClick: function () {
										return s(!0);
									},
									children: [
										(0, m.jsx)("div", {
											className: "subscription-card-thumbnail",
											children: X,
										}),
										(0, m.jsxs)("div", {
											className: "subscription-card-text",
											children: [
												(0, m.jsx)("span", {
													className:
														"text-title-medium content-emphasis subscription-card-title",
													children: I,
												}),
												x &&
													(0, m.jsx)("span", {
														className:
															"text-body-medium content-default subscription-card-description",
														children: x,
													}),
												k &&
													(0, m.jsxs)("div", {
														className: "subscription-card-price",
														children: [
															Y &&
																(0, m.jsx)(tk, {
																	name: "icon-filled-robux",
																	size: "Small",
																	className: "content-default",
																}),
															(0, m.jsxs)("span", {
																className: "text-body-medium content-default",
																children: [A, v(L)],
															}),
														],
													}),
											],
										}),
									],
								}),
								(0, m.jsx)(t0, {
									as: "button",
									size: "Medium",
									variant: "Standard",
									isDisabled: !k,
									onClick: et,
									children: k ? v(B) : v(z),
								}),
								(0, m.jsxs)("div", {
									className: "subscription-card-overlays",
									children: [
										Z
											? (0, m.jsx)(Z, {
													translate: v,
													productId: 0,
													thumbnail: X,
													assetName: I,
													assetType: "Subscription",
													sellerName: R,
													expectedCurrency: 1,
													expectedSellerId:
														parseInt(t.subscriptionProviderId, 10) || 0,
													expectedPrice: null != H ? H : 0,
													displayPrice: Y ? void 0 : A,
													showSuccessBanner: !0,
													onPurchaseSuccess: en,
													subscriptionTargetKey: U,
													subscriptionPaymentProvider: c || "Robux",
													subscriptionTitle: v(j),
													primaryActionButtonText: Y
														? v(B)
														: c === M.CREDITBALANCE
															? v(V)
															: v(F),
													subscriptionSecondaryPaymentProvider:
														!Y && p.length > 1 ? p[1] : void 0,
													secondaryActionButtonText:
														!Y && p.length > 1 ? v(q) : void 0,
													subscriptionFooterDisclaimer: v(
														"Text.DisclaimerRecurMonthly",
													),
													subscriptionCancelPath: C,
													priceSuffix: v(L),
													discountInformation: J,
												})
											: (0, m.jsx)(ny, {
													title: v(j),
													show: r,
													assetId: N,
													provider: R,
													name: I,
													displayPrice: A,
													description: x,
													isForSale: k,
													cadence: v(L),
													cadenceDisclaimer: v("Text.DisclaimerMonthly"),
													closeModal: function () {
														return i(!1);
													},
													primaryPaymentProviderType: c,
													allPaymentProviderTypes: p,
													subscription: t,
												}),
										(0, m.jsx)(nL, {
											show: a,
											subscription: t,
											onClose: function () {
												return s(!1);
											},
											onSubscribe: et,
											onReport: Q,
											translate: v,
										}),
									],
								}),
							],
						});
					},
					nz = function (e) {
						var t = e.subscriptions,
							n = (0, P.useTranslation)().translate,
							r = (0, b.useRef)(null),
							i = (0, b.useRef)(!1),
							o = (0, b.useRef)(0),
							a = (0, b.useRef)(0),
							s = (0, b.useCallback)(function (e) {
								r.current &&
									((i.current = !0),
									(o.current = e.pageX - r.current.offsetLeft),
									(a.current = r.current.scrollLeft),
									(r.current.style.scrollSnapType = "none"),
									(r.current.style.cursor = "grabbing"));
							}, []),
							u = (0, b.useCallback)(function (e) {
								if (i.current && r.current) {
									e.preventDefault();
									var t = (e.pageX - r.current.offsetLeft - o.current) * 1.5;
									r.current.scrollLeft = a.current - t;
								}
							}, []),
							c = (0, b.useCallback)(function () {
								r.current &&
									((i.current = !1),
									(r.current.style.scrollSnapType = "x mandatory"),
									(r.current.style.cursor = ""));
							}, []);
						if (!t) return (0, m.jsx)(tI.Loading, {});
						if (0 === t.length)
							return (0, m.jsx)("p", {
								className: "section-content-off",
								children: n("Message.NoSubscriptionsAvailable"),
							});
						var l = t.length > 2;
						return (0, m.jsx)("div", {
							ref: r,
							className: "subscriptions-scroll-container".concat(
								l ? " has-peek" : "",
							),
							onMouseDown: s,
							onMouseMove: u,
							onMouseUp: c,
							onMouseLeave: c,
							role: "list",
							children: t.map(function (e) {
								return (0, m.jsx)(nq, { subscription: e }, e.name);
							}),
						});
					},
					nK = n(696),
					nH = n(199),
					nG = "incorrect_cvc",
					nW = "expired_card",
					nY = function (e) {
						var t = e.errorCode,
							n = (0, P.useTranslation)().translate,
							r = "";
						switch (t) {
							case nG:
								r = n("Error.StripeIncorrectCVC");
								break;
							case nW:
								r = n("Error.StripeCardExpired");
								break;
							default:
								return null;
						}
						return (0, m.jsx)("div", {
							className: "alert-warning small-oneline form-error-banner",
							children: r,
						});
					},
					nJ = function (e) {
						var t = e.onFormStatusChange,
							n = e.inputEmail,
							r = e.setInputEmail,
							i = e.stripeErrorCode,
							o = e.elements,
							a = _((0, b.useState)(!1), 2),
							s = a[0],
							u = a[1],
							c = (0, P.useTranslation)().translate,
							l = (0, b.useRef)(null),
							d = (0, b.useRef)(null),
							p = _((0, b.useState)(!1), 2),
							f = p[0],
							h = p[1],
							v = _((0, b.useState)(!1), 2),
							y = v[0],
							g = v[1],
							E = {
								__html: c("Message.StripeAddPaymentMethodDisclosure", {
									stripeTermsOfUseLinkStart:
										'<a href="https://stripe.com/legal/end-users" class="text-link" target="_blank">',
									stripeTermsOfUseLinkEnd: "</a>",
									stripePrivacyPolicyLinkStart:
										'<a href=\'https://stripe.com/privacy\' class="text-link" target="_blank">',
									stripePrivacyPolicyLinkEnd: "</a>",
								}),
							},
							S = (0, b.useCallback)(
								function (e) {
									var t = e.target.value.trim().replace(/\s/g, ""),
										n = new RegExp(
											/^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
										);
									u("" !== t && null === n.exec(t)), r(t);
								},
								[r],
							);
						return (
							(0, b.useEffect)(
								function () {
									if (
										!l.current &&
										((l.current = null == o ? void 0 : o.getElement("payment")),
										l.current)
									) {
										var e;
										l.current.on("ready", function () {
											var e;
											null == (e = l.current) || e.clear();
										}),
											null == (e = l.current) ||
												e.on("change", function (e) {
													h(e.complete);
												});
									}
									!d.current &&
										((d.current = null == o ? void 0 : o.getElement("address")),
										d.current &&
											(d.current.on("ready", function () {
												var e;
												null == (e = d.current) || e.clear();
											}),
											d.current.on("change", function (e) {
												g(e.complete);
											})));
								},
								[o],
							),
							(0, b.useEffect)(
								function () {
									t(f && y && !s && "" !== n);
								},
								[f, y, n, s, t],
							),
							(0, m.jsxs)("div", {
								children: [
									(0, m.jsx)("div", {
										className: "font-header-2 text-emphasis stripe-header",
										children: c("Heading.StripeFormAddPaymentMethodNote"),
									}),
									(0, m.jsx)(nH.PaymentElement, {
										options: {
											wallets: { applePay: "never", googlePay: "never" },
										},
									}),
									(0, m.jsx)("div", {
										className:
											"font-header-2 text-emphasis stripe-header billing-email-header",
										children: c("Heading.BillingEmail"),
									}),
									(0, m.jsxs)("div", {
										children: [
											(0, m.jsx)("div", {
												className: "form-group form-has-feedback ".concat(
													s ? "form-has-error" : "",
												),
												children: (0, m.jsx)("input", {
													className:
														"form-control input-field billing-email-input",
													type: "email",
													name: "email",
													value: n,
													onChange: function (e) {
														return S(e);
													},
												}),
											}),
											(0, m.jsx)("div", {
												className: "form-group form-has-feedback",
												children: (0, m.jsx)("div", {
													className:
														"form-control-label small text email-label",
													children: c("Message.StripeEmailInputSubText"),
												}),
											}),
										],
									}),
									(0, m.jsx)("div", {
										className: "font-header-2 text-emphasis stripe-header",
										children: c("Heading.BillingAddress"),
									}),
									(0, m.jsx)(nH.AddressElement, {
										options: { mode: "billing" },
									}),
									(0, m.jsx)("div", {
										className:
											"form-control-label small text stripe-form-disclosure",
										dangerouslySetInnerHTML: E,
									}),
									i ? (0, m.jsx)(nY, { errorCode: i }) : null,
								],
							})
						);
					},
					nX = function (e) {
						var t = e.showStripeModal,
							n = e.closeStripeModal,
							r = _((0, b.useState)(!1), 2),
							i = r[0],
							o = r[1],
							a = _((0, b.useState)(null), 2),
							s = a[0],
							u = a[1],
							c = _((0, b.useState)(""), 2),
							l = c[0],
							d = c[1],
							p = (0, P.useTranslation)().translate,
							f = (0, nH.useStripe)(),
							h = (0, nH.useElements)(),
							v = (0, b.useRef)(""),
							y = t3().systemFeedbackService,
							g = _((0, b.useState)(!1), 2),
							E = g[0],
							w = g[1],
							C = np().state,
							I = C.purchaseFlowUuid,
							R = C.selectedSubscription,
							x = C.pathName,
							A = t8(),
							N = A.updateModalContent,
							U = A.openModal,
							L = A.closeModal,
							j = _((0, b.useState)(""), 2),
							B = j[0],
							V = j[1],
							F = (0, b.useCallback)(function (e) {
								o(e);
							}, []),
							q = function () {
								return T(function () {
									return O(this, function (e) {
										switch (e.label) {
											case 0:
												var t;
												return (
													e.trys.push([0, 2, , 3]),
													[
														4,
														((t = v.current),
														T(function () {
															var e, n;
															return O(this, function (r) {
																switch (r.label) {
																	case 0:
																		return [
																			4,
																			S.httpService.get(
																				tC.url.verifyPaymentProfileCreation(t),
																			),
																		];
																	case 1:
																		return [
																			2,
																			null == (n = r.sent()) ||
																			null == (e = n.data)
																				? void 0
																				: e.id,
																		];
																}
															});
														})()),
													]
												);
											case 1:
												if (e.sent()) return [2, !0];
												return [3, 3];
											case 2:
												return e.sent(), [3, 3];
											case 3:
												return [2, !1];
										}
									});
								})();
							},
							z = (0, b.useCallback)(
								function (e, t, r) {
									return T(function () {
										return O(this, function (i) {
											switch (i.label) {
												case 0:
													return i.trys.push([0, 2, , 3]), [4, e()];
												case 1:
													if (i.sent() && R)
														return (
															nv(
																function () {
																	y.warning(p(K)), n();
																},
																function (e) {
																	var t,
																		r,
																		i = e.data.errorCode;
																	switch ((w(!1), i)) {
																		case k.USER_HAS_SPEND_LIMIT_SET:
																		case k.RESTRICTED_USER:
																		case k.UNSUPPORTED_LOCALE:
																			N(
																				p(H),
																				null !=
																					(t = p(null != (r = G[i]) ? r : ""))
																					? t
																					: p(K),
																				p("Action.OK"),
																				!0,
																				function () {
																					return L;
																				},
																			),
																				U();
																			break;
																		default:
																			y.warning(p(K));
																	}
																	n();
																},
																function (e) {
																	w(!1),
																		N(
																			p(H),
																			nm(
																				p,
																				e.failureReason,
																				e.expirationTimeInMinutes,
																			),
																			p("Action.OK"),
																			!0,
																			function () {
																				return L;
																			},
																		),
																		n(),
																		U();
																},
																function () {
																	w(!1), n();
																},
																R,
																I,
																x,
																M.STRIPE,
															),
															w(!1),
															n(),
															[2]
														);
													if (0 === r)
														return (
															y.warning(
																p("Error.StripeSavedCardSomethingWentWrong"),
															),
															w(!1),
															n(),
															[2]
														);
													return (
														setTimeout(function () {
															z(e, t, r - 1);
														}, t),
														[3, 3]
													);
												case 2:
													return i.sent(), y.warning(p(K)), n(), [3, 3];
												case 3:
													return [2];
											}
										});
									})();
								},
								[L, n, U, x, I, R, y, p, N],
							),
							W = (0, b.useCallback)(
								function () {
									return T(function () {
										var e, t, r, i, o, a, s, c;
										return O(this, function (d) {
											switch (d.label) {
												case 0:
													if (!f || !h) return n(), [2];
													w(!0),
														u(null),
														R &&
															nu(
																I,
																nn.USER_INPUT,
																ni.VPC_NEW_PAYMENT_MODAL,
																R,
																nr.SAVE_NEW_PAYMENT_METHOD,
															),
														(e = {
															return_url: B,
															payment_method_data: {
																billing_details: { email: l },
																allow_redisplay: "always",
															},
														}),
														(d.label = 1);
												case 1:
													return (
														d.trys.push([1, 3, , 4]),
														[
															4,
															f.confirmSetup({
																elements: h,
																confirmParams: e,
																redirect: "if_required",
															}),
														]
													);
												case 2:
													if (
														(null == (i = d.sent()) ||
														null == (t = i.setupIntent)
															? void 0
															: t.status) === "succeeded"
													)
														(v.current =
															null !=
															(o =
																null == i ||
																null == (s = i.setupIntent) ||
																null == (a = s.payment_method)
																	? void 0
																	: a.toString())
																? o
																: ""),
															v.current && z(q, 3e3, 3);
													else if (
														null == i || null == (r = i.error) ? void 0 : r.code
													) {
														switch (i.error.code) {
															case nG:
															case nW:
																u(
																	null == i || null == (c = i.error)
																		? void 0
																		: c.code,
																);
																break;
															case "card_declined":
																y.warning(p("Error.StripeCardDeclined")), n();
																break;
															default:
																y.warning(
																	p("Error.StripeSaveCardGeneralError"),
																),
																	n();
														}
														w(!1);
													}
													return [3, 4];
												case 3:
													return d.sent(), n(), w(!1), [3, 4];
												case 4:
													return [2];
											}
										});
									})();
								},
								[f, h, R, B, l, n, I, z, y, p],
							);
						return (
							(0, b.useEffect)(
								function () {
									V("".concat(D.EnvironmentUrls.websiteUrl, "/").concat(x));
								},
								[x],
							),
							(0, m.jsxs)(tI.Modal, {
								show: t,
								onHide: n,
								size: "md",
								className: "rbx-stripe-modal",
								children: [
									(0, m.jsx)(tI.Modal.Header, {
										title: p("Heading.AddPaymentMethod"),
										onClose: n,
									}),
									(0, m.jsx)(tI.Modal.Body, {
										children: (0, m.jsx)(nJ, {
											onFormStatusChange: F,
											elements: h,
											inputEmail: l,
											setInputEmail: d,
											stripeErrorCode: s,
										}),
									}),
									(0, m.jsx)(tI.Modal.Footer, {
										children: E
											? (0, m.jsx)("span", {
													className: "spinner spinner-default",
												})
											: (0, m.jsxs)("div", {
													className: "modal-buttons",
													children: [
														(0, m.jsx)("button", {
															type: "button",
															className:
																"modal-button btn-primary-md btn-min-width",
															disabled: !i,
															onClick: W,
															children: p("Action.Save"),
														}),
														(0, m.jsx)("button", {
															type: "button",
															className:
																"modal-button btn-control-md btn-min-width",
															onClick: n,
															children: p("Action.Cancel"),
														}),
													],
												}),
									}),
								],
							})
						);
					},
					nQ = function () {
						var e = _((0, b.useState)(null), 2),
							t = e[0],
							n = e[1],
							r = t3().systemFeedbackService,
							i = (0, P.useTranslation)().translate,
							o = np(),
							a = o.state,
							s = o.dispatch,
							u = a.showStripeModal,
							c = a.stripeClientSecret,
							l = a.purchaseFlowUuid,
							d = a.selectedSubscription;
						return ((0, b.useEffect)(
							function () {
								T(function () {
									var e;
									return O(this, function (t) {
										switch (t.label) {
											case 0:
												return (
													t.trys.push([0, 2, , 3]),
													(e = D.EnvironmentUrls.websiteUrl.includes(
														"sitetest1",
													)
														? "pk_test_51LNM0XG5RADBkfjhYJlpADA2ArzWIh7gTWTodYNbpEzSiT55dul3VJhaBIVHL0CNyO0gECOz1vPnWArAkjwQ8NBO00Cdf2PxED"
														: D.EnvironmentUrls.websiteUrl.includes("sitetest3")
															? "pk_test_51LNOeQHDRNiW7vlLcKH8TGCpJ7zhaidLdSegE22GCuvQbVUX2xDiGJY6WYaldYyo6qgVxmy1SnSVpSdaqyjfqclU00NQwWntIe"
															: "pk_live_51LKpO9C8tJWGhK4HEHtny9Dg7xXiQJ1i349cq6KBDusbl8bRHO7QmCKKhX18LPjSirMNTvj3tesq6mhIQuPioeAd0062ZCgoF3"),
													[4, (0, nK.loadStripe)(e)]
												);
											case 1:
												return n(t.sent()), [3, 3];
											case 2:
												return (
													t.sent(),
													r.warning(i(K)),
													s({ type: t6.CLOSE_STRIPE_MODAL }),
													[3, 3]
												);
											case 3:
												return [2];
										}
									});
								})();
							},
							[s, r, i],
						),
						(0, b.useEffect)(
							function () {
								c &&
									t &&
									d &&
									nu(
										l,
										nn.VIEW_SHOWN,
										ni.VPC_NEW_PAYMENT_MODAL,
										d,
										nr.SUBSCRIBE,
									);
							},
							[t, c, d, l],
						),
						t && c)
							? (0, m.jsx)(
									nH.Elements,
									{
										stripe: t && c ? t : null,
										options:
											t && c
												? {
														clientSecret: c,
														appearance: {
															theme: document.body.classList.contains(
																"dark-theme",
															)
																? "night"
																: "stripe",
															labels: "above",
															rules: {
																".Input": {
																	backgroundColor:
																		document.body.classList.contains(
																			"dark-theme",
																		)
																			? "black"
																			: "white",
																},
															},
														},
													}
												: void 0,
										children: (0, m.jsx)(nX, {
											showStripeModal: u,
											closeStripeModal: function () {
												return s({ type: t6.CLOSE_STRIPE_MODAL });
											},
										}),
									},
									c,
								)
							: (0, m.jsx)(b.Fragment, {});
					},
					n$ = function () {
						var e = (W() || {}).universeId,
							t = void 0 === e ? "" : e,
							n = t3().SystemFeedback,
							r = (0, P.useTranslation)().translate,
							i = np(),
							o = i.state,
							a = i.dispatch,
							s = o.subscriptions,
							u = _((0, b.useState)(!1), 2),
							c = u[0],
							l = u[1],
							d = _((0, b.useState)(!1), 2),
							p = d[0],
							f = d[1],
							h = (0, w.useLocation)(),
							v = _((0, b.useState)(!1), 2),
							y = v[0],
							g = v[1],
							C = function () {};
						return ((0, b.useEffect)(
							function () {
								var e, t, n, r, i, o;
								((null == h || null == (e = h.hash)
									? void 0
									: e.startsWith("#!/store")) ||
									((null == (t = E.deviceMeta.getDeviceMeta())
										? void 0
										: t.isUniversalApp) &&
										(null == (n = E.deviceMeta.getDeviceMeta())
											? void 0
											: n.isDesktop)) ||
									(null == (r = E.deviceMeta.getDeviceMeta())
										? void 0
										: r.isPhone) ||
									((null == (i = E.deviceMeta.getDeviceMeta())
										? void 0
										: i.isTablet) &&
										!(null == (o = E.deviceMeta.getDeviceMeta())
											? void 0
											: o.isUniversalApp))) &&
									(l(!0), a({ type: t6.SEND_STORE_PAGE_LOAD_EVENT }));
							},
							[a, h, null == h ? void 0 : h.hash, l],
						),
						(0, b.useEffect)(
							function () {
								c &&
									T(function () {
										return O(this, function (e) {
											switch (e.label) {
												case 0:
													return [
														4,
														T(function () {
															return O(this, function (e) {
																switch (e.label) {
																	case 0:
																		return [
																			4,
																			S.httpService.get(
																				tC.url.getSubscriptionMetadata,
																			),
																		];
																	case 1:
																		return [2, e.sent().data];
																}
															});
														})(),
													];
												case 1:
													return [2, e.sent().isWebPurchasingEnabled];
											}
										});
									})()
										.then(function (e) {
											g(e),
												e &&
													T(function () {
														var e, n, r, i, o, s, u;
														return O(this, function (c) {
															var l, d;
															switch (c.label) {
																case 0:
																	return (
																		f(!0),
																		(r = "0"),
																		t
																			? (r = t)
																			: (null ==
																				(n = E.deviceMeta.getDeviceMeta())
																					? void 0
																					: n.isUniversalApp) &&
																				((i = h.pathname),
																				(null === D.Endpoints ||
																				void 0 === D.Endpoints
																					? void 0
																					: D.Endpoints.supportLocalizedUrls) &&
																					(i = D.Endpoints.removeUrlLocale(i)),
																				(o = _(i.split("/"), 4)[3]) && (r = o)),
																		[
																			4,
																			((l = {
																				subscriptionProductType:
																					U.DEVELOPER_SUBSCRIPTION_PRODUCT,
																				subscriptionProviderId:
																					null != (e = parseInt(r, 10)) ? e : 0,
																			}),
																			T(function () {
																				return O(this, function (e) {
																					switch (e.label) {
																						case 0:
																							return (
																								e.trys.push([0, 2, , 3]),
																								[
																									4,
																									S.httpService.get(
																										tC.url.getSubscriptions,
																										Y({}, l),
																									),
																								]
																							);
																						case 1:
																							return [2, e.sent().data];
																						case 2:
																							return (
																								e.sent(),
																								[
																									2,
																									{
																										subscriptionProductsInfo:
																											[],
																									},
																								]
																							);
																						case 3:
																							return [2];
																					}
																				});
																			})()),
																		]
																	);
																case 1:
																	if (
																		!(
																			(s = c.sent().subscriptionProductsInfo)
																				.length > 0
																		)
																	)
																		return [3, 3];
																	return [
																		4,
																		((d = {
																			subscriptionProductTargetKeys: s.map(
																				function (e) {
																					return e.subscriptionTargetKey;
																				},
																			),
																		}),
																		T(function () {
																			return O(this, function (e) {
																				switch (e.label) {
																					case 0:
																						return (
																							e.trys.push([0, 2, , 3]),
																							[
																								4,
																								S.httpService.get(
																									tC.url.getSubscriptionStatuses(
																										d.subscriptionProductTargetKeys,
																									),
																								),
																							]
																						);
																					case 1:
																						return [2, e.sent().data];
																					case 2:
																						return (
																							e.sent(),
																							[2, { subscriptionStatuses: {} }]
																						);
																					case 3:
																						return [2];
																				}
																			});
																		})()),
																	];
																case 2:
																	(u = c.sent().subscriptionStatuses),
																		s.forEach(function (e, t) {
																			var n = u[e.subscriptionTargetKey],
																				r = s[t];
																			n &&
																				r &&
																				((r.isForSale = !n.isSubscribed),
																				(s[t] = r));
																		}),
																		(c.label = 3);
																case 3:
																	return (
																		a({
																			type: t6.LOAD_SUBSCRIPTIONS,
																			subscriptions: s,
																		}),
																		f(!1),
																		[2]
																	);
															}
														});
													})().catch(C);
										})
										.catch(C);
							},
							[a, c, h.pathname, t],
						),
						!y || p || 0 === s.length)
							? (0, m.jsx)(b.Fragment, {})
							: (0, m.jsxs)("div", {
									id: "rbx-subscriptions-container-content",
									children: [
										(0, m.jsx)("div", {
											className: "container-header",
											children: (0, m.jsx)("h3", {
												children: r("Heading.Subscriptions"),
											}),
										}),
										(0, m.jsx)(nz, { subscriptions: s }),
										(0, m.jsx)(nQ, {}),
										(0, m.jsx)(n, {}),
									],
								});
					},
					nZ = function () {
						return document.getElementById("rbx-subscriptions-container");
					},
					n0 = {
						common: [
							"CommonUI.Controls",
							"CommonUI.Features",
							"Common.VerifiedParentalConsent",
							"IAPExperience.PurchaseError",
							"Feature.NotApproved",
						],
						feature: "Feature.Subscription",
					},
					n1 = function (e) {
						var t = e.children,
							n = _((0, tI.createSystemFeedback)(), 2),
							r = n[0],
							i = n[1];
						return (0, m.jsx)(t4.Provider, {
							value: { SystemFeedback: r, systemFeedbackService: i },
							children: t,
						});
					},
					n2 = function (e) {
						var t = e.children,
							n = _((0, b.useState)(""), 2),
							r = n[0],
							i = n[1],
							o = _((0, b.useState)(""), 2),
							a = o[0],
							s = o[1],
							u = _((0, b.useState)(!1), 2),
							c = u[0],
							l = u[1],
							d = _((0, b.useState)(!1), 2),
							p = d[0],
							f = d[1],
							h = _((0, b.useState)(""), 2),
							v = h[0],
							y = h[1],
							g = _(
								(0, b.useState)(function () {
									return {};
								}),
								2,
							),
							P = g[0],
							E = g[1],
							S = _((0, b.useState)(""), 2),
							w = S[0],
							C = S[1],
							T = function () {
								return f(!1);
							};
						return (0, m.jsxs)(t5.Provider, {
							value: {
								openModal: function () {
									return f(!0);
								},
								closeModal: T,
								updateModalContent: function (e, t, n, r, o, a) {
									i(e), s(t), l(r), y(n), E(o), a && C(a);
								},
							},
							children: [
								t,
								(0, m.jsxs)(tI.Modal, {
									show: p,
									hide: T,
									size: "md",
									className: "error-modal",
									children: [
										(0, m.jsx)(tI.Modal.Header, {
											title: r,
											showCloseButton: !0,
											onClose: T,
										}),
										(0, m.jsxs)(tI.Modal.Body, {
											children: [
												a,
												c && (0, m.jsx)("div", { className: "icon-warning" }),
											],
										}),
										(0, m.jsxs)(tI.Modal.Footer, {
											children: [
												(0, m.jsx)(tI.Button, {
													size: w
														? tI.Button.sizes.medium
														: tI.Button.sizes.large,
													width: w ? void 0 : tI.Button.widths.full,
													onClick: P,
													children: v,
												}),
												w &&
													(0, m.jsx)(tI.Button, {
														size: tI.Button.sizes.medium,
														className: "btn-control-md",
														onClick: T,
														children: w,
													}),
											],
										}),
									],
								}),
							],
						});
					},
					n4 = function (e) {
						var t = e.children,
							n = _((0, b.useReducer)(nl, nc), 2),
							r = n[0],
							i = n[1];
						return (0, m.jsx)(nd.Provider, {
							value: { state: r, dispatch: i },
							children: t,
						});
					};
				(0, S.ready)(function () {
					!document.getElementById("game-store-v2-container") &&
						nZ() &&
						E.authenticatedUser.isAuthenticated &&
						(0, y.render)(
							(0, m.jsx)(n1, {
								children: (0, m.jsx)(P.TranslationProvider, {
									config: n0,
									children: (0, m.jsx)(n4, {
										children: (0, m.jsx)(n2, {
											children: (0, m.jsx)(w.BrowserRouter, {
												children: (0, m.jsx)(n$, {}),
											}),
										}),
									}),
								}),
							}),
							nZ(),
						);
				});
			})();
	})(),
	window.Roblox &&
		window.Roblox.BundleDetector &&
		window.Roblox.BundleDetector.bundleDetected(
			(document.currentScript &&
				document.currentScript.getAttribute("data-bundlename")) ||
				"GameSubscriptions",
		);
//# sourceMappingURL=https://sourcemaps.rbxcdn.com/gameSubscriptions-d405c303a21a8fed.js.map
