/**
 * Registrations, certifications and memberships of Aspireedge, as listed by the company.
 * List only what you hold a certificate, licence or letter for: visitors and authorities can check these.
 *
 * To remove one, delete its line. To show an official logo, save it in public/images/certifications/
 * and add logo: "/images/certifications/<file>" (only logos whose rules let you use them).
 * To show a certificate number, add number: "...".
 */
export interface Certification {
  name: string;
  /** Short letters on the badge when there is no logo. */
  mark: string;
  /** What it is and why a company needs it. */
  why: string;
  /** What it lets Aspireedge do for clients and learners. */
  use: string;
  logo?: string;
  number?: string;
}
export interface CertificationGroup {
  slug: string;
  title: string;
  text: string;
  items: Certification[];
}

const c = (name: string, mark: string, why: string, use: string, more: Pick<Certification, "logo" | "number"> = {}): Certification => ({
  name, mark, why, use, ...more,
});

export const certificationGroups: CertificationGroup[] = [
  {
    slug: "company", title: "Company and Startup", text: "The registrations behind a properly run Indian company.",
    items: [
      c("MCA Registration", "MCA", "The Ministry of Corporate Affairs registers every company in India. It proves that Aspireedge Private Limited is a legal company.", "We can sign contracts, issue invoices and be checked by anyone in the public company records."),
      c("Udyam MSME", "MSME", "Udyam is the official registration for micro, small and medium enterprises in India.", "We can take part in MSME schemes and in tenders that keep a share for small businesses."),
      c("Startup India (DPIIT)", "DPIIT", "DPIIT recognition is given by the Government of India to young companies that work on new or better products.", "We can use startup schemes, simpler compliance and startup relaxations in public tenders."),
      c("Section 80-IAC Approval", "80-IAC", "This approval gives an eligible recognised startup an income tax holiday for a limited number of years.", "We can put more of what we earn back into products, people and training."),
      c("GST", "GST", "Goods and Services Tax registration is needed to charge and pay GST in India.", "We give proper tax invoices, so business clients can claim input tax credit where the rules allow it."),
      c("EPFO", "EPFO", "The Employees' Provident Fund Organisation manages retirement savings for employees in India.", "Our employees' provident fund can be paid as the law requires, which many clients check before they sign."),
      c("ESIC", "ESIC", "The Employees' State Insurance Corporation gives medical and social security cover to eligible employees.", "Eligible team members get health and social security cover, and clients get a compliant supplier."),
      c("National Career Service Employer", "NCS", "National Career Service is the Government of India's job portal. Employers register to post jobs on it.", "We can post openings where job seekers across India already search."),
      c("STPI Registration", "STPI", "Software Technology Parks of India supports software companies and the export of software and IT services.", "We can deliver software work to clients abroad through the proper process."),
      c("Software Export Registration", "EXP", "Companies that sell software services abroad register and declare their exports.", "We can work with international clients and receive payments correctly."),
      c("IEC", "IEC", "The Importer Exporter Code is issued by the Directorate General of Foreign Trade and is needed for international trade.", "We can serve clients outside India and use export schemes where we are eligible."),
      c("RCMC", "RCMC", "A Registration Cum Membership Certificate shows membership of an export promotion council.", "We can use export benefits, trade events and support from the council."),
      c("MSME ZED", "ZED", "Zero Defect Zero Effect is an MSME scheme for better quality with less harm to the environment.", "We review how we work and reduce mistakes before they reach a client."),
      c("MSME Lean", "LEAN", "The MSME Lean scheme teaches small businesses to remove waste from their processes.", "We can deliver projects with fewer delays and less repeated work."),
    ],
  },
  {
    slug: "odisha", title: "Odisha", text: "Registrations and programmes in our home state.",
    items: [
      c("Startup Odisha", "ODISHA", "Startup Odisha is the state government's programme for recognised startups.", "We can use state support, mentoring and the startup network in Odisha."),
      c("O-HUB Incubation", "O-HUB", "O-Hub is the startup incubation centre in Bhubaneswar, where our office is.", "We work next to other startups, with access to mentors, events and shared facilities."),
      c("OCAC Empanelment", "OCAC", "Odisha Computer Application Centre is the state's technical agency for IT projects.", "We can be considered for IT work of departments in Odisha."),
      c("Odisha e-Procurement", "e-PROC", "This is the state's online portal for public tenders.", "We can submit bids for state projects online."),
      c("State Vendor Empanelment", "VENDOR", "Empanelment places a supplier on a list that state bodies can buy from.", "State organisations can reach us through their approved supplier lists."),
      c("Odisha Skill Development Authority", "OSDA", "OSDA leads skill training for young people in Odisha.", "We can support training that connects learners in Odisha with the skills employers ask for."),
      c("Municipal Trade Licence", "TRADE", "The local municipal body gives this licence to run a business at an address.", "Clients and learners can visit an office that is licensed to operate."),
      c("Labour Department Registration", "LABOUR", "The state labour department registers workplaces and their working conditions.", "Our team works under registered terms for hours, leave and pay."),
      c("Odisha IT Policy Benefits", "IT", "The state's IT policy offers support to technology companies that work in Odisha.", "We can invest more in our technology team in Bhubaneswar."),
      c("Odisha Startup Policy Benefits", "STARTUP", "The state's startup policy offers support to recognised startups.", "We can develop and test new products with support from the state."),
      c("Odisha MSME Policy Benefits", "MSME-O", "The state's MSME policy helps small businesses to grow.", "We can add people and equipment as our projects grow."),
    ],
  },
  {
    slug: "learning", title: "Education and Skills", text: "Approvals, partners and portals for training and internships.",
    items: [
      c("AICTE", "AICTE", "The All India Council for Technical Education is the national body for technical education.", "Colleges and students can match our programmes with technical education in India."),
      c("AICTE Internship Portal", "INTERN", "This national portal connects students with registered internship providers.", "Students can find and apply for our internships through a portal their college knows."),
      c("AICTE NEAT", "NEAT", "The National Educational Alliance for Technology brings education technology products to students.", "We can offer learning technology to students through colleges."),
      c("NSDC Training Partner", "NSDC", "The National Skill Development Corporation works with training partners across India.", "We can run training that follows national skill standards."),
      c("Skill India Digital Hub", "SIDH", "This is the Government of India's online platform for skills, courses and jobs.", "Learners can find skill courses and keep their learning records in one place."),
      c("NIELIT Accreditation", "NIELIT", "The National Institute of Electronics and Information Technology accredits centres for its IT courses.", "We can prepare learners for recognised IT courses and exams."),
      c("IT-ITeS SSC NASSCOM", "SSC", "The IT-ITeS Sector Skills Council sets job standards for the IT industry.", "We can match course content with the job roles that IT companies hire for."),
      c("FutureSkills Prime", "FSP", "FutureSkills Prime is a digital skills programme by MeitY and NASSCOM.", "Learners can build skills in AI, data, cloud and cybersecurity."),
      c("STPI Skillup", "SKILLUP", "Skillup is linked to Software Technology Parks of India and focuses on technology skills.", "We can train learners in the skills that software companies need."),
      c("PMKVY", "PMKVY", "Pradhan Mantri Kaushal Vikas Yojana is the national scheme for short skill training.", "Eligible learners can get skill training under a government scheme."),
      c("NCVET Awarding Body", "NCVET", "The National Council for Vocational Education and Training recognises bodies that award vocational qualifications.", "Learners can work towards qualifications inside the national skills framework."),
      c("NCVET Assessment Agency", "ASSESS", "NCVET also recognises agencies that test and assess learners.", "Skills can be tested in a fair and standard way."),
      c("NAPS", "NAPS", "The National Apprenticeship Promotion Scheme supports companies that train apprentices.", "We can offer paid, on-the-job training to apprentices."),
      c("NATS", "NATS", "The National Apprenticeship Training Scheme places graduates and diploma holders in companies.", "New graduates can get practical training with our team."),
      c("ISTE Membership", "ISTE", "The Indian Society for Technical Education is a national society for technical teachers and institutes.", "We can share ideas and events with engineering colleges."),
      c("IEEE Educational Partnerships", "IEEE", "IEEE is a worldwide professional organisation for engineering and technology.", "Learners can get closer to current research, talks and technical communities."),
    ],
  },
  {
    slug: "quality", title: "Quality and Security", text: "How we manage quality, information and AI.",
    items: [
      c("ISO 9001", "9001", "ISO 9001 is the international standard for quality management.", "You get a planned process: clear requirements, checks at every stage and steady improvement."),
      c("ISO 27001", "27001", "ISO/IEC 27001 is the international standard for information security management.", "We handle your data with defined access, risk checks and a plan for incidents."),
      c("ISO 42001", "42001", "ISO/IEC 42001 is the international standard for managing artificial intelligence responsibly.", "We build AI with attention to risk, human checks and clear responsibility."),
      c("ISO 20000", "20000", "ISO/IEC 20000 is the international standard for IT service management.", "After launch, your requests and problems follow a clear support process."),
      c("Cloud Security", "CLOUD", "Cloud systems need correct access rights, encryption and backups to stay safe.", "We set up cloud projects with access control, backups and monitoring."),
      c("Network Security", "NETWORK", "A network must stop unwanted traffic and show unusual activity.", "We plan networks with firewalls, separate zones and activity records."),
      c("API Security", "API", "APIs connect systems, so an open one can expose data.", "We protect APIs with sign-in, limits and checks on every request."),
      c("Third-Party Security", "3RD", "Outside tools and suppliers can bring risk into a project.", "We review the outside services and packages that a project uses."),
    ],
  },
  {
    slug: "supply", title: "Government and Enterprise Supply", text: "Where public bodies and large companies can buy from us.",
    items: [
      c("GeM Seller", "GeM", "Government e-Marketplace is the national portal where government buyers purchase goods and services.", "Government departments can find us and order our services online."),
      c("NSIC", "NSIC", "The National Small Industries Corporation supports small businesses with marketing, finance and technology.", "We can use NSIC support to take part in larger projects."),
      c("NSIC Single Point Registration", "SPRS", "This registration helps small businesses take part in government purchases.", "We can use the tender benefits for registered small businesses, such as relief on deposits where allowed."),
      c("NICSI", "NICSI", "National Informatics Centre Services Inc. supplies IT services to government departments.", "We can be considered for central government IT work."),
      c("RailTel", "RAILTEL", "RailTel is a public sector telecom and IT company under the Ministry of Railways.", "We can work on technology projects as a partner or supplier."),
      c("IREPS", "IREPS", "The Indian Railways E-Procurement System is the railways' online portal for tenders.", "We can bid for railway technology and service tenders."),
      c("D-U-N-S Number", "D-U-N-S", "This number from Dun & Bradstreet identifies a business around the world.", "International clients and app stores can check our company quickly."),
    ],
  },
  {
    slug: "trademarks", title: "Trademarks", text: "The classes that protect the Aspireedge name and logo.",
    items: [
      c("Aspireedge Trademark Class 9", "TM 9", "Class 9 covers software and digital products.", "Our software products can carry the Aspireedge name."),
      c("Aspireedge Trademark Class 35", "TM 35", "Class 35 covers advertising and business services.", "Our marketing and business services can carry the Aspireedge name."),
      c("Aspireedge Trademark Class 41", "TM 41", "Class 41 covers education and training.", "You can tell real Aspireedge courses and certificates from copies."),
      c("Aspireedge Trademark Class 42", "TM 42", "Class 42 covers software development and technology services.", "Our technical services can carry the Aspireedge name."),
      c("Aspireedge Logo Trademark", "LOGO", "This protects the Aspireedge logo itself.", "When you see the logo, you know that the work comes from us.", { logo: "/images/aspireedge-logo-320.webp" }),
    ],
  },
];

export const certifications = certificationGroups.flatMap((g) => g.items);
