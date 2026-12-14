import { useState } from "react";
import { Link } from "react-router-dom";
import { CertificationCard, CertificationWindow, useLogosEarly } from "@/components/Certifications";
import { ReadyToWork } from "@/components/IndustryParts";
import { Byline, PageHero, Section } from "@/components/PageParts";
import { Button } from "@/components/ui/button";
import { certificationGroups, type Certification } from "@/data/certifications";

const Certifications = () => {
  const [picked, setPicked] = useState<Certification | null>(null);
  const early = useLogosEarly();
  return (
    <>
      <PageHero
        title="Aspireedge Certifications and Registrations"
        lead="Our registrations, approvals and memberships, with a plain explanation of each one."
        parents={[{ name: "About", path: "/about" }]}
        current="Certifications"
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact">Ask for a document</Link>
        </Button>
      </PageHero>

      <Section>
        <nav aria-label="Groups">
          <ul className="flex flex-wrap justify-center gap-3">
            {certificationGroups.map((g) => (
              <li key={g.slug}>
                <a href={`#${g.slug}`} className="inline-flex items-center gap-2 min-h-12 px-5 rounded-full border border-border bg-card font-medium hover:border-primary hover:text-primary transition-colors">
                  {g.title} <span className="text-muted-foreground">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {certificationGroups.map((g, i) => (
        <Section key={g.slug} id={g.slug} title={g.title} subtitle={g.text} muted={i % 2 === 0}>
          <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {g.items.map((item) => (
              <li key={item.name}>
                <CertificationCard item={item} early={early} onOpen={() => setPicked(item)} />
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Byline />
      <ReadyToWork />
      <CertificationWindow item={picked} onClose={() => setPicked(null)} />
    </>
  );
};

export default Certifications;
