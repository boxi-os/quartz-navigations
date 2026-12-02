// The rail's room on the page must survive an Obsidian theme: Quartz puts this stylesheet in
// `@layer quartz-base`, @quartz-themes/core puts Obsidian's app.css (`html, body { padding: 0 }`)
// in a later layer, which beats every plain declaration here. Only `!important` keeps the push.
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const scss = fs.readFileSync(
  path.join(__dirname, "../src/components/styles/navigations.scss"),
  "utf-8",
);

describe("rail push", () => {
  it.each([
    ["left", "padding-left"],
    ["right", "padding-right"],
  ])("pads the body on the %s edge with an important declaration", (edge, property) => {
    const rule = new RegExp(
      `html\\.quartz-nav-rail-push-${edge} body \\{\\s*${property}: var\\(--quartz-nav-rail-offset-${edge}\\) !important;\\s*\\}`,
    );
    expect(scss).toMatch(rule);
  });
});
