import { Link } from "react-router-dom";
import { Hammer } from "lucide-react";
import { Byline, PageHero, Section, TodoNote } from "@/components/PageParts";
import { FollowUs } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { moreProducts } from "@/data/site-facts";
import { whatsappUrl } from "@/lib/links";

const Products = () => (
  <>
    <PageHero
      title="Aspireedge Product - Coming Soon"
      lead="We are building our own product right now. Details will be here when it is ready."
      current="Product"
      interest="your upcoming product"
    >
      <Button asChild variant="hero" size="lg">
        <a href={whatsappUrl("your upcoming product. Please tell me when it is ready")} target="_blank" rel="noopener noreferrer">
          Tell me when it is ready
        </a>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to="/services">See our services</Link>
      </Button>
    </PageHero>

    <Section narrow>
      <div className="text-center">
        <span className="w-16 h-16 rounded-2xl brand-gradient shadow-md flex items-center justify-center mx-auto mb-6">
          <Hammer className="text-white" size={32} aria-hidden="true" />
        </span>
        <h2 className="font-heading text-3xl font-bold mb-4">In Development</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Alongside our work for clients, the Aspireedge team in Bhubaneswar is developing a product of its own. We will share what it
          does, who it is for and how to get it when it is ready to use.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mt-4">
          Need something built for your business now? Our{" "}
          <Link to="/services/software-cloud" className="text-primary underline underline-offset-4">software team</Link> can help.
        </p>
        <p className="mt-4"><TodoNote of={moreProducts} /></p>
      </div>
    </Section>
    <FollowUs />
    <Byline />
  </>
);

export default Products;
