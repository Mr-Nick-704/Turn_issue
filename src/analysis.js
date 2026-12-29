export function analyzeIssue(issue) {
  const text = `${issue.title}\n${issue.body}`.toLowerCase();
  const urgent = /crash|data loss|security|broken|regression|cannot|can't/.test(text);
  const hasSteps = /steps|reproduce|1\.|first,?/.test(text);
  const hasExpected = /expected|should/.test(text);
  const hasActual = /actual|instead|but/.test(text);
  const hasEnvironment = /version|os|browser|node|windows|macos|linux/.test(text);
  const labels = [];
  if (urgent) labels.push('needs-attention');
  if (/question|how do i|help/.test(text)) labels.push('question');
  else labels.push('bug');
  if (!hasSteps || !hasEnvironment) labels.push('needs-reproduction');
  const missing = [];
  if (!hasSteps) missing.push('Reproduction steps');
  if (!hasExpected) missing.push('Expected behavior');
  if (!hasActual) missing.push('Actual behavior');
  if (!hasEnvironment) missing.push('Environment and version');
  const priority = /security|data loss/.test(text) ? 'P0' : urgent ? 'P1' : 'P2';
  return { priority, labels, missing, confidence: missing.length <= 1 ? 'High' : 'Medium' };
}

export function markdownBrief(issue, result) {
  const safe = value => String(value).replace(/[<>]/g, ch => ({ '<': '&lt;', '>': '&gt;' }[ch]));
  return `# Triage brief\n\n**Issue:** ${safe(issue.title)}\n**Priority:** ${result.priority}\n**Confidence:** ${result.confidence}\n**Labels:** ${result.labels.join(', ')}\n\n## Missing information\n${result.missing.length ? result.missing.map(item => `- ${item}`).join('\n') : '- Nothing obvious — ready for reproduction'}\n\n## Suggested response\nThanks for the report! We’ve triaged this as **${result.priority}**. Please add the missing details above so we can reproduce it reliably.`;
}
