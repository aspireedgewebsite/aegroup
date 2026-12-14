import { Link } from "react-router-dom";
import { Byline, PageHero, Section, TodoNote } from "@/components/PageParts";
import { FollowUs, VideoPlayer } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { known, workshop } from "@/data/site-facts";
import { readyVideos, videos } from "@/data/videos";

const Videos = () => (
  <>
    <PageHero
      title="Aspireedge Videos"
      lead="Workshop previews, course introductions and short lessons for learners in Odisha and across India."
      current="Videos"
    >
      <Button asChild variant="hero" size="lg">
        <Link to={workshop.path}>See the AI Agent workshop</Link>
      </Button>
    </PageHero>

    {readyVideos.map((v, i) => (
      <Section key={v.slug} id={v.slug} title={v.title} subtitle={v.description} muted={i % 2 === 1} narrow>
        <VideoPlayer video={v} />
        {known(v.chapters) && (
          <>
            <h3 className="font-heading font-semibold text-lg mt-8 mb-3">Chapters</h3>
            <ol className="space-y-1 text-muted-foreground">
              {known(v.chapters)!.map(([time, title]) => (
                <li key={time}>
                  <span className="font-medium text-foreground tabular-nums">{time}</span> {title}
                </li>
              ))}
            </ol>
          </>
        )}
        {known(v.transcript) && (
          <details className="mt-8 rounded-xl border border-border p-5">
            <summary className="font-heading font-semibold text-lg cursor-pointer">Transcript</summary>
            <p className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line">{known(v.transcript)}</p>
          </details>
        )}
      </Section>
    ))}

    {!readyVideos.length && (
      <Section narrow>
        <p className="text-center text-lg text-muted-foreground">Our first videos are on their way. Follow us to see them when they are published.</p>
        {videos.map((v) => (
          <p key={v.slug} className="text-center mt-2">
            <TodoNote of={v.youtubeId} />
          </p>
        ))}
      </Section>
    )}
    <FollowUs />
    <Byline />
  </>
);

export default Videos;
