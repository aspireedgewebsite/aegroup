interface LogoProps {
  className?: string;
  /** Empty when the logo is decoration or sits in a link that already has a name. */
  alt?: string;
  /** How wide the logo is shown, so the browser can pick the smallest file that is sharp enough. */
  sizes?: string;
  priority?: boolean;
}

const set = (ext: string) =>
  [160, 320, 640].map((w) => `/images/aspireedge-logo${w === 640 ? "" : `-${w}`}.${ext} ${w}w`).join(", ");

/** The Aspireedge logo as WebP, with PNG for old browsers. Files are made by scripts/make-images.mjs. */
const Logo = ({ className = "", alt = "Aspireedge", sizes = "160px", priority = false }: LogoProps) => (
  <picture>
    <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
    <img
      src="/images/aspireedge-logo.png"
      alt={alt}
      width={640}
      height={142}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      // React 18 passes this attribute through only in lower case
      {...(priority ? { fetchpriority: "high" } : {})}
    />
  </picture>
);

export default Logo;
