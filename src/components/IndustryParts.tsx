import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Waves } from "@/components/HeroParts";
import { Button } from "@/components/ui/button";
import { industryPhoto, type Industry } from "@/data/industries";
import { whatsappUrl } from "@/lib/links";

export const IndustryPhoto = ({ industry, priority, className = "" }: { industry: Industry; priority?: boolean; className?: string }) => (
  <img
    src={industryPhoto(industry.slug)}
    srcSet={`${industryPhoto(industry.slug, true)} 640w, ${industryPhoto(industry.slug)} 1200w`}
    sizes={priority ? "(min-width: 1024px) 560px, 92vw" : "(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"}
    alt={industry.photoAlt}
    width={1200}
    height={750}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    className={`w-full h-auto aspect-[8/5] object-cover ${className}`}
  />
);

/** Closing banner on the industry pages. */
export const ReadyToWork = ({ about }: { about?: string }) => (
  <section data-no-reveal className="sheet hero-gradient relative overflow-hidden px-4 pt-20 pb-28 text-center">
    <Waves />
    <h2 className="relative font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Work with Aspireedge?</h2>
    <p className="relative text-primary-foreground/85 text-lg mb-8 max-w-2xl mx-auto">
      Tell us about your business and the problem you want to solve. We will suggest a practical first step.
    </p>
    <div className="relative flex flex-wrap justify-center gap-4">
      <Button asChild variant="hero" size="lg">
        <Link to="/contact">
          Start a conversation <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <a href={whatsappUrl(about)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
      </Button>
    </div>
  </section>
);
