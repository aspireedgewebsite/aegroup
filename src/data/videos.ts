import { workshop, type Fact } from "./site-facts";

export interface Video {
  slug: string;
  title: string;
  description: string;
  /** The 11-character ID from the YouTube link. The video stays hidden on the live site until this is filled in. */
  youtubeId: Fact;
  /** YYYY-MM-DD */
  uploadDate: Fact;
  /** ISO 8601, e.g. PT12M30S */
  duration: Fact;
  chapters: Fact<[time: string, title: string][]>;
  transcript: Fact;
  /** Pages that also show this video. */
  showOn: string[];
}

const missing = (title: string) => ({
  youtubeId: { todo: `Video "${title}": YouTube ID` },
  uploadDate: { todo: `Video "${title}": upload date` },
  duration: { todo: `Video "${title}": duration` },
  chapters: { todo: `Video "${title}": chapters` },
  transcript: { todo: `Video "${title}": full transcript` },
});

export const videos: Video[] = [
  {
    slug: "ai-agent-workshop",
    title: "Build Your First AI Agent: Workshop Preview",
    description: "What the Aspireedge live workshop covers and what you will build.",
    ...missing("Workshop preview"),
    showOn: [workshop.path, "/courses/ai-machine-learning"],
  },
  {
    slug: "about-aspireedge",
    title: "What Is Aspireedge?",
    description: "A short introduction to Aspireedge in Bhubaneswar, Odisha.",
    ...missing("About Aspireedge"),
    showOn: ["/about"],
  },
];

/** A video goes live once its YouTube ID and upload date are filled in (Google requires the date). */
export const readyVideos = videos.filter((v) => typeof v.youtubeId === "string" && typeof v.uploadDate === "string");
export const videosFor = (path: string) => readyVideos.filter((v) => v.showOn.includes(path));
export const thumbnail = (v: Video) => `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`;
export const embedUrl = (v: Video) => `https://www.youtube-nocookie.com/embed/${v.youtubeId}`;
