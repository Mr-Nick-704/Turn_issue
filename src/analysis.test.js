import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeIssue, markdownBrief } from './analysis.js';

test('raises security reports to P0', () => {
  const result = analyzeIssue({ title: 'Security data loss', body: 'Steps: 1. run it. Expected should encrypt. Actual loses data. Linux version 1.2.' });
  assert.equal(result.priority, 'P0');
  assert.ok(result.labels.includes('needs-attention'));
  assert.equal(result.missing.length, 0);
});

test('finds missing reproduction details', () => {
  const result = analyzeIssue({ title: 'App crashes', body: 'It crashes instead of working.' });
  assert.equal(result.priority, 'P1');
  assert.deepEqual(result.missing, ['Reproduction steps', 'Expected behavior', 'Environment and version']);
});

test('creates a safe markdown brief', () => {
  const brief = markdownBrief({ title: '<script>alert(1)</script>', body: '' }, { priority: 'P2', confidence: 'Medium', labels: ['bug'], missing: ['Steps'] });
  assert.match(brief, /&lt;script&gt;/);
  assert.doesNotMatch(brief, /<script>/);
});
