/**
 * Seed script: creates "I Kept Losing Track of My Copilot Chats, So I Put Them on a Deck" as a DRAFT post in Sanity.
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

function buildBody(img: { left: ImageRef; plan: ImageRef }) {
    return [
        p("I have six monitors, and I still lose track of my own work."),
        p(
            "I may have three or four VS Code workspaces open, each with AI chats at a different stage. I walk away from the computer with a few things running. When I come back, I pick up the main project and forget that the others were running at all.",
        ),
        p(
            "The one that gets lost is the nice-to-have: the side project that isn't the main thing that week. Nothing is wrong with it. It's just waiting for the next thing from me, and it can sit like that for days.",
        ),
        p(
            `So I built [Agent Session Controller](${REPO}), a plugin that puts every GitHub Copilot chat on a small deck on my desk. One look answers three questions: where are we at, what happened, and what can I do?`,
        ),
        h2("The waiting moved to me"),
        p(
            "With AI agents, I can have work going in several repos at the same time. Starting another piece of work is easy. Keeping all of it moving is the hard part, because sooner or later every chat needs me: to answer a question, approve a command, look at an error, or say what to do next.",
        ),
        p("If I don't notice, the project stops there. It can happen at any point in the cycle:"),
        li("**Planning:** the next issue is ready, and nobody has started it."),
        li("**Building:** a chat has stopped on a question, a command or an error."),
        li("**Reviewing:** a pull request is open, and I've moved on to something else."),
        li("**Handing over:** a long chat needs a fresh one, and what it knew could get lost."),
        p(
            "The deck doesn't make any single chat faster. It's there to cut the time a project spends waiting for me to come back to it.",
        ),
        h2("Where are we at?"),
        p(
            "Each chat gets a key with its name, its repo, what it's doing and how long it's been that way. The ones that need me come first. The knobs light up too, so I can tell from across the room whether anything is waiting.",
        ),
        image(
            img.left,
            "The deck with four chats from different repos. Two are working, one is idle, and the key for a side project called Add a dark theme says Your turn, 3d. The strip shows its question, Want me to open the pull request, and the keys below show 4 issues, 3 of them ready, and 2 pull requests.",
            "A side project that has been waiting for three days. Drawn by the plugin's own code, with made-up chats.",
        ),
        p(
            "A thin bar on each key shows how full the chat is. It turns orange when it's time to wrap up, and red when it's time to start fresh. When I choose a chat, I also see its repo's open issues and pull requests, so I know where the whole project is at and not only the chat.",
        ),
        h2("What happened?"),
        p(
            "Coming back to a project starts with working out where it was: what I'd asked for, whether it finished, and whether it asked me anything.",
        ),
        p(
            "The deck keeps that for me. While a project's window is open, its last chat keeps a key for up to 30 days. If the chat ended with a question, the key says **Your turn**, and the question is there to read. If it failed, the key flashes and says why. I can read its last reply without opening anything.",
        ),
        h2("What can I do?"),
        p(
            "Seeing that a project is stuck only helps if I can do something about it from where I am. When Copilot asks a question with choices, they appear on the deck, each above a knob. I can answer there and stay in the project I'm in.",
        ),
        embed(
            ANSWER_GIF,
            "Animation: Copilot asks a question, a knob picks the answer, and Send confirms it",
            "Answering a question from the deck.",
        ),
        p("Other actions are as close:"),
        li(
            "**Keep it going:** tell a chat to carry on, try again after an error, or ask for a review or a test run.",
        ),
        li(
            "**Hand it over:** have Copilot write down what was done, what was decided and what's left, so a fresh chat can carry on.",
        ),
        li(
            "**Start the next thing:** go through the issues that nothing is blocking, by name, and open one.",
        ),
        p(
            "Anything that matters takes more than one step. An answer gets a check page before it's sent, a prompt shows in full first, and a command can't be approved with a stray press.",
        ),
        h2("Where it's going"),
        p(
            `Today the deck shows me where things stand and leaves the next move to me. Next, I want it to suggest one. For each project it would work out the next step: commit, open a pull request, fix the checks, merge, or start the next issue. The screen would follow the situation, with what happened on one side and the actions that fit under my fingers. It would offer, and I'd decide. [The plan is public](${REPO}/issues/50).`,
        ),
        image(
            img.plan,
            "Mock-up of the screen in six situations. When a chat needs you, each knob is an action, such as Yes, Try again or Allow once. Otherwise the left half shows the stage, Plan, Build, Review or Ship, and what happened, and the right half offers what to do next.",
            "A mock-up of the plan. None of this is built yet.",
        ),
        h2("What I got wrong first"),
        p(
            "An early version tidied away any chat that had gone quiet. The deck looked neat, and the forgotten side projects I'd built it for were gone from it. It also gave a quarter of its screen to my PC's volume, which says nothing about a project.",
        ),
        p("The most useful thing it can show me is whatever I'm about to forget."),
        h2("Try it"),
        p(
            `It's open source and free. You need a VSD N4 Pro, Windows, VS Code with Copilot chats, and [OpenDeck](https://github.com/nekename/OpenDeck). The [README](${REPO}#install) has the steps, and a demo mode lets you look around with made-up chats first.`,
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
    const plan = await uploadImage("plan.png");

    const post = {
        _type: "post",
        _id: "drafts.post-agent-session-controller",
        title: "I Kept Losing Track of My Copilot Chats, So I Put Them on a Deck",
        slug: { _type: "slug", current: "agent-session-controller" },
        author: "Aaron Davis",
        publishedAt: new Date().toISOString(),
        excerpt:
            "AI agents made it easy to work on several repos at once. Keeping them all moving is the hard part. So I built a deck that answers three questions at a glance: where are we at, what happened, and what can I do?",
        tldr: "Running several AI chats across several repos only helps if none of them sits waiting. Agent Session Controller is an open-source plugin that puts every Copilot chat in VS Code on a VSD N4 Pro deck. One look shows where each project is at, what happened, and what I can do about it.",
        categories: ["Open Source", "GitHub Copilot", "VS Code", "AI", "Developer Experience"],
        mainImage: {
            _type: "image",
            asset: hero,
            alt: "Title card reading Agent Session Controller, beside a deck with five chat keys, a strip of display and four knobs glowing green, amber, blue and purple.",
        },
        seo: {
            _type: "seo",
            metaTitle: "Agent Session Controller: Copilot Chats on a Deck",
            metaDescription:
                "Working in several repos at once only helps if none of them sits waiting. See where each Copilot chat is at, what happened and what to do next.",
            focusKeyword: "github copilot stream deck",
        },
        body: buildBody({ left, plan }),
    };

    const result = await client.createOrReplace(post);
    console.log(`✓ Created draft post: ${result._id}`);
    console.log(`  URL (after publish): /blog/${post.slug.current}`);
}

main().catch((err) => {
    console.error("Failed to seed blog post:", err);
    process.exit(1);
});
