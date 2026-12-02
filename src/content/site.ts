// Every fact on the page, /index.md, /llms.txt and the JSON-LD comes from here.
// Figures are checked against the Soran't README and docs/setup.md, except the
// minimum hardware (12 GB VRAM, 16 GB RAM), which the founder confirmed on
// 2026-11-29 and the app docs do not yet say.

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
  agentRunbook: `${REPO_URL}/blob/main/docs/agent-setup.md`,
  workflowsDoc: `${REPO_URL}/blob/main/docs/workflows.md`,
  rewriteDoc: `${REPO_URL}/blob/main/docs/prompt-rewrite.md`,
  troubleshooting: `${REPO_URL}/blob/main/docs/setup.md#troubleshooting`,
  license: `${REPO_URL}/blob/main/LICENSE`,
  licenceSection: `${REPO_URL}#license`,
  releases: `${REPO_URL}/releases`,
  discord: DISCORD_URL,
  trailer: TRAILER_URL,
  h3Licence: "https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE",
  h3ImageLicence: "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image/blob/main/LICENSE",
  music3Licence: "https://huggingface.co/MiniMaxAI/MiniMax-Music3/blob/main/LICENSE",
} as const;

export const NAME = "Soran’t";

export const meta = {
  title: "Soran’t: self-hosted AI video for ComfyUI",
  description:
    "A free, open-source front end for making AI video and music on your own ComfyUI and NVIDIA GPU: character swap, voice swap, music videos, text to video and upscaling with MiniMax H3.",
};

export const hero = {
  headline: "Your GPU. Your videos.",
  lead: "Soran’t is a free, self-hosted front end for making AI video and music with ComfyUI. MiniMax H3 renders on your own NVIDIA card.",
  qualifier: "Needs 12 GB of VRAM and 16 GB of RAM; 24 GB and 64 GB recommended.",
};

import type { DemoId } from "@/lib/track";

export type Still = { src: string; alt: string };

export type Demo = {
  id: DemoId;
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
  /** Exact length, for structured data and the sitemap. */
  seconds: number;
  /** When the clip was rendered, where known. */
  created?: string;
  prompt?: string;
  beforeAfter?: { before: Still; after: Still };
};

export const heroDemo: Demo = {
  id: "paddington-terminal",
  title: "Paddington, swapped into The Terminal",
  workflow: "Character swap",
  summary:
    "Paddington in place of one actor in a 15-second scene. The room, the camera move, the other actors and the sound are the original footage.",
  detail: "Rendered in 5-second segments at 1 MP, about 13 minutes each on an RTX 3090.",
  src: "/media/paddington-terminal-v2.mp4",
  poster: "/media/paddington-terminal-v2.webp",
  posterJpg: "/media/paddington-terminal-v1.jpg",
  captions: "/media/paddington-terminal-v2.vtt",
  width: 1280,
  height: 700,
  seconds: 15,
};

export const demos: Demo[] = [
  {
    id: "les-grossman-swap",
    title: "Les Grossman, recast",
    workflow: "Character swap + Upscale",
    summary:
      "A 2.5-minute Tropic Thunder scene, split at its camera cuts, swapped shot by shot and upscaled to 4K. This is 25 seconds of it.",
    detail: "Same frame, before and after.",
    src: "/media/les-grossman-swap-v1.mp4",
    poster: "/media/les-grossman-swap-v1.webp",
    posterJpg: "/media/les-grossman-swap-v1.jpg",
    captions: "/media/les-grossman-swap-v1.vtt",
    width: 1280,
    height: 534,
    seconds: 25,
    created: "2026-11-17",
    beforeAfter: {
      before: { src: "/media/les-grossman-before-v1.webp", alt: "The original frame from Tropic Thunder" },
      after: { src: "/media/les-grossman-after-v1.webp", alt: "The same frame after the character swap" },
    },
  },
  {
    id: "music-video-lincoln",
    title: "House Divided",
    workflow: "Music video",
    summary:
      "A song and one line of direction. Soran’t cut the song into eight scenes on the beat, rendered each with the song under it and joined them.",
    detail: "46 seconds, eight scenes.",
    src: "/media/music-video-lincoln-v1.mp4",
    poster: "/media/music-video-lincoln-v1.webp",
    posterJpg: "/media/music-video-lincoln-v1.jpg",
    captions: "/media/music-video-lincoln-v1.vtt",
    width: 1184,
    height: 672,
    seconds: 46,
    created: "2026-11-10",
  },
  {
    id: "text-to-video-lanterns",
    title: "Lanterns",
    workflow: "Text to Video",
    summary: "One sentence in, 6.6 seconds out, soundtrack included.",
    detail: "Turbo on.",
    prompt:
      "Hundreds of glowing paper lanterns rise over a still mountain lake at blue hour; a girl in a red coat on a wooden pier releases the last one, and its warm light reflects across the water as the camera slowly pushes in.",
    src: "/media/text-to-video-lanterns-v1.mp4",
    poster: "/media/text-to-video-lanterns-v1.webp",
    posterJpg: "/media/text-to-video-lanterns-v1.jpg",
    captions: "/media/text-to-video-lanterns-v1.vtt",
    width: 1184,
    height: 672,
    seconds: 6.6,
    created: "2026-11-10",
  },
];

export const trailer = {
  label: "Trailer",
  title: "Every workflow in under two minutes",
  href: TRAILER_URL,
  thumbnail: "/media/trailer-v1.jpg",
  alt: "Soran’t trailer on YouTube",
  width: 1280,
  height: 720,
};

export const app = {
  title: "The app",
  screenshot: {
    jpg: "/media/app-music-video-v1.jpg",
    width: 1600,
    height: 900,
    alt: "Soran’t with a finished music video: the joined video in the player, the idea it was planned from in the composer, and buttons to join or upscale it.",
  },
  caption: "House Divided, finished. Pick a workflow, attach pictures, a song or a clip, and queue it.",
  path: ["Your browser", "Soran’t (laptop or your Vercel)", "Your ComfyUI", "Your GPU"],
};

export const handles = {
  title: "What it does for you",
  intro: "If you already run ComfyUI, this is the work you’d otherwise wire up by hand.",
  items: [
    {
      title: "Long clips",
      body: "Cut into 5-second windows, each carrying on from the last, then joined. Up to 8 minutes for a swap.",
    },
    {
      title: "Character tracking",
      body: "SAM follows the same person across windows and camera cuts. Redo any segment without redoing the rest.",
    },
    {
      title: "Prompt rewriting",
      body: "Your one-liner becomes the format H3 was trained on: on your machine with Qwen or Gemma, or through your own AI Gateway key.",
    },
    {
      title: "A queue",
      body: "Start a few runs and close the tab. They finish on your machine and show up when you’re back.",
    },
  ],
};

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
  | "wand"
  | "audio-lines";

export type Workflow = { name: string; icon: WorkflowIcon; does: string };

export const workflows: Workflow[] = [
  { name: "Text to Video", icon: "type", does: "A clip with sound from a prompt" },
  { name: "Image to Video", icon: "image-play", does: "Your picture as the first frame" },
  { name: "Reference to Video", icon: "user", does: "People or things from your pictures, a voice or a song, in a new scene" },
  { name: "Character swap", icon: "drama", does: "Someone from your picture in place of someone in your clip, with a new voice if you like" },
  { name: "Remix", icon: "shuffle", does: "A new take on a clip you made" },
  { name: "Extend", icon: "fast-forward", does: "Carries a clip on" },
  { name: "Music video", icon: "disc", does: "A song cut into scenes on the beat" },
  { name: "Multi-scene video", icon: "clapperboard", does: "A short story in scenes, with consistent voices" },
  { name: "Music", icon: "music", does: "A song from a description, on MiniMax Music 3" },
  { name: "Text to Image", icon: "image", does: "Stills up to 16 MP on H3 Image" },
  { name: "Picture swap and Edit", icon: "wand", does: "Swap a person in a picture, or change it with a sentence" },
  { name: "Upscale", icon: "scaling", does: "Up to 4K with RTX Video or SeedVR2" },
  { name: "Voice swap", icon: "audio-lines", does: "Someone else’s voice on the speech in a clip, lips still in sync" },
];

export type Requirement = { label: string; minimum: string; recommended: string; note: string };

export const requirements: Requirement[] = [
  {
    label: "VRAM (NVIDIA)",
    minimum: "12 GB",
    recommended: "24 GB",
    note: "24 GB runs everything at full size (tested on an RTX 3090). 12 and 16 GB cards work with smaller frames, shorter clips and longer waits.",
  },
  {
    label: "System RAM",
    minimum: "16 GB",
    recommended: "64 GB",
    note: "Weights that don’t fit on the card wait in RAM. With less, they spill to disk and runs get much slower.",
  },
  {
    label: "Disk",
    minimum: "43 GB",
    recommended: "115.2 GB",
    note: "43 GB for Text to Video, Image to Video and Extend. 115.2 GB for every workflow, 311 GB with every optional extra.",
  },
  {
    label: "ComfyUI",
    minimum: "0.45",
    recommended: "0.46",
    note: "On Windows or Linux, plus eight node packs that setup installs. WSL lacks ComfyUI’s Dynamic VRAM; Mac and AMD are untested.",
  },
];

export const requirementsNote =
  "These are the models’ needs. The app is a small Next.js site (Node 20.9+) that runs on your laptop or a free Vercel account.";

export const timings = [
  { what: "Text to Video at 0.75 MP, RTX 3090, Turbo on", time: "about 2.8 min" },
  { what: "5-second 864×480 clip, RTX 3060 12 GB, Turbo on", time: "about 4.5 min" },
  { what: "Character swap at 1 MP, RTX 3090", time: "about 13 min per 5 s" },
];

export const licenceNote =
  "The app is MIT. MiniMax H3 and H3 Image have their own community licences, which exclude the US, the EU, the UK and South Korea.";

export const install = {
  intro: "Most of the setup happens on the ComfyUI machine. A coding agent can do it for you.",
  clone: "git clone https://github.com/pwillia7/sorant.git\ncd sorant",
  agentPrompt:
    "Set up this project on this machine by following docs/agent-setup.md from start to finish. This is my ComfyUI machine: install the custom node packs, download the models for the workflows I choose, apply any fixes this OS needs, lock ComfyUI with a password, verify a generation, and then help me deploy the app to Vercel. Run the test generation yourself and fix what fails. Keep the runbook's progress checklist updated as you go, and ask me before anything outward-facing or system-wide. Keep a list of anything that went wrong, and at the end offer to file it as a setup report on the project's GitHub.",
  agentSteps: [
    "Clone it on your ComfyUI machine.",
    "Open a coding agent in that folder and paste this. In Claude Code, /setup does the same.",
    "Answer its questions. It installs the node packs, downloads the models you pick, locks ComfyUI with a password, runs a test generation and helps you deploy.",
  ],
  handSteps: [
    { title: "Get ComfyUI ready", body: "node packs, models, a password", href: `${REPO_URL}/blob/main/docs/setup.md#1-get-comfyui-ready` },
    { title: "Make it reachable", body: "only if you deploy", href: `${REPO_URL}/blob/main/docs/setup.md#2-make-comfyui-reachable` },
    { title: "Run it locally", body: "set three env vars, then pnpm dev", href: `${REPO_URL}/blob/main/docs/setup.md#3-run-it-locally` },
    { title: "Deploy to Vercel", body: "once a local run works", href: `${REPO_URL}/blob/main/docs/setup.md#4-deploy-to-vercel` },
  ],
  localCommands:
    "pnpm install\ncp .env.example .env.local   # COMFY_URL, COMFY_API_TOKEN, APP_ACCESS_TOKEN\npnpm check:nodes             # what your ComfyUI is missing\npnpm dev",
};

export const limits = [
  "Long swaps take hours on any consumer card.",
  "History lives in the browser, so it doesn’t follow you between devices.",
  "Progress bars are estimates.",
];

export type Faq = { q: string; a: string; link?: { label: string; href: string } };

export const faqs: Faq[] = [
  {
    q: "Is it a hosted service?",
    a: "No. You run the app and it talks to your ComfyUI; there’s no Soran’t server and nothing to sign up for. Deploying needs free Vercel and DuckDNS accounts, and the Edit button’s model needs a Hugging Face login. When deployed, uploads over 4 MB pass through your own private Vercel Blob store and are deleted once copied to ComfyUI.",
    link: { label: "Deployment and Blob setup", href: `${REPO_URL}/blob/main/docs/setup.md#4-deploy-to-vercel` },
  },
  {
    q: "What does it cost?",
    a: "Nothing. It’s MIT licensed. You pay for your hardware and power, and for hosted prompt rewriting if you pick it over the local models.",
  },
  {
    q: "Is it a self-hosted Sora alternative?",
    a: "Yes. It makes video with sound from a prompt, a picture or a clip, plus character swaps, voice swaps, music videos and songs, all on your own card. The model is MiniMax H3, so that’s the quality you get.",
  },
  {
    q: "Can I use it in the US, the EU or the UK?",
    a: "The app, yes. The MiniMax H3 and H3 Image licences exclude those places and South Korea, and MiniMax asks people there to contact them for a licence. Read the licences before you use the models.",
  },
  {
    q: "Can it change someone’s voice?",
    a: "Yes. Voice swap gives the speech in a clip or sound file someone else’s voice, copied from 10–20 seconds of them, and keeps the words and timing so the lips still match. You choose who in the clip changes, and it can repair a phone recording of the new voice first. For shouting or people talking over each other, it can instead regenerate the sound with MiniMax H3 with the picture in view, at a strength you set. Its node pack is GPL-3, and its Vevo2 model is for non-commercial use only. Copying a real person’s voice can break impersonation and likeness laws: get their consent, and label what you make.",
    link: { label: "How Voice swap works", href: `${REPO_URL}/blob/main/docs/workflows.md#voice-swap` },
  },
  {
    q: "Mac, AMD or WSL?",
    a: "Not really. The video models lean on ComfyUI’s Dynamic VRAM, which is NVIDIA-only and missing under WSL. Mac and AMD are untested.",
  },
  {
    q: "Do I need Vercel?",
    a: "No. pnpm dev runs it on your machine. Deploy it if you want to use it from your phone.",
  },
];
