import React from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/services";
import ImageWithFallback from "./ImageWithFallback";
import ServiceCard from "./ServiceCard";
import { siteConfig } from "../siteConfig";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Technology company · Zimbabwe &amp; beyond</div>
            <h1>Engineering Technology.<br /><span>Building Possibilities.</span></h1>
            <p>We engineer intelligent digital solutions, develop scalable software platforms and help organisations transform their ideas into impactful technology.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/services">Explore Our Services <ArrowUpRight size={17} /></Link>
              <Link className="button button-quiet" to="/products">Discover Our Products <ArrowRight size={16} /></Link>
            </div>
            <a className="scroll-cue" href="#approach"><span>Explore TEComm</span><ArrowDown size={14} /></a>
          </div>
          <div className="hero-art" aria-label="Abstract architectural forms in an illuminated blue space" role="img">
            <div className="hero-art-glow" />
            <div className="hero-art-grid" />
            <div className="hero-structure structure-back" />
            <div className="hero-structure structure-mid" />
            <div className="hero-structure structure-front" />
            <span className="art-label art-label-top">FIG 01 / SYSTEMS IN MOTION</span>
            <span className="art-label art-label-bottom">DESIGNED FOR WHAT&apos;S NEXT</span>
            <span className="art-crosshair">+</span>
          </div>
          <div className="hero-index"><span>01</span> — 04</div>
        </div>
      </section>

      <section className="intro-section section-pad" id="approach">
        <div className="container intro-grid">
          <div className="section-kicker"><span className="kicker-line" /> Company introduction</div>
          <div className="intro-content">
            <h2>Technology Built Around <span>Possibility.</span></h2>
            <div className="intro-bottom">
              <p>TEComm Architects combines engineering expertise, strategic thinking and innovation to solve real-world problems across technology services and proprietary product development.</p>
              <Link className="text-link" to="/about">About TEComm <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="divisions-section section-pad">
        <div className="container">
          <div className="section-heading">
            <div><div className="section-kicker"><span className="kicker-line" /> Two business divisions</div><h2>One engineering mindset.<br /><span>Two ways to build.</span></h2></div>
          </div>
          <div className="division-grid">
            <article className="division-card">
              <ImageWithFallback src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=82" alt="Software engineers collaborating in a modern development environment" className="division-image" />
              <div className="division-copy"><span className="service-number">01 / SERVICES</span><h3>Technology Services</h3><p>We help organisations design, develop and implement reliable digital solutions through modern software engineering, technology consulting and systems integration.</p><ul><li>Custom Software Development</li><li>Web Applications</li><li>API Engineering</li><li>Microservices Architecture</li><li>Cybersecurity</li><li>Systems Integration</li></ul><Link className="text-link" to="/services">Explore Technology Services <ArrowUpRight size={16} /></Link></div>
            </article>
            <article className="division-card">
              <ImageWithFallback src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=82" alt="Modern software dashboard on a digital platform" className="division-image" />
              <div className="division-copy"><span className="service-number">02 / PRODUCTS</span><h3>Technology Products</h3><p>We design, build and maintain proprietary technology products that solve practical problems and create scalable digital opportunities.</p><ul><li>SaaS Platforms</li><li>Intelligent Applications</li><li>Business Automation</li><li>AI-Powered Solutions</li><li>Digital Platforms</li></ul><Link className="text-link" to="/products">Explore Our Products <ArrowUpRight size={16} /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <div className="section-heading">
            <div><div className="section-kicker"><span className="kicker-line" /> How we help</div><h2>Architecture for<br /><span>real-world change.</span></h2></div>
            <p>From the first big question to the last mile of delivery, we help you find the right shape for what&apos;s next.</p>
          </div>
          <div className="service-grid">{services.slice(0, 3).map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
          <div className="section-end-link"><Link className="text-link" to="/services">All services <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="manifesto-section">
        <div className="container manifesto-grid">
          <div className="manifesto-art">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=80"
              alt="Sculptural modern architecture framed against the sky"
              className="manifesto-image"
            />
            <span className="image-caption">A considered view of the bigger picture.</span>
          </div>
          <div className="manifesto-copy">
            <div className="section-kicker"><span className="kicker-line" /> Our point of view</div>
            <h2>Good architecture<br />makes room for<br /><span>ambition.</span></h2>
            <p>We believe the best technology is purposeful, resilient, and built with the people who depend on it. It makes the hard things simpler—and gives good ideas the space to grow.</p>
            <Link className="text-link" to="/about">How we think <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="focus-section section-pad">
        <div className="container focus-grid">
          <div><div className="section-kicker"><span className="kicker-line" /> Areas of focus</div><h2>Built around<br /><span>your next move.</span></h2><p className="focus-intro">No off-the-shelf answers. Just the right expertise for the challenge in front of you.</p></div>
          <div className="focus-list">
            {[
              ["01", "Modernize with purpose", "Evolve legacy systems without losing sight of what already works."],
              ["02", "Build for the cloud", "Design secure, adaptable cloud platforms that make delivery easier."],
              ["03", "Make data useful", "Bring your information together with clarity, context, and care."],
              ["04", "Deliver with confidence", "Create the technical foundations and practices that support change."],
            ].map(([n, title, description]) => <div className="focus-row" key={n}><span className="focus-number">{n}</span><div><h3>{title}</h3><p>{description}</p></div><MoveUpRight size={17} /></div>)}
          </div>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="container">
          <div className="section-heading"><div><div className="section-kicker"><span className="kicker-line" /> Why TEComm Architects</div><h2>Engineering principles,<br /><span>not slogans.</span></h2></div></div>
          <div className="principles-grid">
            {[["01","Engineering Excellence","Sound decisions, maintainable code and disciplined delivery."],["02","Innovation-Driven","Explore better approaches without compromising reliability."],["03","Scalable Architecture","Design for growth, change and long-term operation."],["04","Security-Conscious","Consider risk and resilience throughout the engineering lifecycle."],["05","Long-Term Partnership","Build lasting understanding and shared ownership."]].map(([n,title,body]) => <article className="principle-card" key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container">
          <div className="section-heading"><div><div className="section-kicker"><span className="kicker-line" /> Development approach</div><h2>From question to <span>evolution.</span></h2></div></div>
          <ol className="process-grid">
            {[["01","Discovery","Understand the problem and requirements."],["02","Architecture","Design the technical solution."],["03","Engineering","Build and integrate the system."],["04","Validation","Test quality, security and reliability."],["05","Deployment","Deliver production-ready solutions."],["06","Evolution","Maintain, improve and scale."]].map(([n,title,body]) => <li key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="projects-preview section-pad">
        <div className="container projects-preview-grid">
          <div><div className="section-kicker"><span className="kicker-line" /> Projects and case studies</div><h2>Verified work,<br /><span>shared responsibly.</span></h2></div>
          <div className="projects-empty"><span>PROJECT STORIES / 00</span><p>Portfolio stories will be published as verified projects become available and permissions are confirmed.</p><Link className="text-link" to="/projects">View Projects <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="cta-glow" />
        <div className="container cta-inner">
          <div className="section-kicker"><span className="kicker-line" /> Start a conversation</div>
          <h2>Let&apos;s Build Something <span>That Matters.</span></h2>
          <p>Have an idea, a business challenge or a technology project? Let&apos;s discuss how we can engineer a solution.</p>
          <Link className="button button-primary" to="/contact">Start a Conversation <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}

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
  return (
    <>
      <PageIntro eyebrow="From first thought to full delivery" title={<>The right work.<br /><span>Done thoughtfully.</span></>} description="Flexible expertise for the systems, teams, and decisions that shape your next chapter." />
      <section className="services-section section-pad"><div className="container"><div className="service-grid service-grid-full">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div></div></section>
      <section className="closing-cta"><div className="container cta-inner"><div className="section-kicker"><span className="kicker-line" /> Not sure where to start?</div><h2>Let&apos;s find the<br /><span>right first step.</span></h2><Link className="button button-primary" to="/contact">Talk through a challenge <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  return (
    <>
      <PageIntro eyebrow={`Service ${service.number} / TEComm Architects`} title={<>{service.title.split(" ")[0]}<br /><span>{service.title.split(" ").slice(1).join(" ") || "by design."}</span></>} description={service.summary} />
      <section className="section-pad"><div className="container detail-grid"><div className="section-kicker"><span className="kicker-line" /> A considered approach</div><div><h2 className="editorial-heading">{service.title},<br /><span>with the bigger picture in mind.</span></h2><p className="body-copy">{service.description}</p><h3 className="detail-subhead">How we can help</h3><ul className="outcome-list">{service.outcomes.map((item) => <li key={item}><span />{item}</li>)}</ul></div></div></section>
      <section className="closing-cta"><div className="container cta-inner"><div className="section-kicker"><span className="kicker-line" /> Let&apos;s make a start</div><h2>Let&apos;s talk about<br /><span>what you need.</span></h2><Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={17} /></Link></div></section>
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
  return (
    <>
      <PageIntro eyebrow="Work, with intention" title={<>Better systems.<br /><span>Real progress.</span></>} description="We believe in sharing work that can be shared. Our project stories are being prepared with care and with permission." />
      <section className="empty-collection section-pad"><div className="container empty-collection-inner project-empty"><span className="empty-index">FIELD NOTES / 00</span><div className="empty-orbit"><span /><span /><span /></div><h2>Good work.<br /><span>Right context.</span></h2><p>There are no public project stories here yet. We won&apos;t invent case studies or share work without our partners&apos; permission.</p><Link className="text-link" to="/contact">Ask us about our approach <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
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
  const [values, setValues] = React.useState({ name: "", email: "", company: "", service: "", budget: "", message: "" });
  const [attempted, setAttempted] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [submissionStatus, setSubmissionStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionMessage, setSubmissionMessage] = React.useState("");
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
