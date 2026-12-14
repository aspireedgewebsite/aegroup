import type { Course } from "./courses";
import type { Service } from "./services";

export interface Faq {
  q: string;
  /** 40 to 60 words, starting with the direct answer (checked by src/test/seo.test.ts). */
  a: string;
}

export const coreFaqs = {
  what: {
    q: "What is Aspireedge?",
    a: "Aspireedge, sometimes written Aspire Edge or AspireEdge, is an EdTech and technology services company in Bhubaneswar, Odisha, India. Its legal name is Aspireedge Private Limited. It builds AI, data, software and web solutions for businesses through Aspireedge Technical, and runs courses and internships through Aspireedge Learning.",
  },
  where: {
    q: "Where is Aspireedge located?",
    a: "Aspireedge is located at 2nd Floor, Tower-A, Odisha Startup Incubation Centre (O-Hub), SEZ Road, Chandaka Industrial Estate, Patharagadia, Bhubaneswar, Odisha 751024, India. The office is open Monday to Friday, 9:00 AM to 6:00 PM. Call or WhatsApp +91 7205729525 before you visit, so the right person is available.",
  },
  bhubaneswar: {
    q: "Is Aspireedge in Bhubaneswar?",
    a: "Yes. Aspireedge Private Limited is based in Bhubaneswar, Odisha, India, and its website is aspireedgegroup.com. Some companies elsewhere use similar names, so check for Bhubaneswar, Odisha and this website address when you search. Our official email is connect@aspireedgegroup.com and our phone number is +91 7205729525.",
  },
  services: {
    q: "What IT services does Aspireedge provide?",
    a: "Aspireedge provides GenAI and agentic AI solutions, data science and machine learning, data engineering and BI, software development and cloud solutions, website development and maintenance, UI/UX design, e-commerce stores, portfolio and business websites, and technology strategy and consulting. Every project starts with a conversation about your goals, followed by an agreed plan.",
  },
  courses: {
    q: "What courses does Aspireedge offer?",
    a: "Aspireedge offers 17 courses: AI & ML, Data Science, Data Analytics, Python Programming, Full Stack Python, Full Stack Java, MERN Stack, Cybersecurity, Cloud Computing & DevOps, Digital Marketing, Business Analytics, Financial Modelling & Analysis, Human Resource Management, UI/UX Design, AutoCAD, Internet of Things, and Hybrid Electric Vehicle Technology.",
  },
  internships: {
    q: "Does Aspireedge provide internships with certificates?",
    a: "Yes. Aspireedge offers internships with a certificate in seven areas: Full Stack Development, Data Science, AI & ML, Digital Marketing, UI/UX Design, Cloud & DevOps and Cyber Security. Interns work on real projects with mentorship, with remote and hybrid options and placement assistance. You can apply online through our learning platform.",
  },
  placement: {
    q: "Does Aspireedge offer placement assistance?",
    a: "Yes. Aspireedge offers placement assistance to its interns, alongside real projects, mentorship and a certificate. Assistance means support with your job search. It is not a guarantee of a job, because hiring decisions are made by employers. Ask our team what the support includes for the programme that you are interested in.",
  },
  workshop: {
    q: "What is the AI Agent workshop and how much does it cost?",
    a: "It is a hands-on live workshop called Build Your First AI Agent from Scratch, and it costs ₹99. It runs on Saturday, 16 January 2027, from 3:00 to 6:00 PM IST on Zoom or Google Meet. You get a working AI agent, complete code and templates, recording access and a certificate of participation.",
  },
  online: {
    q: "Does Aspireedge offer online courses?",
    a: "Yes. Aspireedge courses run through our online learning platform at lms.aspireedgegroup.com, where you register, open your course materials and complete your modules. This means you can learn from Bhubaneswar, elsewhere in Odisha or anywhere in India. Contact us to ask about the current batch, timings and mode for a particular course.",
  },
  enroll: {
    q: "How do I enroll in an Aspireedge course?",
    a: "Enroll in five steps. First, register on lms.aspireedgegroup.com. Second, wait for our team to approve your application. Third, open your course materials. Fourth, work through the modules and hands-on projects. Fifth, receive your certificate when you complete the course. If you need help choosing a course, message us on WhatsApp first.",
  },
  contact: {
    q: "How do I contact Aspireedge?",
    a: "Call or WhatsApp +91 7205729525, or email connect@aspireedgegroup.com. You can also use the form on our Contact page and choose whether you are asking about a service, a course, an internship or the workshop. Include your name and phone number so that the right person in our Bhubaneswar team can get back to you.",
  },
} satisfies Record<string, Faq>;

export const allFaqs: Faq[] = Object.values(coreFaqs);
export const homeFaqs: Faq[] = [coreFaqs.what, coreFaqs.services, coreFaqs.courses, coreFaqs.internships, coreFaqs.workshop, coreFaqs.enroll];

export const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

export const countWords = (s: string) => s.trim().split(/\s+/).length;

/** Adds the next sentences until the answer reaches 40 words. */
const atLeast40 = (base: string, ...extra: string[]) =>
  extra.reduce((text, s) => (countWords(text) >= 40 ? text : `${text} ${s}`), base);

export const courseFaqs = (c: Course): Faq[] => [
  {
    q: `What will I learn in the ${c.short} course?`,
    a: atLeast40(
      `You will learn about ${list(c.topics.map(([name]) => name))}. ${c.about}`,
      "You practise on hands-on projects as you work through the modules.",
      "You receive a certificate when you complete the course.",
      "The full syllabus is on our learning platform.",
    ),
  },
  {
    q: `Who is the ${c.short} course for?`,
    a: atLeast40(
      `The ${c.short} course suits ${list(c.audience.map((a) => a[0].toLowerCase() + a.slice(1)))}.`,
      `People with these skills work in roles such as ${list(c.roles)}.`,
      "If you are not sure that it fits your background, message us on WhatsApp before you register.",
    ),
  },
  {
    q: `How do I join the ${c.short} course in Bhubaneswar or online?`,
    a: `Register on the Aspireedge learning platform at lms.aspireedgegroup.com, and our team will review your application. Once approved, you can open the ${c.short} course materials online. The duration, fees and syllabus are listed on the same platform. If you have a question before you enroll, call or WhatsApp +91 7205729525.`,
  },
];

export const serviceFaqs = (s: Service): Faq[] => [
  { q: s.faq[0], a: s.faq[1] },
  {
    q: `How is the cost of ${s.title} decided?`,
    a: "The cost depends on the scope, so we do not publish a fixed price. After a short conversation about your goals, we agree the deliverables, timeline and cost in writing before any work starts. To get a quote, use the form on this page or call or WhatsApp +91 7205729525 with a brief description.",
  },
];

export const workshopFaqs: Faq[] = [
  coreFaqs.workshop,
  {
    q: "Who should join the AI Agent workshop?",
    a: "The workshop is for students, freshers, working professionals and business owners who want to understand AI agents by building one. You follow along live with an expert data scientist trainer, step by step, over three hours. If you are unsure whether it suits your experience, message us on WhatsApp before you register.",
  },
  {
    q: "Will I get a recording and a certificate?",
    a: "Yes. The ₹99 fee includes access to the workshop recording, so you can repeat any step at your own pace, along with the complete code and templates used in the session. You also receive a certificate of participation from Aspireedge, Bhubaneswar. The live session is three hours long and includes a hands-on build.",
  },
];
