import type { RuleModule } from "./context";

/**
 * A link with nowhere to go is a screen the product needs. "Forgot password" is
 * the one every product with accounts has, and the stories never mention it.
 */
export const invites: RuleModule = {
    id: "invites",
    name: "Invites need a destination",
    step: "Step 5 · screen requirements",
    stage: "design",
    explain:
        "A link with nowhere to go is a screen the product needs. “Forgot password” is the one every product with accounts has, and the stories never mention it.",
    standard: true,
    apply: ({ screens, addScreen, addFinding, record }) => {
        const added: string[] = [];
        for (const screen of [...screens.values()]) {
            for (const invite of screen.invites ?? []) {
                if (screens.has(invite.target)) continue;
                const name = invite.target === "password-reset" ? "Password reset" : invite.label;
                if (
                    addScreen(
                        invite.target,
                        name,
                        invite.target === "password-reset" ? "auth" : "view",
                        null,
                        "invites",
                    )
                ) {
                    added.push(invite.target);
                    addFinding({
                        id: `invites:${screen.id}:${invite.target}`,
                        ruleId: "invites",
                        message: `${screen.name} has a “${invite.label}” link with nowhere to go. Added “${name}”.`,
                        sources: [],
                    });
                }
            }
        }
        record("invites", added);
    },
};
