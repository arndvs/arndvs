import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { INKIND_STATS, SQL_CHECK_SUMMARY } from "./inkind-stats";

const SRC = join(process.cwd(), "src");

/** Every file that shows one of these numbers. A count pasted into any of them is the bug this guards. */
const SURFACES = [
    "app/projects/inkind-first-reward-journey/data.ts",
    "app/home-content.tsx",
    "app/projects/projects-content.tsx",
    "app/work-with-me/work-with-me-content.tsx",
];

describe("INKIND_STATS", () => {
    it("holds positive whole numbers", () => {
        for (const [key, value] of Object.entries(INKIND_STATS)) {
            if (typeof value !== "number") continue;
            expect(Number.isInteger(value), key).toBe(true);
            expect(value, key).toBeGreaterThan(0);
        }
    });

    it("never claims more recorded SQL checks than the file has", () => {
        expect(INKIND_STATS.sqlChecksRecorded).toBeLessThanOrEqual(INKIND_STATS.sqlChecks);
    });

    it("keeps the ramp step inside the treatment buckets and outside the holdout", () => {
        const [low, high] = INKIND_STATS.rampStepOne;
        expect(low).toBeGreaterThan(INKIND_STATS.holdoutPercent - 1);
        expect(high).toBeLessThan(100);
        expect(low).toBeLessThanOrEqual(high);
    });

    it("summarises the SQL checks without claiming they all passed", () => {
        expect(SQL_CHECK_SUMMARY).toBe("13 checks, 11 recorded passing");
    });
});

describe("the surfaces that show the numbers", () => {
    it.each(SURFACES)("%s imports the stats instead of hard-coding a count", (file) => {
        const source = readFileSync(join(SRC, file), "utf8");
        expect(source).toContain("INKIND_STATS");
        // The old counts, and the "11/11" form that overstated the SQL run.
        expect(source).not.toMatch(/\b184\b|\b146\b|\b165\b|11\/11/);
    });
});
