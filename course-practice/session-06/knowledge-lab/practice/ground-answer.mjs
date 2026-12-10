import { abstain, answerFrom, isApprovedSource } from '../src/approved-sources.mjs';

// Learner task: select only an approved candidate for the requested rule.
export function groundAnswer(requestedRuleId, candidates) {
  if (!Array.isArray(candidates) || candidates.length > 16) return abstain();

  const source = candidates.find((candidate) =>
    isApprovedSource(candidate, requestedRuleId)
  );

  return source ? answerFrom(source) : abstain();
}
