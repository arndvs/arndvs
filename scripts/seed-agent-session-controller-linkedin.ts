/**
 * Seed script — saves the Agent Session Controller LinkedIn post as a socialDraft in Sanity.
 *
 * Idempotent: skips if a socialDraft with this sourceDigestId exists.
 * Run: pnpm exec tsx scripts/seed-agent-session-controller-linkedin.ts
 */
import { createClient } from "@sanity/client";
import { config } from "dotenv";

config({ path: ".env.local" });

const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    apiVersion: "2025-03-19",
    token: process.env.SANITY_API_TOKEN!,
    useCdn: false,
});

const SOURCE_ID = "agent-session-controller";

const BODY = `Building software with AI agents is a different way of working.

I can have several repos moving at once, with an agent building in each. My part shifts from writing every line to keeping the work going: answering questions, approving, reviewing, and deciding what comes next.

An agent works until it needs a person, and then it waits. So how fast a project moves depends less on how quickly the agent writes, and more on how soon I notice and what I do about it.

An editor window is built around one project at a time. I wanted something built for the loop.

So I put every GitHub Copilot session on a small deck on my desk. One look answers three questions:

- Where are we at? What's moving, what's waiting for me, and for how long.
- What happened? It finished, it asked me something, or it failed and why.
- What can I do? Answer it, try again, hand it to a fresh session, or open the next issue.

I can do that from the deck, and stay in the project I'm in.

Next, I want it to lead: work out the next step for each project, from issue to merge, and offer it. The agents do more of the work, and the decisions stay with me.

It's open source, for the VSD N4 Pro on Windows. Links in the comments.

How do you keep your agents progressing when you're running more than one?

#AgenticEngineering #GitHubCopilot #DeveloperProductivity`;

async function seed() {
    console.log("Seeding LinkedIn draft...\n");

    const existing = await client.fetch<string[]>(
        `*[_type == "socialDraft" && sourceDigestId == $id][0]._id`,
        { id: SOURCE_ID },
    );

    if (existing) {
        console.log(`  ⏭ ${SOURCE_ID} (exists)`);
        return;
    }

    await client.create({
        _type: "socialDraft",
        platform: "linkedin",
        contentType: "post",
        body: BODY,
        editedBody: BODY,
        status: "draft",
        sourceType: "comment",
        sourceDigestId: SOURCE_ID,
    });

    console.log(`  ✅ ${SOURCE_ID}`);
    console.log("\nDone.");
}

seed().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
});
