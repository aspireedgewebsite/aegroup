import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { Byline, Nap, PageHero, Section, TodoNote } from "@/components/PageParts";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { coreFaqs } from "@/data/faqs";
import { brand, known, office } from "@/data/site-facts";
import { whatsappUrl } from "@/lib/links";

const CITY_MAP = "https://www.google.com/maps?q=Bhubaneswar,+Odisha,+India&z=12&output=embed";
const iconBox = "w-12 h-12 rounded-lg brand-gradient shadow-md flex items-center justify-center shrink-0 text-white";

/** The map is only downloaded when someone asks for it. */
const MapOnClick = () => {
  const [open, setOpen] = useState(false);
  const exact = known(office.mapEmbedUrl);
  return (
    <div className="rounded-xl overflow-hidden border border-border bg-muted h-[300px]">
      {open ? (
        <iframe
          title={exact ? "Map of the Aspireedge office" : "Map of Bhubaneswar, Odisha"}
          src={exact ?? CITY_MAP}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="h-full flex flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin size={32} className="text-primary" aria-hidden="true" />
          <Button type="button" onClick={() => setOpen(true)}>
            {exact ? "Show our office on the map" : "Show Bhubaneswar on the map"}
          </Button>
        </div>
      )}
    </div>
  );
};

const Contact = () => (
  <>
    <PageHero
      title="Contact Aspireedge in Bhubaneswar"
      lead="Ask about a course, internship, service or the AI workshop. Students, parents and businesses are all welcome."
      current="Contact"
    >
      <Button asChild variant="hero" size="lg">
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={20} /> Message us on WhatsApp
        </a>
      </Button>
      <Button asChild variant="hero-outline" size="lg">
        <a href={`tel:${brand.phoneE164}`}>Call {brand.phone}</a>
      </Button>
    </PageHero>

    <Section>
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <SectionHeading title="Send a Message" centered={false} />
          <EnquiryForm />
        </div>
        <div>
          <SectionHeading title="Get in Touch" centered={false} />
          <ul className="space-y-6 mb-8">
            <li className="flex items-center gap-4">
              <span className={iconBox}><Mail size={22} aria-hidden="true" /></span>
              <div>
                <h3 className="font-medium">Email</h3>
                <a href={`mailto:${brand.email}`} className="text-muted-foreground hover:text-primary break-all">{brand.email}</a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className={iconBox}><Phone size={22} aria-hidden="true" /></span>
              <div>
                <h3 className="font-medium">Phone and WhatsApp</h3>
                <a href={`tel:${brand.phoneE164}`} className="text-muted-foreground hover:text-primary">{brand.phone}</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className={iconBox}><MapPin size={22} aria-hidden="true" /></span>
              <div>
                <h3 className="font-medium">Address</h3>
                <Nap className="text-muted-foreground" />
                {known(office.openingHours) && <p className="text-muted-foreground mt-2">Open: {known(office.openingHours)!.join(", ")}</p>}
                <TodoNote of={office.openingHours} />
              </div>
            </li>
          </ul>
          <MapOnClick />
          <div className="flex flex-wrap gap-4 mt-6">
            {known(office.directionsUrl) && (
              <Button asChild variant="outline">
                <a href={known(office.directionsUrl)} target="_blank" rel="noopener noreferrer">Get directions to Aspireedge</a>
              </Button>
            )}
            {known(office.googleReviewUrl) && (
              <Button asChild variant="outline">
                <a href={known(office.googleReviewUrl)} target="_blank" rel="noopener noreferrer">Review us on Google</a>
              </Button>
            )}
          </div>
          <TodoNote of={office.mapEmbedUrl} /> <TodoNote of={office.directionsUrl} /> <TodoNote of={office.googleReviewUrl} />
        </div>
      </div>
    </Section>

    <Section title="Before You Contact Us" muted narrow>
      <FaqList faqs={[coreFaqs.contact, coreFaqs.where]} />
    </Section>
    <Byline />
  </>
);

export default Contact;
