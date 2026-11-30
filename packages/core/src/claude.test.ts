import { describe, it, expect } from 'vitest';
import { claudeText } from './claude.js';

const content = [
  { type: 'thinking' },
  { type: 'text', text: '  First part.' },
  { type: 'text', text: 'Second part.  ' },
];

describe('claudeText', () => {
  it('returns the joined, trimmed text on end_turn', () => {
    expect(claudeText({ stop_reason: 'end_turn', content })).toBe('First part.\nSecond part.');
  });

  it.each(['max_tokens', 'refusal', 'pause_turn'])('throws on %s, naming the reason', (reason) => {
    expect(() => claudeText({ stop_reason: reason, content })).toThrow(
      `Claude stopped before finishing (${reason}).`,
    );
  });

  it('throws when there is no stop reason', () => {
    expect(() => claudeText({ stop_reason: null, content })).toThrow('(unknown)');
  });
});
