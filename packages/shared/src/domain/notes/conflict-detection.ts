export interface ConflictInfo {
  hasConflict: boolean;
  lastUpdated: string;
  currentTimestamp: string;
}

export function detectConflict(lastKnownUpdate: string, currentUpdate: string): ConflictInfo {
  const lastKnownTime = new Date(lastKnownUpdate).getTime();
  const currentTime = new Date(currentUpdate).getTime();

  return {
    hasConflict: currentTime > lastKnownTime,
    lastUpdated: currentUpdate,
    currentTimestamp: new Date().toISOString(),
  };
}
