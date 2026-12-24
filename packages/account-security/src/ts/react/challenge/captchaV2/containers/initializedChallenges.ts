// Challenge IDs already initialized on this page. Held in memory, not storage: a
// reload or a second load of the same challenge URL must start a fresh verify.
// A persisted guard turned that second load into a blank page with no telemetry.
const initializedChallengeIds = new Set<string>();

/** Returns `true` the first time `challengeId` is seen on this page, `false` after. */
export const markChallengeInitialized = (challengeId: string): boolean => {
	if (initializedChallengeIds.has(challengeId)) {
		return false;
	}
	initializedChallengeIds.add(challengeId);
	return true;
};

/** Clears the in-memory guard. For tests. */
export const resetInitializedChallenges = (): void => {
	initializedChallengeIds.clear();
};
