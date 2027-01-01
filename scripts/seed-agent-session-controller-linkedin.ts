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

So I built a plugin that puts every GitHub Copilot chat on a small deck on my desk. At a glance, I can see:

- what's moving, and what's waiting for me
- where I left off, even in a project I haven't touched for days
- which issues are ready to start next

I can answer a question from the deck and stay in the project I'm in. When a chat gets too long, a saved prompt has Copilot write a handover, so a fresh one can carry on.

It doesn't make any single chat faster. It's there to cut the time a project spends waiting for me to come back to it.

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
