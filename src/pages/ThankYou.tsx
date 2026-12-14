import { Link } from "react-router-dom";
import { PageHero, Section } from "@/components/PageParts";
import { FollowUs } from "@/components/Social";
import { Button } from "@/components/ui/button";
import { brand, known, office, workshop } from "@/data/site-facts";

/** Shown after a form is sent. Count visits to this page as conversions. */
const ThankYou = () => (
  <>
    <PageHero title="Thank You for Contacting Aspireedge" lead="We have received your message, and our team will get back to you." current="Thank you">
      <Button asChild variant="hero" size="lg">
        <Link to="/courses">Explore our courses</Link>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <Link to={workshop.path}>See the AI Agent workshop</Link>
      </Button>
    </PageHero>
    <Section title="What Happens Next" narrow>
      <p className="text-center text-lg text-muted-foreground leading-relaxed">
        Someone from our Bhubaneswar team will reply using the details you gave us. If it is urgent, call or WhatsApp{" "}
        <a href={`tel:${brand.phoneE164}`} className="text-primary underline underline-offset-4">{brand.phone}</a>.
      </p>
      {known(office.googleReviewUrl) && (
        <p className="text-center mt-8">
          Already studied with us?{" "}
          <a href={known(office.googleReviewUrl)} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
            Review us on Google
          </a>
        </p>
      )}
    </Section>
    <FollowUs />
  </>
);

export default ThankYou;
