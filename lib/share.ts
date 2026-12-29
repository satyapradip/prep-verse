export const challengePath = "/challenge/placement-01/";
export const guidePath = "/sql/count-after-left-join/";
export function shareText(origin: string, score?: number) {
  const url = new URL(challengePath, origin);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw Error("Invalid origin");
  if (score === undefined) return url.href;
  if (!Number.isInteger(score) || score < 0 || score > 3)
    throw Error("Invalid score");
  return (
    "I solved " +
    score +
    "/3 independently on Prepverse. Try the same three questions!\n" +
    url.href
  );
}
export function isLocal(host: string) {
  return (
    !host.includes(".") ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host) ||
    /\.(localhost|local|test|invalid)$/.test(host)
  );
}
