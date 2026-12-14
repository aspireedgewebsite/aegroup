import { useEffect, useState } from "react";
import { Calendar, Clock, IndianRupee, Video } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { Byline, CheckList, LinkCard, PageHero, QuickAnswer, Section, TodoNote } from "@/components/PageParts";
import { PageVideos, ShareButtons, TrustSignals } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { findCourse } from "@/data/courses";
import { workshopFaqs } from "@/data/faqs";
import { known, workshop } from "@/data/site-facts";

const start = Date.parse(workshop.start);
const end = Date.parse(workshop.end);

/** The current time, or null until the page is running in the browser. */
const useNow = () => {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
};

const Countdown = ({ now }: { now: number | null }) => {
  const left = Math.max(0, Math.floor((start - (now ?? start)) / 1000));
  const parts: [string, number][] = [
    ["Days", Math.floor(left / 86400)], ["Hours", Math.floor(left / 3600) % 24], ["Minutes", Math.floor(left / 60) % 60], ["Seconds", left % 60],
  ];
  return (
    <div className="grid grid-cols-4 gap-3 max-w-md mx-auto" role="timer" aria-label="Time left until the workshop starts">
      {parts.map(([label, value]) => (
        <div key={label} className="rounded-xl bg-white/10 border border-white/20 py-3 text-primary-foreground">
          <div className="font-heading text-3xl font-bold tabular-nums">{now === null ? "–" : String(value).padStart(2, "0")}</div>
          <div className="text-primary-foreground/85">{label}</div>
        </div>
      ))}
    </div>
  );
};

const Register = ({ label, over }: { label: string; over: boolean }) => {
  const url = known(workshop.registrationUrl);
  return (
    <div className="text-center">
      {over ? (
        <Button asChild variant="hero" size="lg">
          <a href="#register">Ask about the next workshop</a>
        </Button>
      ) : (
        <Button asChild variant="hero" size="lg">
          <a
            href={url ?? "#register"}
            {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            data-track="workshop_register_click"
            data-label={label}
          >
            Register for ₹{workshop.price}
          </a>
        </Button>
      )}
      <TodoNote of={workshop.registrationUrl} />
    </div>
  );
};

const Workshop = () => {
  const now = useNow();
  const over = now !== null && now > end;
  const details = [
    { icon: Calendar, label: "Date", value: workshop.dateText },
    { icon: Clock, label: "Time", value: workshop.timeText },
    { icon: Video, label: "Where", value: workshop.venue },
    { icon: IndianRupee, label: "Fee", value: `Only ₹${workshop.price}` },
  ];

  return (
    <>
      <PageHero
        title="Build Your First AI Agent from Scratch: Aspireedge Live Workshop"
        lead={`A hands-on online workshop for students, freshers, working professionals and business owners. ${workshop.dateText}, ${workshop.timeText}.`}
        current="AI Agent Workshop"
        interest="the AI Agent workshop on 16 January"
      >
        <div className="w-full space-y-6">
          {over ? <p className="text-primary-foreground text-lg">This workshop has finished.</p> : <Countdown now={now} />}
          <Register label="Top" over={over} />
          {!over && <p className="text-primary-foreground/85">Only ₹{workshop.price}. Seats are limited.</p>}
        </div>
      </PageHero>

      <Section narrow>
        <QuickAnswer>
          Build Your First AI Agent from Scratch is a live, hands-on online workshop by Aspireedge, Bhubaneswar. It takes place on{" "}
          {workshop.dateText}, {workshop.timeText}, on Zoom or Google Meet, and costs ₹{workshop.price}. An expert data scientist
          trainer guides you as you build a working AI agent.
        </QuickAnswer>
        <dl className="grid sm:grid-cols-2 gap-4 mt-8">
          {details.map((d) => (
            <div key={d.label} className="flex items-center gap-4 rounded-xl border border-border p-5">
              <d.icon className="text-primary shrink-0" size={24} aria-hidden="true" />
              <div>
                <dt className="text-muted-foreground">{d.label}</dt>
                <dd className="font-semibold">{d.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="What You Get" muted narrow>
        <CheckList items={["A working AI agent that you build yourself", "Complete code and templates", "Access to the recording", "A certificate of participation"]} />
        <div className="mt-10">
          <Register label="Middle" over={over} />
        </div>
      </Section>

      <Section title="Who It's For" narrow>
        <CheckList items={["Students curious about AI", "Freshers building a portfolio", "Working professionals who want to use AI at work", "Business owners exploring automation"]} />
      </Section>

      <PageVideos />
      <TrustSignals />

      <Section title="Workshop Questions" muted narrow>
        <FaqList faqs={workshopFaqs} />
      </Section>

      <Section
        id="register"
        title={over ? "Hear About the Next Workshop" : "Register Your Interest"}
        subtitle={over ? "Send us your details and we will tell you about the next date." : "Send us your details and our team will help you complete your registration."}
      >
        <div className="max-w-xl mx-auto bg-card rounded-xl p-6 md:p-8 card-elevated">
          <EnquiryForm callback interest="workshop" topic={`${workshop.title}, 16 January 2027`} />
        </div>
      </Section>

      <Section title="Keep Learning After the Workshop" muted>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["ai-machine-learning", "python-programming", "data-science"].map((slug) => {
            const c = findCourse(slug)!;
            return <LinkCard key={slug} to={`/courses/${slug}`} icon={c.icon} title={`${c.short} Course`} desc={c.desc} action="See the course" />;
          })}
        </div>
        <div className="mt-12">
          <Register label="Bottom" over={over} />
        </div>
      </Section>
      <ShareButtons title={`${workshop.title}: live workshop by Aspireedge`} />
      <Byline />
    </>
  );
};

export default Workshop;
