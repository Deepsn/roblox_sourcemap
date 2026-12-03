// Must match FStringPaymentsBuyRobuxLayer, the layer the app logs exposure for in lua-apps.
export const BUY_ROBUX_ROUTING_LAYER = "Payments.BuyRobux.MobileApp";

// The arm the app appends as `?variant=` when it routes a user here (see Destination.lua in lua-apps).
export const ROUTING_VARIANT_QUERY_PARAM = "variant";
export const NEXTJS_ROUTING_VARIANT = "nextjs";
export const CONTROL_ROUTING_VARIANT = "control";

// The layer's variables, the flags Destination.lua reads to pick the arm. Both pages request both, so
// the assignment counters show users IXP put in a different arm from the one the app routed.
export const NEXTJS_ROUTING_FLAG = "FFlagEnableBuyRobuxNextJS";
export const SDUI_ROUTING_FLAG = "FFlagEnableBuyRobuxSdui";
export const ROUTING_LAYER_PARAMETERS = [
	NEXTJS_ROUTING_FLAG,
	SDUI_ROUTING_FLAG,
] as const;
