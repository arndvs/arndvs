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

const BODY = `I have six monitors, and I still lose track of my own work.

I may have three or four VS Code workspaces open, each with AI chats at a different stage. I step away, come back to the main project, and forget the rest.

The one that gets lost is the side project. Nothing is wrong with it. It's just waiting for the next thing from me, and it can sit there for days.

AI agents made it easy to start work in several repos at once. Keeping all of it moving is the hard part.

So I built a plugin that puts every GitHub Copilot chat on a small deck on my desk. One look answers three questions:

- Where are we at? What's moving, what's waiting for me, and for how long.
- What happened? It finished, it asked me something, or it failed and why.
- What can I do? Answer it, try again, hand it to a fresh chat, or start the next issue.

And I can do it from the deck, without dropping the project I'm in.

It doesn't make any single chat faster. It's there to cut the time a project spends waiting for me to come back to it.

Next, I want it to suggest the next step for each project. It would offer, and I'd decide.

It's open source, for the VSD N4 Pro on Windows. Links in the comments.

What's sitting in one of your windows right now, waiting for you?

#GitHubCopilot #AIAgents #DeveloperProductivity`;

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
