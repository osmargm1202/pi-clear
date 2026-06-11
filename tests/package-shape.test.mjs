import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("package exposes Pi extension", () => {
  assert.equal(pkg.name, "pi-clear");
  assert.deepEqual(pkg.pi.extensions, ["./extensions/clear.ts"]);
});
