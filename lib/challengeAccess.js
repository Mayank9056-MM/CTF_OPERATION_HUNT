export function buildProgressMap(progressList = []) {
  const map = new Map();
  for (const progress of progressList) {
    map.set(progress.challengeId.toString(), progress);
  }
  return map;
}

export function isChallengeUnlocked(challenge, allChallenges, progressMap) {
  const sectionAIds = allChallenges
    .filter((c) => c.section === "A")
    .map((c) => c._id.toString());

  const solvedSectionA = sectionAIds.filter(
    (id) => progressMap.get(id)?.isSolved,
  ).length;
  const sectionAComplete = solvedSectionA === sectionAIds.length;

  const sectionBIds = allChallenges
    .filter((c) => c.section === "B")
    .map((c) => c._id.toString());

  const solvedSectionB = sectionBIds.filter(
    (id) => progressMap.get(id)?.isSolved,
  ).length;
  const sectionBComplete = solvedSectionB === sectionBIds.length;

  if (challenge.section === "B" && !sectionAComplete) {
    return false;
  }

  if (challenge.section === "C" && !sectionBComplete) {
    return false;
  }

  if (challenge.unlockType === "SEQUENTIAL") {
    const previousCandidates = allChallenges
      .filter(
        (c) =>
          c.section === challenge.section &&
          c.sectionOrder < challenge.sectionOrder,
      )
      .sort((a, b) => b.sectionOrder - a.sectionOrder);

    const previous = previousCandidates[0];
    if (previous && !progressMap.get(previous._id.toString())?.isSolved) {
      return false;
    }
  }

  return true;
}

export function computeChallengeAccess(allChallenges, progressList) {
  const progressMap = buildProgressMap(progressList);
  const unlockedIds = new Set();

  for (const challenge of allChallenges) {
    if (isChallengeUnlocked(challenge, allChallenges, progressMap)) {
      unlockedIds.add(challenge._id.toString());
    }
  }

  return { progressMap, unlockedIds };
}
