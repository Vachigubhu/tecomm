import React from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { services } from "../data/services";
import ServiceCard from "./ServiceCard";
import { siteConfig } from "../siteConfig";
import { kubatanaProject } from "../data/projects";
import { KubatanaArtwork, KubatanaCard } from "./KubatanaProject";
import { catalog, pillars } from "./studio/catalog";

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Company profile" title={<>Engineering Technology.<br /><span>Building Possibilities.</span></>} description="TEComm Architects is a technology company focused on software engineering, digital transformation, intelligent systems and proprietary technology products." />
      <section className="section-pad"><div className="container about-grid">
        <div className="section-kicker"><span className="kicker-line" /> Who we are</div>
        <div><h2 className="editorial-heading">Company<br /><span>Introduction.</span></h2><p className="body-copy">We operate across two divisions: Technology Services and Technology Products. Our work combines engineering expertise, strategic thinking and innovation to solve meaningful real-world problems.</p><p className="body-copy">Our ambition is to serve organisations in Zimbabwe, across Africa and internationally through reliable, scalable and thoughtful technology.</p></div>
      </div></section>
      <section className="founder-section section-pad">
        <div className="container about-grid">
          <div className="section-kicker"><span className="kicker-line" /> Meet the founder</div>
          <div className="founder-card">
            <span className="founder-role">{siteConfig.founder.title}</span>
            <h2>{siteConfig.founder.name}</h2>
            <p className="body-copy">{siteConfig.founder.profile}</p>
            <div className="founder-detail"><span>Education</span><p>{siteConfig.founder.education}</p></div>
            <div className="founder-detail"><span>Open to</span><p>{siteConfig.founder.availability}</p></div>
            <div className="founder-links">
              <a href={siteConfig.founder.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
              <a href={siteConfig.founder.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad"><div className="container about-grid">
        <div className="section-kicker"><span className="kicker-line" /> Direction</div>
        <div><h2 className="editorial-heading">Vision &amp; <span>Mission.</span></h2><h3>Vision</h3><p className="body-copy">To become a leading technology engineering company creating impactful digital solutions and proprietary technology platforms for businesses and communities.</p><h3>Mission</h3><p className="body-copy">To engineer reliable, intelligent and scalable technology solutions that solve meaningful problems, enable digital transformation and create sustainable technological value.</p></div>
      </div></section>
      <section className="values-section section-pad"><div className="container"><div className="section-kicker"><span className="kicker-line" /> What guides us</div><div className="values-grid">{[
        ["01", "Clarity over complexity", "Make the important things easier to understand, decide, and act on."],
        ["02", "Built to last", "Make choices that hold up as teams, needs, and technology change."],
        ["03", "People first", "Design with the people who build, use, and support the system."],
        ["04", "Progress with purpose", "Focus energy on changes that create meaningful outcomes."],
      ].map(([n, title, body]) => <article className="value-card" key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
      <section className="closing-cta"><div className="container cta-inner"><div className="section-kicker"><span className="kicker-line" /> Work well together</div><h2>Good work starts<br />with a <span>conversation.</span></h2><Link className="button button-primary" to="/contact">Meet TEComm <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}

export function ServicesPage() {
  return <>
    <PageIntro eyebrow="Software engineering" title={<>Engineering <span>capabilities.</span></>} description="From product planning to production systems, we build practical software around your business." />
    <section className="services-section section-pad"><div className="container">
      {pillars.map((pillar, index) => <section className="service-directory-group" key={pillar.name}><h2>{pillar.name}</h2>
        <div className="service-grid">{catalog.filter((item) => item.pillar === index).map((item) => <article className="value-card" key={item.name}><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
      </section>)}
      <section className="service-directory-group"><h2>Service guides</h2><div className="service-grid">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div></section>
    </div></section>
  </>;
}
export function ServiceDetailPage({ slug }: { slug: string }) {
  const legacyAliases: Record<string, string> = { "cloud-platforms": "cloud-services", "technology-strategy": "web-development" };
  const service = services.find((item) => item.slug === (legacyAliases[slug] ?? slug));
  if (!service) return <NotFoundPage />;
  return (
    <>
      <PageIntro eyebrow={`Service ${service.number} / TEComm Architects`} title={<>{service.title.split(" ")[0]}<br /><span>{service.title.split(" ").slice(1).join(" ") || "by design."}</span></>} description={service.summary} />
      <section className="section-pad"><div className="container detail-grid"><div className="section-kicker"><span className="kicker-line" /> A considered approach</div><div><h2 className="editorial-heading">{service.title},<br /><span>with the bigger picture in mind.</span></h2><p className="body-copy">{service.description}</p><h3 className="detail-subhead">How we can help</h3><ul className="outcome-list">{service.outcomes.map((item) => <li key={item}><span />{item}</li>)}</ul></div></div></section>
      {service.expanding && <section className="roadmap-callout section-pad"><div className="container"><span className="service-status">Architecture roadmap</span><h2>Expanding capability, designed carefully.</h2><p>Microservices can add real value—but not before the business need and operating model justify the added complexity.</p></div></section>}
      <section className="closing-cta"><div className="container cta-inner"><div className="section-kicker"><span className="kicker-line" /> Let&apos;s make a start</div><h2>Let&apos;s talk about<br /><span>what you need.</span></h2><Link className="button button-primary" to={`/contact?service=${encodeURIComponent(service.slug)}`}>Start a scoped conversation <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}

export function ProductsPage() {
  return (
    <>
      <PageIntro eyebrow="A considered collection" title={<>Tools with<br /><span>purpose.</span></>} description="A home for digital products and practical tools shaped by the TEComm approach." />
      <section className="empty-collection section-pad"><div className="container empty-collection-inner"><span className="empty-index">COLLECTION / 00</span><div className="empty-orbit"><span /><span /><span /></div><h2>Thoughtful work<br />takes <span>time.</span></h2><p>We don&apos;t have products to share just yet. When there&apos;s something useful and ready, you&apos;ll find it here.</p><Link className="text-link" to="/contact">Talk with us in the meantime <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}

export function ProjectsPage() {
  return <>
    <PageIntro eyebrow="Portfolio" title={<>Selected <span>work.</span></>} description="Explore TEComm Architects projects." />
    <section className="section-pad"><div className="container"><KubatanaCard /></div></section>
  </>;
}

export function KubatanaProjectPage() {
  return <>
    <PageIntro eyebrow={kubatanaProject.category} title={<>Kubatana <span>Primary School</span></>} description={kubatanaProject.summary} />
    <section className="section-pad"><div className="container">
      <KubatanaArtwork />
      <div className="kubatana-detail">
        <div><div className="section-kicker"><span className="kicker-line" /> {kubatanaProject.location}</div><h2 className="editorial-heading">A website for <span>school families.</span></h2></div>
        <div>{kubatanaProject.features.map(([title, description]) => <section key={title}><h3>{title}</h3><p className="body-copy">{description}</p></section>)}</div>
      </div>
      <div className="studio-actions">
        <a className="studio-button studio-primary" href={kubatanaProject.website} target="_blank" rel="noopener noreferrer">Visit school website <ArrowUpRight size={16} /></a>
        <Link className="text-link" to="/projects">All projects <ArrowRight size={16} /></Link>
      </div>
    </div></section>
  </>;
}

export function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Start with a conversation" title={<>Good things begin<br />with a <span>hello.</span></>} description="Tell us what you’re thinking about. We’ll take it from there, together." />
      <section className="contact-section section-pad"><ContactForm /></section>
    </>
  );
}

function ContactForm() {
  const location = useLocation();
  const queryService = new URLSearchParams(location.search).get("service") ?? "";
  const initialService = services.find((service) => service.slug === queryService)?.title ?? "";
  const [values, setValues] = React.useState({ name: "", email: "", company: "", service: initialService, budget: "", message: "" });
  const [attempted, setAttempted] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [submissionStatus, setSubmissionStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = React.useState("");
  React.useEffect(() => {
    if (queryService) {
      const selected = services.find((service) => service.slug === queryService)?.title;
      if (selected) setValues((current) => ({ ...current, service: selected }));
    }
  }, [queryService]);
  const errors = {
    name: values.name.trim() ? "" : "Please enter your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) ? "" : "Enter a valid email address.",
    message: values.message.trim().length >= 10 ? "" : "Please share a little more (at least 10 characters).",
  };
  const valid = !errors.name && !errors.email && !errors.message;

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (!valid) return;
    setSubmissionStatus("submitting");
    setSubmissionMessage("");
    try {
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) {
        setSubmissionStatus("error");
        setSubmissionMessage(result.message ?? "We couldn't send your enquiry. Please email or WhatsApp us instead.");
        return;
      }
      setSubmissionStatus("success");
      setSubmissionMessage("Thanks — your enquiry has been sent. We'll be in touch soon.");
      setValues({ name: "", email: "", company: "", service: "", budget: "", message: "" });
      setWebsite("");
    } catch {
      setSubmissionStatus("error");
      setSubmissionMessage("We couldn't connect to send your enquiry. Please email or WhatsApp us instead.");
    }
  }

  return (
    <div className="container contact-grid">
      <div className="contact-aside"><div className="section-kicker"><span className="kicker-line" /> Your next step</div><h2>We&apos;re here<br />for the <span>big picture.</span></h2><p>Share a challenge, an idea, or just a question. There&apos;s no pitch deck required.</p><div className="contact-email"><span>Email</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email} <ArrowUpRight size={15} /></a></div><div className="contact-email"><span>Phone</span><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone} <ArrowUpRight size={15} /></a></div><a className="whatsapp-link" href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Trinity, I'd like to discuss a project with TEComm.")}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Message me on WhatsApp <ArrowUpRight size={15} /></a><div className="contact-location"><span>Where we work</span><p>Remote opportunities across India and internationally.</p></div><div className="contact-socials"><a href={siteConfig.founder.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href={siteConfig.founder.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a></div></div>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <p className="form-note">A few details to get the conversation started.</p>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
        </div>
        <label htmlFor="contact-name">Your name <span aria-hidden="true">*</span></label>
        <input id="contact-name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} aria-invalid={attempted && Boolean(errors.name)} aria-describedby={attempted && errors.name ? "name-error" : undefined} />
        {attempted && errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        <label htmlFor="contact-email">Work email <span aria-hidden="true">*</span></label>
        <input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} aria-invalid={attempted && Boolean(errors.email)} aria-describedby={attempted && errors.email ? "email-error" : undefined} />
        {attempted && errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
        <label htmlFor="contact-company">Organisation <span className="optional">(optional)</span></label>
        <input id="contact-company" autoComplete="organization" value={values.company} onChange={(event) => update("company", event.target.value)} />
        <label htmlFor="contact-service">Service of interest <span className="optional">(optional)</span></label>
        <select id="contact-service" value={values.service} onChange={(event) => update("service", event.target.value)}><option value="">Select a service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select>
        <label htmlFor="contact-budget">Budget range <span className="optional">(optional)</span></label>
        <select id="contact-budget" value={values.budget} onChange={(event) => update("budget", event.target.value)}><option value="">Prefer not to say</option><option value="To be discussed">To be discussed</option><option value="Small project">Small project</option><option value="Medium project">Medium project</option><option value="Enterprise project">Enterprise project</option></select>
        <label htmlFor="contact-message">What&apos;s on your mind? <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" rows={4} value={values.message} onChange={(event) => update("message", event.target.value)} aria-invalid={attempted && Boolean(errors.message)} aria-describedby={attempted && errors.message ? "message-error" : undefined} />
        {attempted && errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
        <p className="form-disclaimer">Your enquiry will be sent securely by email and used to respond to your message.</p>
        <button className="button button-primary form-submit" type="submit" disabled={submissionStatus === "submitting"}>{submissionStatus === "submitting" ? "Sending..." : "Send enquiry"} <ArrowUpRight size={17} /></button>
        {attempted && !valid && <p className="form-error-summary" role="alert">Please review the highlighted fields before continuing.</p>}
        {submissionMessage && <p className={submissionStatus === "success" ? "form-success" : "form-error-summary"} role={submissionStatus === "success" ? "status" : "alert"}>{submissionMessage}</p>}
      </form>
    </div>
  );
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return <section className="page-intro"><div className="container page-intro-inner"><div className="section-kicker"><span className="kicker-line" /> {eyebrow}</div><h1>{title}</h1><p>{description}</p></div></section>;
}

export function NotFoundPage() {
  return <section className="page-intro not-found"><div className="container page-intro-inner"><div className="section-kicker"><span className="kicker-line" /> 404 / Page not found</div><h1>Lost in<br /><span>the layers.</span></h1><p>That page isn&apos;t here. Let&apos;s get you back on a clearer path.</p><Link className="button button-primary" to="/">Back to home <ArrowRight size={16} /></Link></div></section>;
}
