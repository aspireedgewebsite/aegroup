interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  onDark?: boolean;
}

const SectionHeading = ({ title, subtitle, centered = true, onDark }: SectionHeadingProps) => (
  <div className={`mb-12 ${centered ? "text-center" : ""}`}>
    <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-3 ${onDark ? "" : "text-foreground"}`}>{title}</h2>
    {subtitle && <p className={`${onDark ? "text-primary-foreground/85" : "text-muted-foreground"} text-lg max-w-2xl ${centered ? "mx-auto" : ""}`}>{subtitle}</p>}
    <div className={`heading-line w-16 h-1 brand-gradient rounded-full mt-4 ${centered ? "mx-auto" : ""}`} aria-hidden="true" />
  </div>
);

export default SectionHeading;
