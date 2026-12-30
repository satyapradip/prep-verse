// The pack builder and installer follow the same static export dependencies.
export function dependencies(url: string, text: string) {
  const paths = new Set<string>();
  if (url.endsWith("/")) {
    for (const [, asset] of text
      // This offline client requires module-capable browsers. Leave the
      // online legacy fallback in the HTML but skip scripts they never load.
      .replace(/<script\b(?=[^>]*\snomodule\b)[^>]*>/gi, "")
      .matchAll(/(?:href|src)="(\/_next\/static\/[^"]+|\/icon\.svg[^"]*)"/g))
      paths.add(asset);
  }
  if (url.endsWith(".css")) {
    for (const [, font] of text.matchAll(
      /url\(["']?(\.\.\/media\/[^"')]+\.woff2)/g,
    ))
      paths.add(new URL(font, "https://local.invalid" + url).pathname);
  }
  return paths;
}
