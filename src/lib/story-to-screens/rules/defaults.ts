import type { Invite } from "../engine";
import type { RuleModule } from "./context";

/** Every product has a landing page. Products with accounts also need sign-up and log-in. */
export const defaults: RuleModule = {
    id: "defaults",
    name: "Default screens",
    step: "Step 3 · default screens",
    stage: "design",
    explain:
        "Every product has a landing page. Products with accounts also need sign-up and log-in.",
    standard: true,
    apply: ({ roles, screens, addScreen, addFinding, record }) => {
        const added: string[] = [];
        const landingInvites: Invite[] = [
            { label: "Sign up", target: "signup" },
            { label: "Log in", target: "login" },
        ];
        const loginInvites: Invite[] = [{ label: "Forgot password", target: "password-reset" }];
        // Sign up leads to each role's profile, so the list comes from the roles the
        // stories named rather than a fixed target.
        const signupInvites: Invite[] = [...roles].map((role) => ({
            label: `Sign up as ${role}`,
            target: `profile-${role}`,
        }));

        if (addScreen("landing", "Landing page", "landing", null, "defaults", [], landingInvites))
            added.push("landing");
        if (addScreen("signup", "Sign up", "auth", null, "defaults", [], signupInvites))
            added.push("signup");
        if (addScreen("login", "Log in", "auth", null, "defaults", [], loginInvites))
            added.push("login");
        if (added.length) {
            addFinding({
                id: "defaults",
                ruleId: "defaults",
                message: `Added ${added.length} screens every product needs: ${added.map((id) => screens.get(id)?.name).join(", ")}.`,
                sources: [],
            });
        }
        record("defaults", added);
    },
};
