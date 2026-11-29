// Every fact on the page and in /index.md comes from here. The source of truth
// for each one is the Soran't README and docs/setup.md; check them there
// before changing a figure.

export const SITE_URL = "https://sorant.dev";
export const REPO = "pwillia7/sorant";
export const REPO_URL = `https://github.com/${REPO}`;
export const DISCORD_URL = "https://discord.gg/t9bZ2HjSH";
export const TRAILER_URL = "https://www.youtube.com/watch?v=MYE2afstz_A";

export const links = {
  repo: REPO_URL,
  quickStart: `${REPO_URL}#quick-start`,
  setupGuide: `${REPO_URL}/blob/main/docs/setup.md`,
  vram: `${REPO_URL}/blob/main/docs/setup.md#how-much-vram`,
  modelFiles: `${REPO_URL}/blob/main/docs/setup.md#model-files`,
  agentRunbook: `${REPO_URL}/blob/main/docs/agent-setup.md`,
  workflowsDoc: `${REPO_URL}/blob/main/docs/workflows.md`,
  rewriteDoc: `${REPO_URL}/blob/main/docs/prompt-rewrite.md`,
  troubleshooting: `${REPO_URL}/blob/main/docs/setup.md#troubleshooting`,
  license: `${REPO_URL}/blob/main/LICENSE`,
  licenceSection: `${REPO_URL}#license`,
  releases: `${REPO_URL}/releases`,
  issues: `${REPO_URL}/issues`,
  discord: DISCORD_URL,
  trailer: TRAILER_URL,
  h3Licence: "https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE",
  h3ImageLicence:
    "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image/blob/main/LICENSE",
  music3Licence:
    "https://huggingface.co/MiniMaxAI/MiniMax-Music3/blob/main/LICENSE",
} as const;

export const NAME = "Soran’t";

export const meta = {
  title: "Soran’t: free, open-source AI video on your own ComfyUI and GPU",
  shortTitle: "Soran’t",
  description:
    "A free, open-source front end for making AI video and music on your own ComfyUI. MiniMax H3 character swap, text to video, music videos, Music 3 and upscaling, rendered on your NVIDIA GPU. Not a hosted service.",
};

export const hero = {
  headline: "Your GPU. Your videos.",
  lead: "Soran’t is a free, open-source front end for making AI video and music on your own ComfyUI. MiniMax H3 renders on your NVIDIA card. The app runs on your laptop or deploys to a free Vercel account.",
  facts: [
    "MIT licensed",
    "No account, no per-second billing",
    "Not a hosted service",
  ],
  qualifier:
    "Needs an NVIDIA GPU with 16 GB or more (24 GB tested), 64 GB of RAM, and up to 104.7 GB of disk.",
};

export type Demo = {
  id: string;
  title: string;
  workflow: string;
  summary: string;
  detail: string;
  src: string;
  poster: string;
  posterJpg: string;
  captions: string;
  width: number;
  height: number;
  seconds: number;
  prompt?: string;
};

export const heroDemo: Demo = {
  id: "paddington-terminal",
  title: "Paddington, swapped into The Terminal",
  workflow: "Character swap",
  summary:
    "Paddington Bear in place of one actor in an 18-second scene from The Terminal. The room, the camera move, the other actors and the sound are the original footage.",
  detail:
    "1 MP, four 5-second segments joined into one shot. About 13 minutes per segment on an RTX 3090.",
  src: "/media/paddington-terminal-v1.mp4",
  poster: "/media/paddington-terminal-v1.webp",
  posterJpg: "/media/paddington-terminal-v1.jpg",
  captions: "/media/paddington-terminal-v1.vtt",
  width: 1280,
  height: 700,
  seconds: 18,
};

export const demos: Demo[] = [
  {
    id: "les-grossman-swap",
    title: "Les Grossman, recast",
    workflow: "Character swap",
    summary:
      "A 25-second excerpt from a 2.5-minute swap of a scene from Tropic Thunder. The clip was split at its camera cuts, Les Grossman was replaced in every shot he appears in, and the shots were joined and upscaled to 4K.",
    detail: "147 seconds in all, swapped shot by shot.",
    src: "/media/les-grossman-swap-v1.mp4",
    poster: "/media/les-grossman-swap-v1.webp",
    posterJpg: "/media/les-grossman-swap-v1.jpg",
    captions: "/media/les-grossman-swap-v1.vtt",
    width: 1280,
    height: 534,
    seconds: 25,
  },
  {
    id: "music-video-lincoln",
    title: "House Divided",
    workflow: "Music video",
    summary:
      "One song and one idea: a grunge band whose singer is dressed as Abraham Lincoln. The song was cut into eight scenes on its beats, each rendered with the song under it, then joined.",
    detail: "46 seconds, eight scenes.",
    src: "/media/music-video-lincoln-v1.mp4",
    poster: "/media/music-video-lincoln-v1.webp",
    posterJpg: "/media/music-video-lincoln-v1.jpg",
    captions: "/media/music-video-lincoln-v1.vtt",
    width: 1184,
    height: 672,
    seconds: 46,
  },
  {
    id: "text-to-video-lanterns",
    title: "Lanterns",
    workflow: "Text to Video",
    summary:
      "A clip from one sentence. The prompt rewrite turned it into the detailed format MiniMax H3 was trained on; the soundtrack is generated with the picture.",
    detail: "6.6 seconds, Turbo on.",
    prompt:
      "Hundreds of glowing paper lanterns rise over a still mountain lake at blue hour; a girl in a red coat on a wooden pier releases the last one, and its warm light reflects across the water as the camera slowly pushes in.",
    src: "/media/text-to-video-lanterns-v1.mp4",
    poster: "/media/text-to-video-lanterns-v1.webp",
    posterJpg: "/media/text-to-video-lanterns-v1.jpg",
    captions: "/media/text-to-video-lanterns-v1.vtt",
    width: 1184,
    height: 672,
    seconds: 7,
  },
];

export type WorkflowIcon =
  | "type"
  | "image"
  | "image-play"
  | "user"
  | "replace"
  | "shuffle"
  | "drama"
  | "fast-forward"
  | "scaling"
  | "disc"
  | "clapperboard"
  | "music"
  | "wand";

export type Workflow = { name: string; icon: WorkflowIcon; does: string };

export const workflowGroups: { title: string; items: Workflow[] }[] = [
  {
    title: "Make something new",
    items: [
      { name: "Text to Video", icon: "type", does: "A clip with a soundtrack from a prompt." },
      { name: "Image to Video", icon: "image-play", does: "Your picture becomes the first frame." },
      {
        name: "Reference to Video",
        icon: "user",
        does: "Puts the people or things in your pictures into a new scene. Takes a song, a voice or a clip as a reference too.",
      },
      { name: "Text to Image", icon: "image", does: "A still from a prompt on MiniMax H3 Image, up to 16 MP." },
      {
        name: "Picture character swap",
        icon: "replace",
        does: "One person in a picture becomes the character in another.",
      },
    ],
  },
  {
    title: "Work on a clip you have",
    items: [
      {
        name: "Character swap",
        icon: "drama",
        does: "Replaces one person in your clip with the person in your picture. SAM finds and tracks them; clips with camera cuts are split and handled shot by shot, up to 8 minutes.",
      },
      { name: "Remix", icon: "shuffle", does: "Rebuilds a clip you made as a new take." },
      { name: "Extend", icon: "fast-forward", does: "Carries a clip on from where it stopped." },
      {
        name: "Upscale",
        icon: "scaling",
        does: "A sharper copy up to 4K: NVIDIA RTX Video Super Resolution in seconds, or SeedVR2 if you have the time.",
      },
    ],
  },
  {
    title: "Long videos, scene by scene",
    items: [
      {
        name: "Music video",
        icon: "disc",
        does: "A whole song and one idea, cut into scenes on its beats, each rendered with the song under it, then joined.",
      },
      {
        name: "Multi-scene video",
        icon: "clapperboard",
        does: "One idea told in several scenes with no song: dialogue per scene, and voice recordings that keep people sounding the same.",
      },
    ],
  },
  {
    title: "Sound and pictures",
    items: [
      { name: "Music", icon: "music", does: "A song from a description, on MiniMax Music 3." },
      {
        name: "Edit and Create one",
        icon: "wand",
        does: "On every picture you attach: change it with a sentence, or make one from a description.",
      },
    ],
  },
];

export const extras = [
  {
    title: "Your prompt is rewritten for the model",
    body: "A language model turns one line into the detailed format MiniMax H3 was trained on. It runs free on your ComfyUI machine (Qwen 3.8 27B on 24 GB, or a faster Gemma 4 12B on 16 GB), on a hosted model through your own Vercel AI Gateway key, or not at all.",
  },
  {
    title: "Fast by default",
    body: "Turbo and SageAttention start on, which brings a run down to a few minutes on a 24 GB card.",
  },
  {
    title: "Runs keep going without you",
    body: "Queue several and close the tab. They finish on your machine, and the history picks them up when the app can reach ComfyUI again.",
  },
];

export const architecture = {
  title: "Where everything runs",
  steps: [
    { name: "Your browser", note: "The app’s interface." },
    { name: "Soran’t", note: "On your laptop, or your own free Vercel deployment. No weights, no database." },
    { name: "Your ComfyUI", note: "Locked with a password, reached over HTTPS." },
    { name: "Your GPU", note: "Every frame and every note is rendered here." },
  ],
  body: "Soran’t is only the front end. It passes each run to your ComfyUI and shows you the result. There is no Soran’t server to send anything to: the copy of the app you run is yours. Pictures and clips you attach go to your ComfyUI; large ones pass through your own private Vercel Blob store on the way and are deleted once copied.",
};

export type Requirement = { label: string; value: string; note: string };

export const requirements: Requirement[] = [
  {
    label: "GPU",
    value: "NVIDIA, 16 GB or more",
    note: "24 GB runs everything at full size, up to 1 MP frames and 20-second clips (tested on an RTX 3090). 16 GB should run every workflow at the default 0.5 MP frame size, more slowly. 12 GB has worked at small sizes in reports from others. Under 12 GB is not recommended.",
  },
  {
    label: "System RAM",
    value: "64 GB",
    note: "Model weights that do not fit on the card wait in RAM, so the less VRAM you have, the more this matters. 32 GB pushes weights out to disk, which is far slower.",
  },
  {
    label: "Disk",
    value: "43 to 104.7 GB",
    note: "43 GB for Text to Video, Image to Video and Extend. 104.7 GB for every workflow. 300.1 GB with every optional extra. Download only what you will use.",
  },
  {
    label: "ComfyUI",
    value: "0.45 or newer",
    note: "Tested on 0.46, plus seven custom node packs. The setup installs them and checks what is missing.",
  },
  {
    label: "Operating system",
    value: "Windows or Linux",
    note: "Built and tested on Windows, which needs one registry fix. Others run it on Linux. macOS and AMD cards are untested and unlikely to manage the models.",
  },
  {
    label: "For the app",
    value: "Node 20.9+ and pnpm",
    note: "A free Vercel account to deploy it, or run it locally. To reach ComfyUI from Vercel: a free DuckDNS name and a port you can forward.",
  },
];

export const timings = [
  { what: "Text to Video, 24 GB card, Turbo on", time: "A few minutes" },
  { what: "Character swap at 1 MP, RTX 3090", time: "About 13 min per 5-second segment" },
  { what: "5-second 864×480 clip, 12 GB RTX 3060, Turbo on", time: "About 4.5 min" },
  { what: "Upscale with RTX Video Super Resolution", time: "Seconds" },
];

export const licenceNote = {
  title: "Model licences",
  body: "The app is MIT. The models it drives come under their own terms. MiniMax H3 and H3 Image use MiniMax community licences that are not open source: they exclude the United States, the European Union, the United Kingdom and South Korea, and they set conditions on sharing your deployment and on commercial use. MiniMax Music 3 has a more permissive licence. Read them before you install.",
};

export const install = {
  clone: "git clone https://github.com/pwillia7/sorant.git\ncd sorant",
  agentPrompt:
    "Set up this project on this machine by following docs/agent-setup.md from start to finish. This is my ComfyUI machine: install the custom node packs, download the models for the workflows I choose, apply any fixes this OS needs, lock ComfyUI with a password, verify a generation, and then help me deploy the app to Vercel. Run the test generation yourself and fix what fails. Keep the runbook's progress checklist updated as you go, and ask me before anything outward-facing or system-wide. Keep a list of anything that went wrong, and at the end offer to file it as a setup report on the project's GitHub.",
  agentSteps: [
    "On your ComfyUI machine (the one with the GPU), clone the repository.",
    "Open your coding agent in that folder and paste the setup prompt. In Claude Code, /setup does the same. Cursor, Codex, Copilot and others find the runbook through AGENTS.md.",
    "Answer its questions. It installs the node packs, downloads the models, applies the Windows GPU fixes, runs a test generation and fixes what fails. You choose the ComfyUI password and sign in to Vercel and DuckDNS.",
  ],
  handSteps: [
    {
      title: "Get ComfyUI ready",
      body: "Seven node packs, the model files you want (pnpm install, then pnpm models:download), and a password.",
      href: `${REPO_URL}/blob/main/docs/setup.md#1-get-comfyui-ready`,
    },
    {
      title: "Make ComfyUI reachable",
      body: "Only if you deploy: a DuckDNS name with Caddy for HTTPS.",
      href: `${REPO_URL}/blob/main/docs/setup.md#2-make-comfyui-reachable`,
    },
    {
      title: "Run it locally",
      body: "Set COMFY_URL, COMFY_API_TOKEN and APP_ACCESS_TOKEN, run pnpm check:nodes, then pnpm dev.",
      href: `${REPO_URL}/blob/main/docs/setup.md#3-run-it-locally`,
    },
    {
      title: "Deploy to Vercel",
      body: "Once one local generation has worked.",
      href: `${REPO_URL}/blob/main/docs/setup.md#4-deploy-to-vercel`,
    },
  ],
  localCommands:
    "pnpm install\ncp .env.example .env.local   # COMFY_URL, COMFY_API_TOKEN, APP_ACCESS_TOKEN\npnpm check:nodes             # asks your ComfyUI what is missing\npnpm dev                     # http://localhost:3000",
};

export const models = [
  "MiniMax H3 (video with sound)",
  "MiniMax H3 Image",
  "MiniMax Music 3",
  "SAM (finding and tracking people)",
  "NVIDIA RTX Video Super Resolution and SeedVR2 (upscaling)",
  "Qwen 3.8 27B or Gemma 4 12B (local prompt rewrite, optional)",
];

export const limits = [
  "Rendering is local, so it is as fast as your card. Long character swaps take hours.",
  "Progress is an estimate, timed against past runs.",
  "History lives in the browser, so it does not follow you between devices.",
  "A song’s length is a ceiling, not a setting: the model decides where it ends.",
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Is Soran’t a hosted video generator?",
    a: "No. There is no service to sign up for. You run the app yourself, on your laptop or your own Vercel account, and it sends every run to your own ComfyUI. The video is rendered on your GPU.",
  },
  {
    q: "What does it cost?",
    a: "The software is free and MIT licensed. Soran’t charges nothing per run or per second. What you pay for is your own hardware and electricity. The prompt rewrite can run on your machine for free, or on a hosted model through your own Vercel AI Gateway key if you prefer.",
  },
  {
    q: "Is it a self-hosted Sora alternative?",
    a: "It covers the same ground on your own hardware: video with a generated soundtrack from a prompt, a picture or a clip, plus character swap, music videos, music and upscaling. It drives MiniMax H3, an open-weights model, so what you get depends on that model and your card.",
  },
  {
    q: "Which models does it use?",
    a: "MiniMax H3 for video with sound, MiniMax H3 Image for pictures, MiniMax Music 3 for songs, SAM to find and track people, NVIDIA RTX Video Super Resolution or SeedVR2 to upscale, and optionally Qwen 3.8 27B or Gemma 4 12B to rewrite prompts locally. pnpm models:download fetches the ones you choose.",
  },
  {
    q: "Can I use it in the United States, the EU or the UK?",
    a: "The app itself, yes. The MiniMax H3 and H3 Image community licences exclude the United States, the European Union, the United Kingdom and South Korea, and MiniMax asks people there to contact them for a licence. Read the licences before you use the models. Nothing here is legal advice.",
  },
  {
    q: "Will it run on a Mac or an AMD card?",
    a: "Probably not. ComfyUI’s Dynamic VRAM, which lets a 21 GB video model run on a smaller card, is NVIDIA-only. macOS and AMD cards are untested.",
  },
  {
    q: "Do I need Vercel?",
    a: "No. pnpm dev runs the app on your own machine. Vercel is there if you want to reach it from your phone or another computer.",
  },
  {
    q: "How do I update it?",
    a: "The app shows an Update badge when a new release is out. A coding agent can do it for you (/update in Claude Code), and it checks first whether the release needs anything new on your ComfyUI machine.",
  },
];
