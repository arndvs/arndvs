/**
 * Seed script: creates "I Built a Deck to Keep My AI Agents Moving" as a DRAFT post in Sanity.
 * Run: pnpm exec tsx scripts/seed-agent-session-controller-post.ts
 *
 * The document id starts with "drafts.", so nothing goes live until it's published in the Studio.
 * Re-running replaces the draft, including any edits made in the Studio, so edit there once seeded.
 *
 * Before publishing: the GitHub repo must be public, and this site must be deployed with
 * public/projects/agent-session-controller/answer.gif, which the first embed loads.
 */
import { createReadStream } from "node:fs";
import { join } from "node:path";

import { createSanityClient } from "./lib/sanity";

const client = createSanityClient();
const ASSET_DIR = join(__dirname, "assets", "agent-session-controller");
const REPO = "https://github.com/arndvs/agent-session-controller";
const ANSWER_GIF = "https://arndvs.com/projects/agent-session-controller/answer.gif";

// ── Body ──

function buildBody(img: { left: ImageRef; ship: ImageRef }) {
    return [
        p(
            "Building software with AI agents is a different way of working. I can have several repos moving at once, with an agent building in each. My part shifts from writing every line to keeping the work going: answering questions, approving, reviewing, and deciding what comes next.",
        ),
        p(
            "That puts me in the loop. An agent works until it needs a person, and then it waits. How fast a project moves depends less on how quickly the agent writes, and more on how soon I notice and what I do about it.",
        ),
        p(
            "The same shift shows up at a larger scale. In [Bain's 2026 survey](https://www.bain.com/insights/the-missing-architecture-for-agentic-software-development-technology-report-2026/), 293 senior technology leaders reported their developers finishing about 21% more tasks, while review time rose about 91%.",
        ),
        p(
            "Most of our tools come from before that shift. An editor window is built around one project at a time. With three or four workspaces open across six monitors, I wanted something built for the loop.",
        ),
        p(
            `So I made [Agent Session Controller](${REPO}), a plugin that puts every GitHub Copilot session on a small deck on my desk. One look answers three questions: where are we at, what happened, and what can I do?`,
        ),
        h2("Where the loop needs me"),
        p(
            "An agent can stop at any stage of the work, and each one needs something different from me:",
        ),
        li("**Plan:** choose which ready issue to start."),
        li("**Build:** answer a question, approve a command, or get past an error."),
        li("**Review:** check what changed, fix what failed, and answer the comments."),
        li("**Ship:** merge it."),
        p(
            "In between, a long session fills up, and has to be handed to a fresh one without losing what it knew.",
        ),
        p(
            "The deck doesn't make any single agent faster. It's there to shorten the time between an agent stopping and me getting it going again.",
        ),
        h2("Where are we at?"),
        p(
            "Each session gets a key with its name, its repo, what it's doing and how long it's been that way. The ones that need me come first. The knobs light up too, so I can tell from across the room whether an agent is waiting.",
        ),
        image(
            img.left,
            "The deck with four chats from different repos. Two are working, one is idle, and the key for a side project called Add a dark theme says Your turn, 3d. The screen shows its question, Want me to open the pull request, with Read it all, Mark done, No and Yes above the knobs.",
            "A side project that has been waiting for three days. Drawn by the plugin's own code, with made-up chats.",
        ),
        p(
            "A thin bar on each key shows how full the agent's context is. It turns orange when it's time to wrap up, and red when it's time to start fresh.",
        ),
        p(
            "An agent can finish while the work isn't. So a quiet session's key says what's left in its project: 6 files to commit, checks to fix, or a pull request that's ready to merge. When I choose one, the screen also shows the stage it's in, from plan to ship.",
        ),
        h2("What happened?"),
        p(
            "Moving between agents means picking up each one where it stopped: what I'd asked for, whether it finished, and whether it asked me anything.",
        ),
        p(
            "So the screen starts with a sentence from the agent's own last reply, such as \"The build now takes 40 seconds instead of 95.\" Under it are the facts: how long ago, how many files changed, and what's left to do.",
        ),
        p(
            "The deck also keeps the quiet ones. While a project's window is open, its last session keeps a key for up to 30 days, so a side project stays in the loop too. If the session ended with a question, the key says **Your turn**. If it failed, the key flashes and says why. I can read the whole reply without opening anything.",
        ),
        p(
            "Closing a window doesn't finish the work either. If a project still has a question for me, files to commit or an open pull request of mine, it waits behind one **Parked** key.",
        ),
        p(
            "Forgotten projects get loud. If a closed project needs me, **Parked** flashes and all four knobs pulse. Files that have sat for a day flash too, whether the window is open or not. One press on the alert key takes me there. The flashing stops when I open the project, and comes back a day later if it still isn't finished.",
        ),
        p(
            "When I'm done with a project, I say so once. The deck shows what I'd leave behind, such as 6 files that aren't committed, and two presses take the whole project away. It comes back if something new happens in it.",
        ),
        p(
            "And when I come back from a break, the screen sums up what I missed: who needs me, what failed and what finished. One key then takes me through them, one at a time.",
        ),
        h2("What can I do?"),
        p(
            "Staying in the loop on several projects only works if helping one doesn't pull me out of another. When Copilot asks a question with choices, they appear on the deck, each above a knob. I can answer there and stay in the project I'm in.",
        ),
        embed(
            ANSWER_GIF,
            "Animation: Copilot asks a question, a knob picks the answer, and Send confirms it",
            "Answering a question from the deck.",
        ),
        p(
            "When nobody is asking me anything, one key shows the next step for the project. It reads git and GitHub, and offers the first thing that fits:",
        ),
        li("**Commit** what isn't committed, or **open a pull request** for what is."),
        li("**Fix the checks** that failed, or go through the changes someone asked for."),
        li("**Merge?** when it's ready. That only opens the page, because merging is mine to do."),
        li(
            "**Start the next issue** that nothing is blocking. If the session is getting full, it suggests a handoff first.",
        ),
        image(
            img.ship,
            "The deck with five chats. Two quiet keys say Merge? and Fix checks, and one says 6 files. The screen shows the stages Plan, Build, Review and Ship, with Ship lit, and the sentence: The build now takes 40 seconds instead of 95. The Next key says Merge?, number 31.",
            "Each quiet key says what's left. Next offers the step for the chosen one. Made-up chats again.",
        ),
        p(
            'Sometimes the agent is waiting for me and nothing says so. It opens a pull request, writes "this needs your merge," and stops, and VS Code calls that finished. The deck checks with GitHub that the pull request is open, and the key says **Merge #42**. Once I\'ve merged it, **Continue** tells the agent to go on.',
        ),
        p(
            "While one agent works, the deck points me to the one that has waited longest. That's the loop in practice: get one moving, then go where I'm needed next.",
        ),
        p(
            "Anything that matters takes two presses. The first shows exactly what will be sent, and the second sends it. The agents do the work, and the decisions stay with me.",
        ),
        h2("Where it's going"),
        p(
            `The next step is starting work from the deck: each issue in its own fresh session, and a full session handed to a new one in one step. I also want a warning before VS Code runs out of memory, for reasons I'll get to below. [The plan is public](${REPO}/issues/50).`,
        ),
        h2("What building it taught me"),
        p(
            "An early version tidied away any session that had gone quiet. That hid the very ones it was built for, because an agent that has stopped makes no noise.",
        ),
        p(
            "So the deck now puts the quiet ones in front of me. An agent that's working can be left alone. The one that has stopped is where I can make a difference.",
        ),
        p(
            "The second lesson came from an agent that failed with an out-of-memory error. Trying again didn't help, and neither did a fresh session or reloading its window. VS Code was sending the requests from all my windows through one of them, and that one had run out of memory. The agent that failed wasn't where the problem was. The deck now says **Memory** when that happens, and which window to look for.",
        ),
        p(
            "The third lesson came from watching an agent work through a list of pull requests. Every few steps it needed me to merge one, and each time it looked finished. I also pressed a key called Open PR, expecting the page, and it asked the agent to create one instead. That key now says Create PR.",
        ),
        h2("Try it"),
        p(
            `It's open source and free. You need a VSD N4 Pro, Windows, VS Code with Copilot chats, and [OpenDeck](https://github.com/nekename/OpenDeck) with a special build of its add-on for this deck. The [README](${REPO}#install) has the steps, and a demo mode lets you look around with made-up chats first.`,
        ),
        p(
            `It's an early version, built for my own desk, and I'm [still testing parts of it](${REPO}/issues/20) on the real deck.`,
        ),
        p(
            "Claude wrote most of the code, and I directed and tested it. It builds on [Session Deck](https://github.com/ravipiplani/session-deck) by Ravi Piplani and [opendeck-akp05](https://github.com/ambiso/opendeck-akp05). The idea came from a post by someone who'd put their Claude sessions on an old Stream Deck, and [AgentDeck](https://github.com/puritysb/AgentDeck) gave me more. It's MIT licensed, and it isn't made or endorsed by GitHub, Microsoft, VSD or OpenDeck.",
        ),
    ];
}

// ── Helpers ──

type ImageRef = { _type: "reference"; _ref: string };
type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type MarkDef = { _type: "link"; _key: string; href: string; blank: boolean };

let seq = 0;
const key = (prefix: string) => `${prefix}-${++seq}`;

/** Inline markdown: **bold**, `code` and [text](url). No nesting. */
function rich(text: string): { children: Span[]; markDefs: MarkDef[] } {
    const children: Span[] = [];
    const markDefs: MarkDef[] = [];
    const token = /\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((.+?)\)/g;
    let last = 0;
    for (const m of text.matchAll(token)) {
        // noUncheckedIndexedAccess types destructured array elements as `string | undefined`,
        // so each capture has to be narrowed before use.
        const [matched, strong, code, linkText, href] = m;
        const at = m.index ?? 0;
        if (at > last) children.push(span(text.slice(last, at)));
        if (strong !== undefined) children.push(span(strong, ["strong"]));
        else if (code !== undefined) children.push(span(code, ["code"]));
        else if (linkText !== undefined && href !== undefined) {
            const linkKey = key("link");
            markDefs.push({ _type: "link", _key: linkKey, href, blank: true });
            children.push(span(linkText, [linkKey]));
        } else {
            // The alternation above should make this unreachable; fail loudly if it changes.
            throw new Error(`rich(): unrecognised token ${JSON.stringify(matched)}`);
        }
        last = at + matched.length;
    }
    if (last < text.length) children.push(span(text.slice(last)));
    return { children, markDefs };
}

function span(text: string, marks: string[] = []): Span {
    return { _type: "span", _key: key("span"), text, marks };
}

function textBlock(style: string, text: string, list?: "bullet" | "number") {
    return {
        _type: "block",
        _key: key("block"),
        style,
        ...rich(text),
        ...(list ? { listItem: list, level: 1 } : {}),
    };
}

const p = (text: string) => textBlock("normal", text);
const h2 = (text: string) => textBlock("h2", text);
const li = (text: string) => textBlock("normal", text, "bullet");

function image(asset: ImageRef, alt: string, caption: string) {
    return { _type: "inlineImage", _key: key("image"), asset, alt, caption };
}

function embed(url: string, title: string, caption: string) {
    return { _type: "htmlEmbed", _key: key("embed"), url, title, aspectRatio: "3 / 2", caption };
}

async function uploadImage(file: string): Promise<ImageRef> {
    const asset = await client.assets.upload("image", createReadStream(join(ASSET_DIR, file)), {
        filename: `agent-session-controller-${file}`,
    });
    return { _type: "reference", _ref: asset._id };
}

async function main() {
    console.log("Uploading images...");
    const hero = await uploadImage("hero.png");
    const left = await uploadImage("left.png");
    const ship = await uploadImage("ship.png");

    const post = {
        _type: "post",
        _id: "drafts.post-agent-session-controller",
        title: "I Built a Deck to Keep My AI Agents Moving",
        slug: { _type: "slug", current: "agent-session-controller" },
        author: "Aaron Davis",
        publishedAt: new Date().toISOString(),
        excerpt:
            "With several agents building at once, a project moves as fast as the person in the loop. I built a deck that shows where each one is at, what happened, and what I can do next.",
        tldr: "Agents can build in several repos at once, and each one waits when it needs a person. Agent Session Controller is an open-source plugin that puts every GitHub Copilot session in VS Code on a desk controller, so I can stay in the loop and keep them all progressing.",
        categories: ["Open Source", "GitHub Copilot", "VS Code", "AI", "Developer Experience"],
        mainImage: {
            _type: "image",
            asset: hero,
            alt: "Title card reading Agent Session Controller, beside a deck with five chat keys, a strip of display and four knobs glowing green, amber, blue and purple.",
        },
        seo: {
            _type: "seo",
            metaTitle: "Agent Session Controller: Keep AI Agents Moving",
            metaDescription:
                "Running several AI agents at once? See where each Copilot session is at, what happened and what to do next, from one deck on your desk.",
            focusKeyword: "github copilot stream deck",
        },
        body: buildBody({ left, ship }),
    };

    const result = await client.createOrReplace(post);
    console.log(`✓ Created draft post: ${result._id}`);
    console.log(`  URL (after publish): /blog/${post.slug.current}`);
}

main().catch((err) => {
    console.error("Failed to seed blog post:", err);
    process.exit(1);
});
