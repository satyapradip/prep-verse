import test from "node:test";
import assert from "node:assert/strict";
import { approvedURLs } from "../lib/publicPages.ts";
import { shareText, isLocal, challengePath, guidePath } from "../lib/share.ts";
const origin = "https://example.test";
test("share text strips identifiers and has no score by default", () => {
  const text = shareText(origin + "/private/?id=private&track=TCS#answer");
  assert.equal(text, origin + challengePath);
  assert.equal(
    shareText(origin, 2),
    "I solved 2/3 independently on Prepverse. Try the same three questions!\n" +
      text,
  );
  assert.throws(() => shareText(origin, 4));
  assert.throws(() => shareText("file:///"));
  for (const host of ["localhost", "127.0.0.1", "192.168.0.10", "[::1]"])
    assert.ok(isLocal(host));
});
test("release and allowlist fail closed and generate matching canonical paths", () => {
  const release = "production",
    approved = "guide,unknown";
  for (const settings of [
    {},
    { release, origin },
    { origin, approved },
    { release, approved },
    { release, approved, origin: "https://localhost" },
    { release, approved, origin: origin + "/some-path" },
  ]) {
    assert.equal(approvedURLs(settings).size, 0);
  }
  assert.deepEqual(
    [...approvedURLs({ release, origin, approved })],
    [["guide", origin + guidePath]],
  );
  assert.equal(
    approvedURLs({ release, origin, approved: "guide,challenge" }).size,
    2,
  );
});
