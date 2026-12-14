/** Photos for the inner pages, with the text that describes them. Sources and licences: reports/photo-credits.md. */
const photos = {
  robot: "A white robot with large eyes, looking up",
  dashboard: "A laptop showing a dashboard with charts",
  analytics: "A line graph and a pie chart on a laptop screen",
  "data-centre": "A large data centre seen from above",
  typing: "Hands typing on a laptop",
  "online-shop": "An online shop on a laptop screen",
  wireframes: "A designer drawing a page layout on paper",
  desk: "A laptop, a phone and a notebook on a desk",
  "office-desk": "A bright desk with a laptop, a lamp and books",
  workspace: "A laptop, coffee and pencils on a wooden table",
  meeting: "Two people discussing charts on a laptop",
  padlock: "A closed padlock on a door",
  blueprint: "A blueprint drawing of a tall building",
  circuit: "Chips on a blue circuit board",
  "electric-car": "An electric car being charged",
  code: "Program code on a computer monitor",
  marketing: "A laptop with many charts on a desk",
  study: "Students studying in a library",
} as const;
export type Photo = keyof typeof photos;

/** Photos that the industry pages use too. */
const shared: Partial<Record<Photo, string>> = { code: "ai", marketing: "marketing", study: "education" };

export const photoFile = (photo: Photo) => (shared[photo] ? `/images/industries/${shared[photo]}` : `/images/photos/${photo}`);
export const photoAlt = (photo: Photo): string => photos[photo];
export const photoWidth = (photo: Photo) => (shared[photo] ? 1200 : 1080);

export const servicePhotos: Record<string, Photo> = {
  "genai-agentic-ai": "robot",
  "data-science-machine-learning": "analytics",
  "data-engineering-bi": "dashboard",
  "software-cloud": "data-centre",
  "website-development": "typing",
  "website-maintenance": "desk",
  "ui-ux-design": "wireframes",
  "e-commerce": "online-shop",
  "portfolio-websites": "workspace",
  "business-websites": "office-desk",
  "strategy-consulting": "meeting",
};

export const coursePhotos: Record<string, Photo> = {
  "ai-machine-learning": "robot",
  "data-science": "analytics",
  "data-analytics": "dashboard",
  "python-programming": "code",
  "full-stack-python": "typing",
  "full-stack-java": "code",
  "mern-stack": "typing",
  cybersecurity: "padlock",
  "human-resource-management": "meeting",
  "cloud-computing-devops": "data-centre",
  "digital-marketing": "marketing",
  "financial-modelling": "analytics",
  "business-analytics": "dashboard",
  "hybrid-electric-vehicle": "electric-car",
  "internet-of-things": "circuit",
  "ui-ux-design": "wireframes",
  autocad: "blueprint",
};

export const internshipPhotos: Record<string, Photo> = {
  "full-stack-development": "code",
  "data-science": "analytics",
  "ai-ml": "robot",
  "digital-marketing": "marketing",
  "ui-ux-design": "wireframes",
  "cloud-devops": "data-centre",
  "cyber-security": "padlock",
};
