// Expand color-token fallbacks so legacy source tests still assert the exact light design.
export function lightSource(html) {
  return html.replace(/var\(--aj-[\w-]+, (#[0-9a-f]+|var\(--[\w-]+\))\)/gi, '$1');
}
