/**
 * Splits a heading into two lines. In the admin you can force the break
 * with "|" (e.g. "Tailored Fencing|for Every Site"); otherwise it balances.
 */
export function splitTitle(title) {
  if (title.includes("|")) return title.split("|").map((t) => t.trim());
  const words = title.split(" ");
  const mid = Math.floor(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}
