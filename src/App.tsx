import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import SEO from "./components/SEO";
import {
  AboutPage, ContactPage, HomePage, NotFoundPage, ProductsPage, ProjectsPage,
  ServiceDetailPage, ServicesPage,
} from "./components/Sections";
import { siteConfig } from "./siteConfig";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function ServiceRoute() {
  const { slug = "" } = useParams();
  return <><SEO title={`${slug.replaceAll("-", " ")} services`} path={`/services/${slug}`} /><ServiceDetailPage slug={slug} /></>;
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
    <>
      <ScrollToTop />
      <OrganizationSchema />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<><SEO title="Technology, thoughtfully engineered" path="/" /><HomePage /></>} />
          <Route path="about" element={<><SEO title="About" path="/about" /><AboutPage /></>} />
          <Route path="services" element={<><SEO title="Services" path="/services" /><ServicesPage /></>} />
          <Route path="services/:slug" element={<ServiceRoute />} />
          <Route path="products" element={<><SEO title="Products" path="/products" /><ProductsPage /></>} />
          <Route path="products/:slug" element={<><SEO title="Product" path={window.location.pathname} /><NotFoundPage /></>} />
          <Route path="projects" element={<><SEO title="Projects" path="/projects" /><ProjectsPage /></>} />
          <Route path="projects/:slug" element={<><SEO title="Project" path={window.location.pathname} /><NotFoundPage /></>} />
          <Route path="contact" element={<><SEO title="Contact" path="/contact" /><ContactPage /></>} />
          <Route path="404" element={<><SEO title="Page not found" path="/404" /><NotFoundPage /></>} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </>
  );
}
