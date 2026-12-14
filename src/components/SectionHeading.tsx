interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeading = ({ title, subtitle, centered = true }: SectionHeadingProps) => (
  <div className={`mb-12 ${centered ? "text-center" : ""}`}>
    <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">{title}</h2>
    {subtitle && <p className={`text-muted-foreground text-lg max-w-2xl ${centered ? "mx-auto" : ""}`}>{subtitle}</p>}
    <div className={`w-16 h-1 brand-gradient rounded-full mt-4 ${centered ? "mx-auto" : ""}`} aria-hidden="true" />
  </div>
);

export default SectionHeading;
