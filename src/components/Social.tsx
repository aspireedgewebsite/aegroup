/** Social links, share buttons, the "Follow us" block, videos and trust signals. */
import { useState, type SVGProps } from "react";
import { useLocation } from "react-router-dom";
import { Check, Copy, Facebook, Instagram, Linkedin, Play, Youtube } from "lucide-react";
import { TodoNote } from "@/components/PageParts";
import SectionHeading from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { isTodo, known, socials, trust } from "@/data/site-facts";
import { embedUrl, thumbnail, videosFor, type Video } from "@/data/videos";
import { SITE_URL } from "@/lib/links";

/** X (formerly Twitter) logo, drawn to match the lucide icon size. */
const XIcon = ({ size = 16, ...props }: { size?: number } & SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

/** Profiles that have a link in src/data/site-facts.ts. The others are hidden. */
export const socialProfiles = [
  { name: "LinkedIn", icon: Linkedin, url: known(socials.linkedin) },
  { name: "Instagram", icon: Instagram, url: known(socials.instagram) },
  { name: "Facebook", icon: Facebook, url: known(socials.facebook) },
  { name: "X", icon: XIcon, url: known(socials.x) },
  { name: "YouTube", icon: Youtube, url: known(socials.youtube) },
].filter((s) => s.url);

const round =
  "w-12 h-12 rounded-full border border-border bg-card text-foreground flex items-center justify-center transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export const ShareButtons = ({ title }: { title: string }) => {
  const { pathname } = useLocation();
  const [copied, setCopied] = useState(false);
  const link = (source: string) => `${SITE_URL}${pathname}?utm_source=${source}&utm_medium=share&utm_campaign=share-button`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL + pathname);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", SITE_URL + pathname);
    }
  };
  const targets = [
    { name: "WhatsApp", icon: WhatsAppIcon, url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${link("whatsapp")}`)}` },
    { name: "LinkedIn", icon: Linkedin, url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link("linkedin"))}` },
    { name: "X", icon: XIcon, url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(link("x"))}` },
  ];
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-6 px-4">
      <span className="font-medium">Share this page</span>
      {targets.map((t) => (
        <a key={t.name} href={t.url} target="_blank" rel="noopener noreferrer" className={round} aria-label={`Share on ${t.name}`} data-track="share" data-label={t.name}>
          <t.icon size={20} aria-hidden="true" />
        </a>
      ))}
      <button type="button" onClick={copy} className={round} aria-label="Copy link" data-track="share" data-label="Copy link">
        {copied ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
};

export const FollowUs = () => {
  const reels = known(trust.instagramReels);
  return (
    <section className="sheet section-padding bg-muted">
      <div className="container mx-auto px-0 text-center">
        <SectionHeading title="Follow Aspireedge" subtitle="Short lessons, workshop news and student projects." />
        <TodoNote of={trust.instagramReels} />
        {reels && (
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {reels.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="block rounded-xl overflow-hidden card-elevated">
                  <img src={r.image} alt={`Instagram reel: ${r.title}`} width={360} height={640} loading="lazy" className="w-full h-auto" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <ul className="flex flex-wrap justify-center gap-4">
          {socialProfiles.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <s.icon size={20} aria-hidden="true" /> Aspireedge on {s.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** Shows a still image and only loads YouTube when the visitor presses play. */
export const VideoPlayer = ({ video }: { video: Video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video rounded-xl overflow-hidden bg-deep">
      {playing ? (
        <iframe
          src={`${embedUrl(video)}?autoplay=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 w-full h-full group" aria-label={`Play video: ${video.title}`}>
          <img src={thumbnail(video)} alt="" width={480} height={360} loading="lazy" className="w-full h-full object-cover" />
          <span className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Play size={28} aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
};

export const PageVideos = () => {
  const { pathname } = useLocation();
  const list = videosFor(pathname);
  if (!list.length) return null;
  return (
    <section className="sheet section-padding bg-background">
      <div className="container mx-auto max-w-3xl px-0 space-y-10">
        {list.map((v) => (
          <div key={v.slug}>
            <h2 className="font-heading text-2xl font-bold mb-2">{v.title}</h2>
            <p className="text-muted-foreground mb-4">{v.description}</p>
            <VideoPlayer video={v} />
          </div>
        ))}
      </div>
    </section>
  );
};

/** Testimonials, placements, certificate sample, LMS screenshots and partners. Shows only what is real and filled in. */
export const TrustSignals = () => {
  const quotes = [...(known(trust.testimonials) ?? []), ...(known(trust.placementStories) ?? [])];
  const certificate = known(trust.certificateImage);
  const screenshots = known(trust.lmsScreenshots) ?? [];
  const partners = known(trust.partners) ?? [];
  const missing = import.meta.env.DEV
    ? [trust.testimonials, trust.placementStories, trust.certificateImage, trust.lmsScreenshots, trust.partners].filter(isTodo)
    : [];
  if (!quotes.length && !certificate && !screenshots.length && !partners.length && !missing.length) return null;
  return (
    <section className="sheet section-padding bg-background">
      <div className="container mx-auto px-0">
        <SectionHeading title="From Our Learners and Partners" />
        {missing.map((m) => (
          <p key={(m as { todo: string }).todo} className="text-center mb-2">
            <TodoNote of={m} />
          </p>
        ))}
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure key={q.quote} className="bg-card rounded-xl p-6 card-elevated">
              <blockquote className="text-muted-foreground">“{q.quote}”</blockquote>
              <figcaption className="mt-4 font-medium">
                {q.name}, {q.detail}
              </figcaption>
            </figure>
          ))}
          {certificate && <img src={certificate} alt="Sample Aspireedge course certificate" width={800} height={566} loading="lazy" className="w-full h-auto rounded-xl border border-border" />}
          {screenshots.map((s, i) => (
            <img key={s} src={s} alt={`Aspireedge learning platform, screen ${i + 1}`} width={800} height={500} loading="lazy" className="w-full h-auto rounded-xl border border-border" />
          ))}
        </div>
        {partners.length > 0 && (
          <ul className="mt-10 flex flex-wrap justify-center items-center gap-8">
            {partners.map((p) => (
              <li key={p.name}>
                <img src={p.logo} alt={`${p.name} logo`} width={160} height={64} loading="lazy" className="h-16 w-auto" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
