import type { ReactNode } from "react";
import { PageHero } from "@/components/PageParts";
import { CONTENT_UPDATED, formatDate } from "@/lib/links";

/** Shared layout for the Privacy Policy and Terms & Conditions pages. */
const LegalPage = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <PageHero
      title={`Aspireedge ${title}`}
      lead={<>Last updated: <time dateTime={CONTENT_UPDATED}>{formatDate(CONTENT_UPDATED)}</time></>}
      current={title}
    />
    <section className="sheet section-padding bg-background">
      <div className="container mx-auto max-w-3xl px-0 rich-text space-y-8">{children}</div>
    </section>
  </>
);

export default LegalPage;
