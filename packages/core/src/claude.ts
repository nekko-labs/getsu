// The part of a Claude Messages API response the web provider reads. A plain
// shape rather than the SDK type, so core stays SDK-free and testable.
export interface ClaudeResponse {
  stop_reason: string | null;
  content: ReadonlyArray<{ type: string; text?: string }>;
}

/**
 * The response's text, or a throw when Claude stopped early (`max_tokens`,
 * `refusal`, …). Callers catch and fall back to offline, so cut-off text is
 * never shown as if it were finished.
 */
export function claudeText(res: ClaudeResponse): string {
  if (res.stop_reason !== 'end_turn') {
    throw new Error(`Claude stopped before finishing (${res.stop_reason ?? 'unknown'}).`);
  }

  return res.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text ?? '')
    .join('\n')
    .trim();
}
