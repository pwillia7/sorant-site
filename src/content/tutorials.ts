// The how-to videos: one per workflow, on YouTube. /tutorials, each
// /tutorials/<slug>, the sitemap, /index.md and the JSON-LD are built from here.
// The steps and examples are the videos' own on-screen text (sorant-howto
// scripts), so a page says what its video shows.

export const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLQ5uO6QLrwSw";

export type TutorialGroup = "make" | "change" | "long";

export const tutorialGroups: { id: TutorialGroup; title: string; blurb: string }[] = [
  { id: "make", title: "Make something new", blurb: "From a sentence, a picture or a description." },
  { id: "change", title: "Work on a clip or picture", blurb: "Recast it, re-voice it, carry it on or sharpen it." },
  { id: "long", title: "Long videos, scene by scene", blurb: "Planned by a director, rendered scene by scene, joined." },
];

export type Tutorial = {
  slug: string;
  youtubeId: string;
  /** The workflow's name in the app. */
  workflow: string;
  group: TutorialGroup;
  /** The video's opening line. */
  hook: string;
  /** What you can do with it, for titles and search: "put a character from a photo into a video". */
  task: string;
  summary: string;
  steps: { title: string; line: string }[];
  examples: string[];
  /** Length on YouTube. */
  seconds: number;
  /** When it went up on YouTube. */
  uploaded: string;
  poster: string;
};

const poster = (slug: string) => `/media/tutorial-${slug}-v1.jpg`;

export const tutorials: Tutorial[] = [
  {
    slug: "text-to-video",
    youtubeId: "Tfa6DBSsc-M",
    workflow: "Text to Video",
    group: "make",
    hook: "One line. A whole scene.",
    task: "make a video with sound from one sentence",
    summary: "Write one line and get a clip with its soundtrack. A director turns the line into shots, camera and sound.",
    steps: [
      { title: "Describe it", line: "One line is enough. A director writes the shots, the camera and the sound." },
      { title: "Pick the shape", line: "Phone-tall, widescreen or square, and how many seconds." },
      { title: "Generate", line: "It keeps rendering on your machine if you close the tab." },
    ],
    examples: [
      "Street interview: “Vertical phone video, street interview in New York: Kermit the Frog complains about rent.”",
      "Live news: “A TV reporter on a pier in a hurricane: ‘Back to you in the studio, I can no longer feel my face!’”",
    ],
    seconds: 46,
    uploaded: "2026-12-03T06:04:25-08:00",
    poster: poster("text-to-video"),
  },
  {
    slug: "image-to-video",
    youtubeId: "s91zb6LtEjw",
    workflow: "Image to Video",
    group: "make",
    hook: "Your picture. Now it moves.",
    task: "turn a picture into a video",
    summary: "Your picture becomes the first frame. Change it with a sentence first if you like, then say what happens next.",
    steps: [
      { title: "Add a picture", line: "It becomes the first frame. Make one in Text to Image, or use your own." },
      { title: "Change it first, if you like", line: "Edit the picture with a sentence before it moves." },
      { title: "Say what happens next", line: "The people, the action, the words." },
      { title: "Generate", line: "It keeps rendering on your machine if you close the tab." },
    ],
    examples: [
      "Late-night diner: “He looks up from his coffee and sighs: ‘It’s not easy being green. Refill, please.’”",
      "Edit the picture: “Make it a sunny morning outside and put an open newspaper in his hands.”",
    ],
    seconds: 48,
    uploaded: "2026-12-03T06:08:49-08:00",
    poster: poster("image-to-video"),
  },
  {
    slug: "reference-to-video",
    youtubeId: "uAsyPVBXK38",
    workflow: "Reference to Video",
    group: "make",
    hook: "Your cast. Any scene.",
    task: "put the people from your pictures into a new video",
    summary: "Up to four pictures become the cast of a new scene. Keep the whole look, just the face, the costume or only the style.",
    steps: [
      { title: "Add a picture", line: "A person, a character, an object. Up to four." },
      { title: "Add another", line: "Each one is Picture 1, Picture 2… in what you write." },
      { title: "Choose what to keep", line: "The whole look, just the face, the costume, or only the style." },
      { title: "Say what happens", line: "Name them by picture number." },
      { title: "Generate", line: "It keeps rendering on your machine if you close the tab." },
    ],
    examples: [
      "Two pictures: “A daytime TV cooking show: <Picture 1> tosses the dough too high. <Picture 2>: ‘And that is why I do the cooking.’”",
      "Phone format: “Vertical phone video, a TikTok unboxing: <Picture 1> pulls out a golden mushroom.”",
      "Style only: “<Picture 1> surfs a giant wave, drawn in the style of <Picture 2>.”",
    ],
    seconds: 65,
    uploaded: "2026-12-03T06:05:26-08:00",
    poster: poster("reference-to-video"),
  },
  {
    slug: "text-to-image",
    youtubeId: "KUIWD4ydHds",
    workflow: "Text to Image",
    group: "make",
    hook: "A sentence. A picture.",
    task: "make and edit pictures from a sentence",
    summary: "Stills on H3 Image, made from a sentence, then changed with another. Good for first frames and for the cast of a video.",
    steps: [
      { title: "Describe the picture", line: "A director fills in the light, the lens and the detail." },
      { title: "Pick the shape", line: "Any aspect ratio, up to 4 megapixels." },
      { title: "Generate", line: "About half a minute on a 3090, by the app's estimate." },
      { title: "Then change it with a sentence", line: "Every attached picture has an Edit button." },
    ],
    examples: [
      "A still to start a video: “Kermit the Frog alone in a booth at a late-night diner, rain on the window, neon glow. Photo, 35mm.”",
      "Reference pictures: “A photo of a cosplayer dressed as Princess Peach.” Made to be the cast of a video.",
      "Edit: “Make it a sunny morning outside and put an open newspaper in his hands.”",
    ],
    seconds: 46,
    uploaded: "2026-12-03T06:11:47-08:00",
    poster: poster("text-to-image"),
  },
  {
    slug: "music",
    youtubeId: "PfqxNiKJJr8",
    workflow: "Music",
    group: "make",
    hook: "Describe it. Hear it.",
    task: "make a song from a description",
    summary: "A song on MiniMax Music 3 from a description, with your lyrics or lyrics written for you.",
    steps: [
      { title: "Describe the music", line: "The genre, the voice, the instruments." },
      { title: "Lyrics: yours, or written for you", line: "Say what the song is about and a second director writes them." },
      { title: "Set the length", line: "Up to a few minutes." },
      { title: "Generate", line: "It keeps rendering on your machine if you close the tab." },
    ],
    examples: [
      "80s power ballad: “A big 1980s synth power ballad, male lead vocal, gated drums.” Lyrics supplied.",
      "Sea shanty: “A rowdy sea shanty.” Lyrics written for it: an ogre defending his swamp from tourists.",
    ],
    seconds: 54,
    uploaded: "2026-12-03T06:01:33-08:00",
    poster: poster("music"),
  },
  {
    slug: "character-swap",
    youtubeId: "swmOQEKzScM",
    workflow: "Character swap",
    group: "change",
    hook: "Same clip. New star.",
    task: "swap a character from a photo into a video",
    summary: "Someone from your picture in place of someone in your clip, for up to 8 minutes, with a new voice if you like.",
    steps: [
      { title: "Attach a clip", line: "Up to 8 minutes. Camera cuts are found and each shot is swapped fresh." },
      { title: "Add the character", line: "A photo works best: for a cartoon, use a cosplayer." },
      { title: "Say who to replace", line: "A few words, or point at them in Settings." },
      { title: "Change the voice too", line: "Optional: a clip of the new voice, kept in sync." },
      { title: "Generate", line: "The slowest tool here: the app estimated 20 minutes for this 8-second clip." },
    ],
    examples: ["Live news: who to replace, “the reporter”. The sound is kept."],
    seconds: 45,
    uploaded: "2026-12-03T08:13:33-08:00",
    poster: poster("character-swap"),
  },
  {
    slug: "voice-swap",
    youtubeId: "oSmkh8E_WFc",
    workflow: "Voice swap",
    group: "change",
    hook: "Same lips. New voice.",
    task: "change the voice in a video and keep the lip sync",
    summary: "Someone else’s voice on the speech in a clip, copied from a short recording. The words and the timing stay, so the lips still match.",
    steps: [
      { title: "Attach a clip", line: "Any clip with someone talking, or a sound file." },
      { title: "Add the new voice", line: "5 to 25 seconds of one person talking." },
      { title: "Find the voices", line: "It hears who talks when. Tick who gets the new voice." },
      { title: "Pick a voice model", line: "Seed-VC keeps every word. MiniMax H3 re-acts the line with the picture." },
      { title: "Generate", line: "The app estimates about two minutes for a 10-second clip." },
    ],
    examples: ["Shrek, new narrator: the words and the timing stay. Only the voice changes."],
    seconds: 52,
    uploaded: "2026-12-03T08:16:20-08:00",
    poster: poster("voice-swap"),
  },
  {
    slug: "picture-swap",
    youtubeId: "sZzfpA7FjW8",
    workflow: "Picture character swap",
    group: "change",
    hook: "Any photo. New star.",
    task: "swap a character into a photo",
    summary: "Put someone from one picture in place of someone in another, in under a minute.",
    steps: [
      { title: "Add the picture", line: "The photo someone should be swapped into." },
      { title: "Add the character", line: "A photo works best: for a cartoon, use a cosplayer." },
      { title: "Say who to replace", line: "A few words: the boy in the blue tuxedo, the woman on the left." },
      { title: "Generate", line: "Under a minute on a 3090, by the app's estimate." },
    ],
    examples: ["Prom night: who to replace, “the boy in the blue tuxedo”."],
    seconds: 36,
    uploaded: "2026-12-03T05:55:53-08:00",
    poster: poster("picture-swap"),
  },
  {
    slug: "remix",
    youtubeId: "YwV2GQdszpk",
    workflow: "Remix",
    group: "change",
    hook: "Same clip. New take.",
    task: "change the place, weather or clothes in a video",
    summary: "A new take on a clip you made. Say only what changes; everything you leave out is kept.",
    steps: [
      { title: "Attach a clip", line: "Any clip you made, or press Remix on a result." },
      { title: "Say only what changes", line: "The place, the weather, the clothes. Everything you leave out is kept." },
      { title: "Keep the sound, or not", line: "Same words and voices, new words, or new voices." },
      { title: "Long clips work too", line: "Up to 8 minutes, in parts of about 12 seconds, joined at the end." },
      { title: "Generate", line: "This 8-second clip took about six minutes on a 3090." },
    ],
    examples: [
      "Christmas night: “Make it a snowy Christmas night: lights on the house, and Vader wears a Santa hat.”",
      "Daytime delivery: “Make it a bright sunny afternoon, and Vader wears a pizza-delivery cap and a name badge.”",
    ],
    seconds: 62,
    uploaded: "2026-12-03T05:57:42-08:00",
    poster: poster("remix"),
  },
  {
    slug: "extend",
    youtubeId: "vsikhvIYUAM",
    workflow: "Extend",
    group: "change",
    hook: "Keep it going. Same shot.",
    task: "make a video longer",
    summary: "Carries a clip on from its last frame: same people, same light, same voices.",
    steps: [
      { title: "Attach a clip", line: "Any clip you made, or press Extend on a result." },
      { title: "Say what happens next", line: "It carries on from the last frame: same people, same light, same voices." },
      { title: "Generate", line: "Long clips work too: up to ten minutes in." },
    ],
    examples: ["Five more seconds: “A pigeon lands on his head. He keeps going: ‘See? Even he can’t afford a place.’”"],
    seconds: 44,
    uploaded: "2026-12-03T05:59:43-08:00",
    poster: poster("extend"),
  },
  {
    slug: "upscale",
    youtubeId: "tmtow4jspmw",
    workflow: "Upscale",
    group: "change",
    hook: "Same clip. Sharper.",
    task: "upscale a video to 1080p or 4K",
    summary: "Makes a finished clip larger and sharper, up to 4K, keeping its sound. RTX Video is fast; SeedVR2 redraws detail.",
    steps: [
      { title: "Attach a clip", line: "Any finished clip, up to ten minutes. The sound comes along." },
      { title: "Pick an upscaler", line: "RTX Video is fast. SeedVR2 redraws detail and takes longer." },
      { title: "Smoother motion, if you like", line: "Double the frame rate to 48 fps." },
      { title: "Generate", line: "It keeps rendering on your machine if you close the tab." },
    ],
    examples: ["Up close: the same frames, before and after."],
    seconds: 40,
    uploaded: "2026-12-03T06:00:42-08:00",
    poster: poster("upscale"),
  },
  {
    slug: "music-video",
    youtubeId: "Qi2HSRhR0LE",
    workflow: "Music video",
    group: "long",
    hook: "One song. Every scene.",
    task: "make a music video from a song",
    summary: "A song and one idea become a music video: it hears where the singing is, plans a scene for each part, renders them and lays the song back over them.",
    steps: [
      { title: "Add the song", line: "Any song you have, or one made in Music." },
      { title: "Lyrics, if it has them", line: "Paste them in so each scene knows what is being sung." },
      { title: "Who stars in it", line: "A picture of the singer keeps one face and outfit in every scene." },
      { title: "Say what the video is", line: "One idea for the whole song." },
      { title: "It plans every scene", line: "It hears where the singing is, then writes a shot for each part. Edit any of them." },
      { title: "Render, then join", line: "Each scene renders on its own. Join lays the song back over them." },
    ],
    examples: [
      "80s power ballad: “Mario sings a huge 80s power ballad through the Mushroom Kingdom.” 13 scenes, 86 seconds.",
      "The finale: instrumental breaks get scenes with no singing in them.",
    ],
    seconds: 66,
    uploaded: "2026-12-03T08:10:57-08:00",
    poster: poster("music-video"),
  },
  {
    slug: "multi-scene",
    youtubeId: "25hdKlB5HMA",
    workflow: "Multi-scene video",
    group: "long",
    hook: "One idea. A whole film.",
    task: "make a short film in scenes from one idea",
    summary: "A paragraph becomes a short film: a director plans the cast’s look and every scene, each renders with its own sound, then they’re joined.",
    steps: [
      { title: "Say what the film is", line: "A paragraph is plenty: the story, the tone, who is in it." },
      { title: "How scenes join", line: "Hard cuts, one continuous take, or let the director decide." },
      { title: "Frame size", line: "1 MP is the default and the sharpest. 0.5 MP is about three times faster." },
      { title: "It plans every scene", line: "One look for the cast, then a shot and its sound for each scene. Edit anything." },
      { title: "Render, then join", line: "Each scene renders on its own. Redo any you don't like, then join." },
    ],
    examples: [
      "Nature documentary: “A hushed British nature documentary follows Shrek through one day in his swamp.” 3 scenes at 1 MP, planned by the director.",
    ],
    seconds: 57,
    uploaded: "2026-12-03T09:15:48-08:00",
    poster: poster("multi-scene"),
  },
];

export const tutorialsBySlug = new Map(tutorials.map((t) => [t.slug, t]));

/** The one after it in the list, wrapping round. */
export const nextTutorial = (t: Tutorial) => tutorials[(tutorials.indexOf(t) + 1) % tutorials.length];

/** Which tutorial covers each entry in the homepage's workflow list. */
export const tutorialForWorkflow: Record<string, string> = {
  "Text to Video": "text-to-video",
  "Image to Video": "image-to-video",
  "Reference to Video": "reference-to-video",
  "Character swap": "character-swap",
  Remix: "remix",
  Extend: "extend",
  "Music video": "music-video",
  "Multi-scene video": "multi-scene",
  Music: "music",
  "Text to Image": "text-to-image",
  "Picture swap and Edit": "picture-swap",
  Upscale: "upscale",
  "Voice swap": "voice-swap",
};

export const embedUrl = (t: Tutorial) => `https://www.youtube-nocookie.com/embed/${t.youtubeId}`;
export const watchUrl = (t: Tutorial) => `https://www.youtube.com/watch?v=${t.youtubeId}`;
export const tutorialPath = (t: Tutorial) => `/tutorials/${t.slug}`;
export const formatLength = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
export const totalMinutes = Math.round(tutorials.reduce((n, t) => n + t.seconds, 0) / 60);

export const tutorialsPage = {
  title: "Tutorials",
  headline: "Every workflow in about a minute",
  lead: "Thirteen short videos, one per workflow: what to attach, what to write, and what comes out. Everything in them was made in Soran’t on one RTX 3090.",
  credit: "Characters in the examples belong to their owners; the clips are parody.",
};
