import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("animações nos CSS Modules", () => {
  it("referenciam os keyframes globais com global()", () => {
    const dir = join(import.meta.dirname, 'components');
    for (const file of readdirSync(dir).filter((f) =>
      f.endsWith(".module.css"),
    )) {
      for (const [declaration] of readFileSync(
        join(dir, file),
        "utf8",
      ).matchAll(/animation(-name)?:[^;}]*/g)) {
        expect(`${file} ${declaration}`).toMatch(/global\(|: none/);
      }
    }
  });
});
