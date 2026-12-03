import ExperimentationService from "@rbx/experimentation";
import { BUY_ROBUX_ROUTING_LAYER } from "../constants/buyRobuxRoutingExperiment";
import { trackCounter, trackError } from "../observability";
import { getRoutingAssignment } from "../utils/routingAssignment";

/**
 * Backs up the exposure the app logs when it routes to this page. The app can lose that event if
 * it crashes or backgrounds before flushing. Only the control arm is served by this page; IXP still
 * decides enrollment, so users outside the experiment log nothing.
 */
export const logRoutingBackupExposure = async (): Promise<void> => {
	try {
		// The web values API takes no parameter list and returns the layer's variables, routing flags
		// included. A "missing" assignment means they did not come back.
		const values = await ExperimentationService.getAllValuesForLayer(
			BUY_ROBUX_ROUTING_LAYER,
		);
		ExperimentationService.logLayerExposure(BUY_ROBUX_ROUTING_LAYER);
		trackCounter("RoutingBackupExposureAttempted");
		// Anything but "control" is a user IXP assigned to another arm.
		trackCounter("RoutingBackupAssignment", {
			assignment: getRoutingAssignment(values),
		});
	} catch (error) {
		trackError("RoutingBackupExposureFailed", null, error);
	}
};
