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

function buildBody(img: { left: ImageRef; plan: ImageRef }) {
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
        li("**Review:** check what changed, and get the pull request through."),
        li("**Hand over:** move a long session into a fresh one without losing what it knew."),
        p(
            "The deck doesn't make any single agent faster. It's there to shorten the time between an agent stopping and me getting it going again.",
        ),
        h2("Where are we at?"),
        p(
            "Each session gets a key with its name, its repo, what it's doing and how long it's been that way. The ones that need me come first. The knobs light up too, so I can tell from across the room whether an agent is waiting.",
        ),
        image(
            img.left,
            "The deck with four chats from different repos. Two are working, one is idle, and the key for a side project called Add a dark theme says Your turn, 3d. The strip shows its question, Want me to open the pull request, and the keys below show 4 issues, 3 of them ready, and 2 pull requests.",
            "A side project that has been waiting for three days. Drawn by the plugin's own code, with made-up chats.",
        ),
        p(
            "A thin bar on each key shows how full the agent's context is. It turns orange when it's time to wrap up, and red when it's time to start fresh. When I choose a session, I also see its repo's open issues and pull requests, so I know where the whole project is at.",
        ),
        h2("What happened?"),
        p(
            "Moving between agents means picking up each one where it stopped: what I'd asked for, whether it finished, and whether it asked me anything.",
        ),
        p(
            "The deck keeps that for me. While a project's window is open, its last session keeps a key for up to 30 days, so a side project stays in the loop too. If the session ended with a question, the key says **Your turn**, and the question is there to read. If it failed, the key flashes and says why. I can read its last reply without opening anything.",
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
        p("The other ways to keep a session progressing are as close:"),
        li(
            "**Keep it going:** tell it to carry on, try again after an error, or ask for a review or a test run.",
        ),
        li(
            "**Hand it over:** have Copilot write down what was done, what was decided and what's left, so a fresh session can carry on.",
        ),
        li(
            "**Start the next thing:** go through the issues that nothing is blocking, by name, and open one.",
        ),
        p(
            "Anything that matters takes more than one step. An answer gets a check page before it's sent, a prompt shows in full first, and a command can't be approved with a stray press.",
        ),
        h2("Where it's going"),
        p(
            `Today the deck shows me where things stand and leaves the next move to me. I want it to lead. For each project it would work out the next step in the cycle: commit, open a pull request, fix the checks, merge, or start the next issue. The screen would follow the situation, with what happened on one side and the actions that fit under my fingers. The agents do more of the work, and the decisions stay with me. [The plan is public](${REPO}/issues/50).`,
        ),
        image(
            img.plan,
            "Mock-up of the screen in six situations. When a chat needs you, each knob is an action, such as Yes, Try again or Allow once. Otherwise the left half shows the stage, Plan, Build, Review or Ship, and what happened, and the right half offers what to do next.",
            "A mock-up of the plan. None of this is built yet.",
        ),
        h2("What building it taught me"),
        p(
            "An early version tidied away any session that had gone quiet. That hid the very ones it was built for, because an agent that has stopped makes no noise.",
        ),
        p(
            "So the deck now puts the quiet ones in front of me. An agent that's working can be left alone. The one that has stopped is where I can make a difference.",
        ),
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
