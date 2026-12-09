import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import vanityPhotoAsset from "@/assets/contemporary-vanity.jpeg.asset.json";
import finishedBathroomPhotoAsset from "@/assets/finished-bathroom.jpeg.asset.json";
import renovationVideo from "@/assets/netshiavhela-renovation-showcase.mp4.asset.json";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  PageEyebrow,
  PageFrame,
  PhoneLink,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  WHATSAPP_PHONE,
} from "@/components/site-shell";

const publicStorageBaseUrl = import.meta.env["VITE_SUPABASE_URL"]?.replace(/\/+$/, "");
const vanityPhotoUrl = publicStorageBaseUrl
  ? `${publicStorageBaseUrl}/storage/v1/object/public/project-gallery/featured/contemporary-vanity.jpeg`
  : vanityPhotoAsset.url;
const finishedBathroomPhotoUrl = publicStorageBaseUrl
  ? `${publicStorageBaseUrl}/storage/v1/object/public/project-gallery/featured/finished-bathroom.jpeg`
  : finishedBathroomPhotoAsset.url;

const services = [
  {
    title: "Electrical services",
    description: "Electrical work carried out with care, from practical updates to considered finishes.",
  },
  {
    title: "General building",
    description: "Building and renovation work shaped around the way you want to live.",
  },
  {
    title: "Building-material supply",
    description: "Quality building materials sourced to support your next project.",
  },
  {
    title: "Plumbing",
    description: "Dependable plumbing solutions for your everyday spaces.",
  },
  {
    title: "Carpentry",
    description: "Careful carpentry and joinery, finished with a clean eye for detail.",
  },
  {
    title: "Interior design",
    description: "Thoughtful choices that bring function and atmosphere together.",
  },
  {
    title: "Aluminium work",
    description: "Aluminium installations that add a crisp, practical finish.",
  },
  {
    title: "Plastering",
    description: "Smooth, well-prepared surfaces for a polished finish.",
  },
  {
    title: "Painting",
    description: "Fresh colour and careful finishing to bring a room together.",
  },
  {
    title: "Paving",
    description: "Outdoor paving laid with attention to neat lines and lasting use.",
  },
];

const commitments = [
  "Expert craftsmanship",
  "Quality materials",
  "Timely delivery",
  "Tailored solutions",
  "Modern design thinking",
  "Strong client relationships",
];

function ContactButton({ label = "Start a conversation" }: { label?: string }) {
  return (
    <Button asChild className="site-btn btn-citrus">
      <Link to="/contact">
        {label} <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

function ProjectCard({
  image,
  alt,
  tag,
  title,
  size = "large",
}: {
  image: string;
  alt: string;
  tag: string;
  title: ReactNode;
  size?: "large" | "small";
}) {
  return (
    <article className={`project-card project-card-${size}`}>
      <img src={image} alt={alt} loading="lazy" />
      <div className="project-wash" aria-hidden="true" />
      <div className="project-caption">
        <p className="micro-label">{tag}</p>
        <h3>{title}</h3>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <PageFrame>
      <section className="home-hero" aria-labelledby="home-title">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="A renovation journey from an unfinished interior to a finished bedroom"
        >
          <source src={renovationVideo.url} type="video/mp4" />
        </video>
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">Construction · Design · Craft</p>
          <h1 id="home-title" className="hero-title">
            Build your dream.<br />
            <em>We bring it to life.</em>
          </h1>
          <p className="hero-summary">
            From the first conversation to the final finish, make room for a home that feels like
            yours.
          </p>
          <div className="hero-actions">
            <ContactButton label="Begin your project" />
            <Button asChild variant="outline" className="site-btn btn-light">
              <Link to="/projects">
                Explore our work <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <p className="hero-side-note">Built with care · Finished with intention</p>
      </section>

      <section className="site-container intro-band">
        <div>
          <PageEyebrow>Netshiavhela Trading &amp; Projects</PageEyebrow>
          <h2 className="section-title">
            Crafting the<br />
            feeling of <em>home.</em>
          </h2>
        </div>
        <p className="intro-copy">
          Quality workmanship, professional service and details that make the difference. We bring
          building, renovation and interior finishing together around your vision.
        </p>
      </section>

      <section className="site-container work-section" aria-labelledby="featured-work-title">
        <div className="section-heading-row">
          <div>
            <PageEyebrow>Selected work</PageEyebrow>
            <h2 id="featured-work-title" className="section-title">
              Spaces with <em>intention.</em>
            </h2>
          </div>
          <Link className="text-link" to="/projects">
            View our work <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="project-grid">
          <ProjectCard
            image={vanityPhotoUrl}
            alt="Contemporary twin vanity with dark fixtures and a fine black tile detail"
            tag="Bathroom · A refined everyday ritual"
            title={<>A quiet moment, <em>well made.</em></>}
          />
          <ProjectCard
            image={finishedBathroomPhotoUrl}
            alt="Finished bathroom with a freestanding bath, white tile and a clean-lined vanity"
            tag="Bathroom · Clean lines"
            title={<>Room to <em>unwind.</em></>}
            size="small"
          />
        </div>
      </section>

      <section className="home-services">
        <div className="site-container">
          <PageEyebrow>One trusted team</PageEyebrow>
          <h2 className="section-title">
            Thoughtful work,<br />
            from ground to <em>finish.</em>
          </h2>
          <p className="home-service-line">
            <span>Building</span>
            <span>Interiors</span>
            <span>Renovation</span>
            <span>Finishing</span>
          </p>
          <div className="hero-actions home-services-action">
            <Button asChild className="site-btn btn-citrus">
              <Link to="/services">
                See what we do <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <div className="site-container home-bottom-row">
        <p className="intro-copy">Have a space in mind? Let’s bring it to life.</p>
        <PhoneLink>Call to discuss your project</PhoneLink>
      </div>
    </PageFrame>
  );
}

export function ServicesPage() {
  return (
    <PageFrame>
      <section className="site-container service-page-hero">
        <PageEyebrow>What we do</PageEyebrow>
        <h1 className="page-title">
          Every finish,<br />
          <em>considered.</em>
        </h1>
        <p className="page-lead">
          From general building to the smallest finishing detail, bring your vision to one trusted
          team.
        </p>
      </section>

      <section className="site-container services-feature">
        <div className="services-feature-copy">
          <PageEyebrow>Made for living</PageEyebrow>
          <h2>Spaces that feel<br />like <em>your own.</em></h2>
          <p>
            Thoughtful materials, a steady hand and professional service at every step — for the
            rooms where life happens.
          </p>
          <ContactButton label="Talk through your project" />
        </div>
        <img
          className="services-feature-image"
          src={finishedBathroomPhotoUrl}
          alt="A finished bathroom featuring a freestanding bathtub and a contemporary vanity"
          loading="lazy"
        />
      </section>

      <section className="site-container service-list-section">
        <div className="service-list-heading">
          <div>
            <PageEyebrow>Our services</PageEyebrow>
            <h2>Built around your needs.</h2>
          </div>
          <PhoneLink>Ask about a service</PhoneLink>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article key={service.title} className="service-row">
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function ProjectsPage() {
  return (
    <PageFrame>
      <section className="site-container projects-page-hero">
        <div className="projects-intro-row">
          <div>
            <PageEyebrow>Our work</PageEyebrow>
            <h1 className="page-title">
              Made to be<br />
              <em>lived in.</em>
            </h1>
          </div>
          <p className="page-lead">
            A look at the details, materials and finishing that bring a room together.
          </p>
        </div>
      </section>

      <section className="site-container projects-showcase" aria-label="Featured project photographs">
        <div className="project-gallery-grid">
          <article className="gallery-item">
            <div className="gallery-image">
              <img
                src={vanityPhotoUrl}
                alt="Close-up of a twin vanity with dark fittings and a black tile accent"
              />
              <div className="gallery-overlay">
                <p className="micro-label">01 · Interior finishing</p>
                <h2>Considered detail.<br /><em>Every day.</em></h2>
              </div>
            </div>
            <div className="gallery-caption">
              <div>
                <h3>A considered vanity</h3>
                <p>Bathroom detail · Fixtures and finishes</p>
              </div>
              <span className="micro-label">Netshiavhela</span>
            </div>
          </article>
          <article className="gallery-item">
            <div className="gallery-image">
              <img
                src={finishedBathroomPhotoUrl}
                alt="A completed tiled bathroom with a freestanding bath and white vanity"
              />
              <div className="gallery-overlay">
                <p className="micro-label">02 · Bathroom renovation</p>
                <h2>A softer place<br />to <em>slow down.</em></h2>
              </div>
            </div>
            <div className="gallery-caption">
              <div>
                <h3>A quiet bathroom retreat</h3>
                <p>Bathroom finish · Tile and sanitaryware</p>
              </div>
              <span className="micro-label">Netshiavhela</span>
            </div>
          </article>
        </div>
      </section>

      <section className="site-container contact-tail">
        <p>Thinking about a renovation or a fresh new build? Tell us what you have in mind.</p>
        <ContactButton label="Discuss your project" />
      </section>
    </PageFrame>
  );
}

export function AboutPage() {
  return (
    <PageFrame>
      <section className="site-container editorial-page-hero">
        <PageEyebrow>About Netshiavhela</PageEyebrow>
        <h1 className="page-title">
          Built on trust.<br />
          <em>Made to last.</em>
        </h1>
        <p className="page-lead">
          A local construction and renovation partner for people ready to make more of their space.
        </p>
      </section>

      <section className="site-container about-story">
        <div className="about-story-image">
          <img
            src={vanityPhotoUrl}
            alt="A close view of careful bathroom finishing and modern dark fixtures"
            loading="lazy"
          />
        </div>
        <div className="about-story-copy">
          <PageEyebrow>Our approach</PageEyebrow>
          <h2 className="section-title">
            Your vision,<br />
            built with <em>care.</em>
          </h2>
          <p>
            Netshiavhela Trading and Projects (Pty) Ltd is committed to quality workmanship,
            professional service and results made to feel right. From focused improvements to
            larger developments, we bring practical building experience and a personal approach to
            every conversation.
          </p>
          <p>
            We believe that good work is about more than the materials. It is the way people are
            listened to, the way each detail is handled and the way a finished space fits into real
            life.
          </p>
        </div>
      </section>

      <section className="promise-band">
        <div className="site-container">
          <PageEyebrow>What matters to us</PageEyebrow>
          <h2 className="section-title">
            A better building<br />
            <em>experience.</em>
          </h2>
          <div className="promise-grid">
            {commitments.map((item, index) => (
              <article key={item} className="promise-item">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-container contact-tail">
        <p>Find us at {BUSINESS_ADDRESS}.</p>
        <ContactButton label="Get in touch" />
      </section>
    </PageFrame>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);

  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [
      `Hello ${BUSINESS_NAME},`,
      `My name is ${name}.`,
      `My contact number is ${phone}.`,
      `My project enquiry: ${message}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  }

  return (
    <PageFrame>
      <section className="site-container contact-hero">
        <PageEyebrow>Let’s begin</PageEyebrow>
        <h1 className="page-title">
          Tell us what<br />
          you <em>have in mind.</em>
        </h1>
        <p className="page-lead">Share a little about your project. We’ll take it from there, together.</p>
      </section>

      <section className="site-container contact-layout">
        <div className="contact-details">
          <h2>We’re here to help.</h2>
          <p>Speak with us about building, renovations, finishes or materials.</p>
          <div className="contact-detail-list">
            <div className="contact-detail">
              <Phone aria-hidden="true" />
              <div>
                <small>Phone</small>
                <a href="tel:+27607241755">{PRIMARY_PHONE}</a>
                <a href="tel:+27796546647">{SECONDARY_PHONE}</a>
              </div>
            </div>
            <div className="contact-detail">
              <MessageCircle aria-hidden="true" />
              <div>
                <small>WhatsApp</small>
                <a href={`https://wa.me/${WHATSAPP_PHONE}`} target="_blank" rel="noreferrer">
                  Message us directly
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <MapPin aria-hidden="true" />
              <div>
                <small>Visit us</small>
                <a
                  href="https://maps.google.com/?q=Stand+No.+317%2C+Tshilapfene+Village%2C+Limpopo%2C+South+Africa"
                  target="_blank"
                  rel="noreferrer"
                >
                  {BUSINESS_ADDRESS}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          <h2 className="contact-form-heading">Let’s talk about it.</h2>
          <p>Your note opens in WhatsApp so you can review it and send it directly to our team.</p>
          <form className="site-form" onSubmit={openWhatsApp}>
            <div className="form-field">
              <Label className="form-label" htmlFor="contact-name">Your name</Label>
              <Input className="site-input" id="contact-name" name="name" autoComplete="name" required />
            </div>
            <div className="form-field">
              <Label className="form-label" htmlFor="contact-phone">Phone or WhatsApp number</Label>
              <Input className="site-input" id="contact-phone" name="phone" type="tel" autoComplete="tel" required />
            </div>
            <div className="form-field">
              <Label className="form-label" htmlFor="contact-message">What would you like to build or improve?</Label>
              <Textarea className="site-textarea" id="contact-message" name="message" required />
            </div>
            <Button type="submit" className="site-btn btn-citrus">
              Send your enquiry <ArrowRight aria-hidden="true" />
            </Button>
            {sent ? (
              <p className="form-status" role="status">
                Your message is ready in WhatsApp. Review the details there and press Send.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section className="site-container contact-tail">
        <p>{BUSINESS_NAME} · Limpopo, South Africa</p>
        <a className="text-link" href={`https://wa.me/${WHATSAPP_PHONE}`} target="_blank" rel="noreferrer">
          Message us on WhatsApp <ArrowUpRight aria-hidden="true" />
        </a>
      </section>
    </PageFrame>
  );
}