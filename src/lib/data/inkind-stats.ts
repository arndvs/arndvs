/**
 * The first-reward journey work sample's numbers, in one place.
 *
 * Source of truth: `docs/verification.md` in
 * https://github.com/arndvs/inkind-first-reward-journey, plus `sql/03_checks.sql` and
 * `sql/results/03_checks_2026-11-01.csv` for the SQL counts.
 *
 * Four surfaces show these numbers (the case study, the home page, the projects index, and
 * Work With Me). They drifted apart once already, so every one of them imports from here and
 * `inkind-stats.test.ts` fails if a count is pasted back in.
 */
export const INKIND_STATS = {
    /** `python -m pytest liquid/tests -q` */
    liquidTests: 165,
    /** `python -m pytest braze -q` */
    brazeTests: 11,
    /** `bin/ci` in `rails/` */
    railsTests: 190,
    /** Checks in `sql/03_checks.sql`. */
    sqlChecks: 13,
    /** Rows in `sql/results/03_checks_2026-11-01.csv`, the last recorded Snowflake run. */
    sqlChecksRecorded: 11,
    /** Files in `liquid/blocks/`. */
    contentBlocks: 17,
    canvases: 2,
    walkthroughs: 3,
    /** Buckets 0 to 9 never enter either Canvas. */
    holdoutPercent: 10,
    /** The first ramp step's treatment range. Widens to 10 to 49, then 10 to 99. */
    rampStepOne: [10, 19] as const,
    /** The guardrail values the ramp checks at each step (D-32). */
    guardrails: { unsubscribePercent: 0.5, pushOptOutPercent: 1 },
} as const;

/** "13 checks, 11 recorded passing" — the honest form, since two checks have not run in Snowflake. */
export const SQL_CHECK_SUMMARY = `${INKIND_STATS.sqlChecks} checks, ${INKIND_STATS.sqlChecksRecorded} recorded passing`;
