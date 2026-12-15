import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { check } from "../../src/core.js";

describe("click hit testing inside shadow DOM", () => {
  it.each([null, "inner", "document"] as const)("checks nested shadow targets (overlay: %s)", async (overlay) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sp-shadow-"));
    try {
      const html = path.join(dir, "fixture.html");
      fs.writeFileSync(html, `<!doctype html><div id="outer"></div>
<script>
  const outer = document.querySelector("#outer").attachShadow({ mode: "open" });
  outer.innerHTML = '<div id="inner"></div>';
  const inner = outer.querySelector("#inner").attachShadow({ mode: "open" });
  inner.innerHTML = '<button id="target" style="position:absolute;left:24px;top:24px;width:120px;height:40px">Target</button>';
  inner.querySelector("#target").addEventListener("click", () => {
    const clicked = document.createElement("button");
    clicked.id = "clicked";
    clicked.textContent = "Clicked";
    clicked.style.marginTop = "100px";
    document.body.append(clicked);
  });
  const overlay = ${JSON.stringify(overlay)};
  if (overlay) {
    const blocker = document.createElement("div");
    blocker.id = "overlay";
    blocker.style.cssText = "position:fixed;inset:0;z-index:10;background:white";
    (overlay === "inner" ? inner : document.body).append(blocker);
  }
</script>`);
      const file = path.join(dir, "scenario.json");
      fs.writeFileSync(file, JSON.stringify({
        url: html,
        steps: [{ click: "css=#target" }, { click: "css=#clicked" }],
      }));
      const result = await check(file);
      if (overlay) {
        expect(result.ok).toBe(false);
        expect(result.steps[0].error).toContain("covered by <div#overlay>");
        expect(result.steps[1].error).toBe("not reached");
      } else {
        expect(result.steps.map(step => step.error ?? step.ok)).toEqual([true, true]);
        expect(result.ok).toBe(true);
      }
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }, 30_000);
});
