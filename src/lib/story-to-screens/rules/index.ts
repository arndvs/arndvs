import { cardinality } from "./cardinality";
import type { RuleModule } from "./context";
import { crud } from "./crud";
import { defaults } from "./defaults";
import { invites } from "./invites";
import { signals } from "./signals";
import { stories } from "./stories";
import { storyCheck } from "./story-check";
import { trace } from "./trace";
import { walk } from "./walk";

/** The rules, in the order the waterfall applies them. */
export const RULE_MODULES: readonly RuleModule[] = [
    storyCheck,
    signals,
    stories,
    defaults,
    crud,
    walk,
    invites,
    cardinality,
    trace,
];

/** Rules that cannot be turned off: without them there is nothing to derive from. */
export const REQUIRED_RULES = new Set<RuleModule["id"]>(["stories"]);

export type { OtherRole, RuleContext, RuleModule, RuleStage } from "./context";
