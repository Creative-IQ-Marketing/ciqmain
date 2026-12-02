import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import Header from "./components/landing/Header";
import Hero from "./components/landing/Hero";
import SEO from "./components/SEO";
import StructuredData from "./components/StructuredData";
import { NewsletterProvider } from "./context/NewsletterContext";
import { GuideGateProvider } from "./context/GuideGateContext";
import { initializeAnalytics } from "./services/analytics";
import { SITE_TOP_BANNER } from "./constants/siteBanner";
import { ACTIVE_EVENT } from "./data/activeEvent";
import ScrollProgress from "./components/layout/ScrollProgress";
import { scrollToSection } from "./utils/scrollToSection";
import { warmRoute } from "./utils/prefetchAssets";

const HomeBundles = lazy(() => import("./components/home/HomeBundles"));
// Events section is paused for the holidays. To turn it back on, uncomment
// this import and <EventsShowcase /> in HomePage below.
// const EventsShowcase = lazy(() => import("./components/home/EventsShowcase"));
const HolidaySpecial = lazy(() => import("./components/home/HolidaySpecial"));
const Clients = lazy(() => import("./components/landing/Clients"));
const About = lazy(() => import("./components/landing/About"));
const ServicesShowcase = lazy(
  () => import("./components/landing/ServicesShowcase"),
);
const Stats = lazy(() => import("./components/landing/Stats"));
const Testimonials = lazy(() => import("./components/landing/Testimonials"));
const Contact = lazy(() => import("./components/landing/Contact"));
const GuideStrip = lazy(() => import("./components/landing/GuideStrip"));
const NotifyStrip = lazy(() => import("./components/landing/NotifyStrip"));
const Footer = lazy(() => import("./components/landing/Footer"));
const VilmaIntro = lazy(() => import("./components/landing/VilmaIntro"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const BundlesPage = lazy(() => import("./pages/BundlesPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const BookPage = lazy(() => import("./pages/BookPage"));
const FreeSeoAuditPage = lazy(() => import("./pages/FreeSeoAuditPage"));
const AiSeoGuidePage = lazy(() => import("./pages/AiSeoGuidePage"));
const EventRsvpPage = lazy(() => import("./pages/EventRsvpPage"));
const BusinessUnpluggedPage = lazy(
  () => import("./pages/BusinessUnpluggedPage"),
);
const NewsletterPage = lazy(() => import("./pages/NewsletterPage"));
const PaymentFormPage = lazy(() => import("./pages/PaymentFormPage"));
const UnsubscribedPage = lazy(() => import("./pages/UnsubscribedPage"));
const TermsAndConditionsPage = lazy(
  () => import("./pages/TermsAndConditionsPage"),
);
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const SocialMediaFreeTrialPage = lazy(
  () => import("./pages/SocialMediaFreeTrialPage"),
);
const AboutCiqPage = lazy(() => import("./pages/AboutCiqPage"));
const AboutVilmaPage = lazy(() => import("./pages/AboutVilmaPage"));
const LocalAdsLabPage = lazy(() => import("./pages/LocalAdsLabPage"));
const WhatIsCrmPage = lazy(() => import("./pages/WhatIsCrmPage"));
const NewsletterPopup = lazy(() => import("./components/ui/NewsletterPopup"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const BlogIndexPage = lazy(() => import("./pages/BlogIndexPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));

function RouteFallback() {
  return <div className="min-h-[40vh] bg-white" aria-hidden />;
}

function Layout() {
  const { pathname } = useLocation();
  const [bannerPad, setBannerPad] = useState(() => {
    if (!SITE_TOP_BANNER.enabled) return false;
    try {
      return (
        sessionStorage.getItem(
          `ciq_site_banner_dismissed_${ACTIVE_EVENT?.id || "default"}`,
        ) !== "1"
      );
    } catch {
      return true;
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const onBanner = (e) => setBannerPad(Boolean(e.detail?.visible));
    window.addEventListener("ciq-site-banner", onBanner);
    return () => window.removeEventListener("ciq-site-banner", onBanner);
  }, []);

  useEffect(() => {
    const routes = [
      "/bundles",
      "/services",
      "/about/vilma",
      "/about/creativeiq",
      "/free-ai-seo-audit",
      "/ai-seo-guide",
      "/contact",
      "/book",
      "/blog",
    ];
    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => routes.forEach(warmRoute), {
            timeout: 2500,
          })
        : window.setTimeout(() => routes.forEach(warmRoute), 1800);
    return () => {
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idle);
      } else {
        window.clearTimeout(idle);
      }
    };
  }, []);

  return (
    <NewsletterProvider>
      <GuideGateProvider>
      <div
        className={`min-h-screen bg-white${
          bannerPad
            ? " pb-[calc(var(--site-mobile-banner-height)+env(safe-area-inset-bottom,0px))] lg:pb-0"
            : ""
        }`}
      >
        <ScrollProgress />
        <Header />
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
        <Suspense fallback={null}>
          <NotifyStrip />
          <GuideStrip />
          <Footer />
        </Suspense>
        <Suspense fallback={null}>
          <NewsletterPopup />
        </Suspense>
      </div>
      </GuideGateProvider>
    </NewsletterProvider>
  );
}

function HomePage() {
  const { hash } = useLocation();
  // Holiday special shows Dec 1 - Jan 6; index.html sets the flag before paint.
  const [holidaySeason] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.dataset.season === "holiday",
  );

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = window.setTimeout(() => scrollToSection(id), 300);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <SEO
        title="CreativeIQ | AI Digital Marketing Agency San Antonio"
        description="AI-ready SEO, social, websites, and CRM systems that convert. CreativeIQ helps brands rank, get recommended by AI platforms, and turn traffic into revenue."
        keywords="AI SEO agency San Antonio, digital marketing San Antonio, GEO optimization, ChatGPT SEO, website development, CRM automation, social media marketing, CreativeIQ"
        canonical="https://creativeiqmarketing.com/"
      />
      <StructuredData />
      <Hero />
      <Suspense fallback={null}>
        {holidaySeason ? <HolidaySpecial /> : null}
        {/* Paused for the holidays; uncomment (and its import above) to turn it back on. */}
        {/* <EventsShowcase /> */}
        <Clients />
        <ServicesShowcase />
        <HomeBundles />
        <Stats />
        <Testimonials />
        <VilmaIntro />
        <About />
        <Contact />
      </Suspense>
    </>
  );
}

function App() {
  useEffect(() => {
    initializeAnalytics();
    document.dispatchEvent(new Event("prerender-ready"));
  }, []);

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/free-ai-seo-audit" element={<FreeSeoAuditPage />} />
          <Route path="/ai-seo-guide" element={<AiSeoGuidePage />} />
          <Route path="/bundles" element={<BundlesPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/what-is-crm" element={<WhatIsCrmPage />} />
          <Route path="/about/creativeiq" element={<AboutCiqPage />} />
          <Route path="/about/vilma" element={<AboutVilmaPage />} />
          <Route path="/partners/local-ads-lab" element={<LocalAdsLabPage />} />
          <Route
            path="/social-media-free-trial"
            element={<SocialMediaFreeTrialPage />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route
            path="/newsletter/unsubscribed"
            element={<UnsubscribedPage />}
          />
          <Route path="/terms" element={<TermsAndConditionsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/newsletter" element={<NewsletterPage />} />
        <Route path="/paymentform" element={<PaymentFormPage />} />
        <Route path="/carshow" element={<EventRsvpPage />} />
        <Route path="/showandshine" element={<EventRsvpPage />} />
        <Route path="/lets-connect" element={<EventRsvpPage />} />
        <Route path="/live-music" element={<EventRsvpPage />} />
        <Route path="/business-unplugged" element={<BusinessUnpluggedPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
