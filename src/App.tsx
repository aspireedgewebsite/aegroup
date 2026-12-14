import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Motion from "./components/Motion";
import Navbar from "./components/Navbar";
import PageMeta from "./components/PageMeta";
import ScrollToTop from "./components/ScrollToTop";
import { AnalyticsChoice, MobileBar } from "./components/SiteChrome";
import WhatsAppButton from "./components/WhatsAppButton";

// Each page is its own download. New page? Also add it to src/data/seo.ts.
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Courses = lazy(() => import("./pages/Courses"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const Internships = lazy(() => import("./pages/Internships"));
const InternshipDetail = lazy(() => import("./pages/InternshipDetail"));
const ITServices = lazy(() => import("./pages/ITServices"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Industries = lazy(() => import("./pages/Industries"));
const IndustryDetail = lazy(() => import("./pages/IndustryDetail"));
const Products = lazy(() => import("./pages/Products"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const Leadership = lazy(() => import("./pages/Leadership"));
const Certifications = lazy(() => import("./pages/Certifications"));
const Culture = lazy(() => import("./pages/Culture"));
const ThoughtLeadership = lazy(() => import("./pages/ThoughtLeadership"));
const Careers = lazy(() => import("./pages/Careers"));
const Workshop = lazy(() => import("./pages/Workshop"));
const Bhubaneswar = lazy(() => import("./pages/Bhubaneswar"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Videos = lazy(() => import("./pages/Videos"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:top-2 focus:left-2 focus:bg-white focus:px-4 focus:py-3 focus:rounded-md">
      Skip to content
    </a>
    <ScrollToTop />
    <PageMeta />
    <Navbar />
    <main id="main">
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/internships/:slug" element={<InternshipDetail />} />
          <Route path="/services" element={<ITServices />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<IndustryDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/thought-leadership" element={<ThoughtLeadership />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/workshops/build-your-first-ai-agent" element={<Workshop />} />
          <Route path="/bhubaneswar" element={<Bhubaneswar />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>
    <Footer />
    <Motion />
    <WhatsAppButton />
    <MobileBar />
    <AnalyticsChoice />
  </>
);

export default App;
