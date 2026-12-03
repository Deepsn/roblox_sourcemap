import {
	NEXTJS_ROUTING_FLAG,
	SDUI_ROUTING_FLAG,
} from "../constants/buyRobuxRoutingExperiment";

type RoutingAssignment =
	| "sdui"
	| "nextjs"
	| "control"
	| "missing"
	| "unparseable";

type FlagValue = boolean | "missing" | "unparseable";

// Flag-linked layers send flag values as strings, such as "true".
const parseFlag = (value: unknown): FlagValue => {
	if (value === undefined || value === null) {
		return "missing";
	}
	if (typeof value === "boolean") {
		return value;
	}
	if (typeof value === "string") {
		const normalized = value.trim().toLowerCase();
		if (normalized === "true" || normalized === "false") {
			return normalized === "true";
		}
	}
	return "unparseable";
};

/**
 * The arm IXP assigns, read from the layer's flags in the order Destination.lua checks them: SDUI,
 * then Next.js, else control.
 */
export const getRoutingAssignment = (
	values: Readonly<Record<string, unknown>>,
): RoutingAssignment => {
	const sdui = parseFlag(values[SDUI_ROUTING_FLAG]);
	const nextjs = parseFlag(values[NEXTJS_ROUTING_FLAG]);
	if (sdui === "unparseable" || nextjs === "unparseable") {
		return "unparseable";
	}
	if (sdui === "missing" || nextjs === "missing") {
		return "missing";
	}
	if (sdui) {
		return "sdui";
	}
	return nextjs ? "nextjs" : "control";
};
