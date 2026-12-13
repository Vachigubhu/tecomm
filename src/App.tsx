import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import StudioHome from "./components/studio/StudioHome";
import SEO from "./components/SEO";
import {
  AboutPage, ContactPage, KubatanaProjectPage, NotFoundPage, ProductsPage, ProjectsPage,
  ServiceDetailPage, ServicesPage,
} from "./components/Sections";
import { siteConfig } from "./siteConfig";
import { kubatanaPath, kubatanaProject } from "./data/projects";
import { services } from "./data/services";

const SmoothScroll = lazy(() => import("./components/motion/SmoothScroll"));


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function ServiceRoute() {
  const { slug = "" } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <Navigate to="/404" replace />;
  return <><SEO title={service.title} description={service.summary} path={`/services/${slug}`} /><ServiceDetailPage slug={slug} /></>;
}

function OrganizationSchema() {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteConfig.name,
      url: siteConfig.domain,
      email: siteConfig.email,
      description: siteConfig.description,
      areaServed: "Worldwide",
      knowsAbout: ["Technology strategy", "Cloud platforms", "Software engineering", "Security architecture", "Data architecture"],
    }) }} />
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <SmoothScroll />

      </Suspense>
      <ScrollToTop />
      <OrganizationSchema />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<><SEO title="Software engineering that moves businesses forward" path="/" /><StudioHome /></>} />
          <Route path="about" element={<><SEO title="About Our Software Engineering Team" description="Meet TEComm Architects and founder Trinity Chigubhu. Learn about our approach to software architecture, secure engineering and digital product development." path="/about" /><AboutPage /></>} />
          <Route path="services" element={<><SEO title="Services | Web Design, Cloud, AI & Software" description="Explore web design, software development, mobile apps, cloud platforms, cybersecurity and AI consultancy services from TEComm Architects." path="/services" /><ServicesPage /></>} />
          <Route path="services/:slug" element={<ServiceRoute />} />
          <Route path="products" element={<><SEO title="Digital Products & Technology Platforms" description="Discover the digital products and technology platforms being developed by TEComm Architects to support everyday business needs." path="/products" /><ProductsPage /></>} />
          <Route path="products/:slug" element={<Navigate to="/404" replace />} />
          <Route path="projects" element={<><SEO title="Projects & Software Engineering Work" description="Explore TEComm Architects projects, including the Kubatana Primary School website, and see how we build digital experiences for real needs." path="/projects" /><ProjectsPage /></>} />
          <Route path={kubatanaPath} element={<><SEO title={`${kubatanaProject.name} Web Platform`} description={kubatanaProject.summary} path={kubatanaPath} /><KubatanaProjectPage /></>} />
          <Route path="projects/:slug" element={<Navigate to="/404" replace />} />
          <Route path="contact" element={<><SEO title="Contact | Start a Software Project" description="Contact TEComm Architects to discuss your website, mobile app, cloud infrastructure or AI project and tell us what you want to build." path="/contact" /><ContactPage /></>} />
          <Route path="404" element={<><SEO title="Page Not Found" description="This page could not be found. Explore TEComm Architects services and projects, or contact us to discuss your software needs." path="/404" /><NotFoundPage /></>} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}

