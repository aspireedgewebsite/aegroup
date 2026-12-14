import SectionHeading from "@/components/SectionHeading";
import SolutionsList from "@/components/SolutionsList";

const ITServices = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="hero-gradient section-padding">
        <div className="container mx-auto text-center">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Technical Services
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Professional technology solutions tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* All technical services in one list */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading
            title="Our Services"
            subtitle="AI, data, software and web solutions — from strategy to production, built around your business."
          />
          <SolutionsList />
        </div>
      </section>
    </div>
  );
};

export default ITServices;
