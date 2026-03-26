"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const serviceCards = [
  {
    title: "Residential Electrical",
    items: [
      "Electrical panel upgrades",
      "Circuit breaker replacements",
      "Ceiling fan installation",
      "Electrical outlets",
      "Code updates and corrections",
      "Whole-house surge protection",
      "Electrical safety inspections",
    ],
  },
  {
    title: "Commercial Electrical",
    items: [
      "Commercial electrical improvements",
      "Dedicated computer circuitry",
      "Ballast and bulb replacement",
      "Commercial electrical safety and security",
      "Commercial energy savings and audits",
      "Code corrections and updates",
      "General commercial maintenance",
    ],
  },
  {
    title: "Lighting Installation & Upgrades",
    items: [
      "Bathroom lighting",
      "Chandelier installation",
      "Holiday lighting",
      "Landscape lighting",
      "Lighting controls",
      "Motion sensors",
      "Recessed lighting installation",
    ],
  },
  {
    title: "Power & Specialty Solutions",
    items: [
      "Generator installation and maintenance",
      "EV charger installation",
      "Dedicated circuits",
      "Diagnosis and repair",
      "Retrofit lighting",
      "Track and accent lighting",
      "Broad-spectrum electrical solutions",
    ],
  },
];

const testimonialImages = [
  {
    src: "/brand/testimonials/testimonial-1.png",
    alt: "Residential service testimonial for Wise Guys Electrical Services",
  },
  {
    src: "/brand/testimonials/testimonial-2.png",
    alt: "Commercial project testimonial for Wise Guys Electrical Services",
  },
  {
    src: "/brand/testimonials/testimonial-3.png",
    alt: "Trusted results testimonial for Wise Guys Electrical Services",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="wg-title-wrap">
      <div className="wg-title-line" />
      <h2 className="wg-title">{children}</h2>
      <div className="wg-title-line" />
    </div>
  );
}

type FormState = "idle" | "sending" | "success" | "error";

export default function HomePage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formMessage, setFormMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      timeline: String(formData.get("timeline") || "").trim(),
      job: String(formData.get("job") || "").trim(),
    };

    if (!payload.name || !payload.phone || !payload.email || !payload.job) {
      setFormState("error");
      setFormMessage("Please fill out your name, phone, email, and job description.");
      return;
    }

    try {
      setFormState("sending");
      setFormMessage("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Something went wrong while sending your request.");
      }

      setFormState("success");
      setFormMessage("Your request was sent successfully. We’ll be in touch soon.");
      form.reset();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your request.";

      setFormState("error");
      setFormMessage(message);
    }
  }

  return (
    <main className="wg-page">
      <header className="wg-header">
        <div className="wg-shell wg-header-inner">
          <a href="#top" className="wg-brand" aria-label="Wise Guys Electrical Services home">
            <Image
              src="/brand/wordmark.png"
              alt="Wise Guys Electrical Services"
              width={760}
              height={130}
              className="wg-wordmark"
              priority
            />
          </a>

          <nav className="wg-nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#reviews">Testimonials</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="wg-cta">
            Get a Free Estimate
          </a>
        </div>
      </header>

      <section id="top" className="wg-hero">
        <div className="wg-electric-bg" />

        <div className="wg-shell">
          <div className="wg-hero-simple">
            <div className="wg-hero-copy">
              <div className="wg-kicker">
                Established 2006 • Licensed Electrical Contractor
              </div>

              <h1>
                Bold Power.
                <br />
                Clean Work.
                <br />
                Done Right.
              </h1>

              <p>
                Wise Guys Electrical Services delivers dependable residential and
                commercial electrical work with professionalism, quality
                workmanship, and honest service you can count on.
              </p>

              <p className="wg-hero-copy-soft">
                Based in Sturgis, South Dakota and serving Colorado as well, we
                handle everything from homes and remodels to restaurants,
                offices, and specialty electrical projects.
              </p>

              <div className="wg-hero-actions">
                <a href="#contact" className="wg-btn wg-btn-dark">
                  Book a Walk-Through
                </a>
              </div>
            </div>

            <div className="wg-hero-logo-panel">
              <Image
                src="/brand/full-logo.png"
                alt="Wise Guys full logo"
                width={900}
                height={900}
                className="wg-hero-full-logo"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="wg-section">
        <div className="wg-shell">
          <SectionTitle>About Us</SectionTitle>

          <div className="wg-about-panel">
            <div className="wg-about-image real-photo">
              <img
                src="/brand/owner-photo.jpg"
                alt="Robert Arroyo - Wise Guys Electrical Services"
                className="wg-owner-photo"
              />
            </div>

            <div className="wg-about-text">
              <div className="wg-about-label">Owner • Robert Arroyo</div>

              <h3>
                Trusted electrical work built on experience, craftsmanship, and
                service.
              </h3>

              <p>
                Wise Guys Electrical Services was founded in 2006 and has built a
                reputation for dependable electrical work across residential and
                commercial projects. Based in Sturgis, South Dakota and serving
                Colorado as well, the company brings the same professionalism and
                attention to detail to every job.
              </p>

              <p>
                From homes and remodels to restaurants, offices, and specialty
                electrical projects, Wise Guys is committed to quality
                workmanship, honest communication, and doing the job right.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wg-section">
        <div className="wg-shell">
          <SectionTitle>Our Mission</SectionTitle>

          <div className="wg-mission-panel">
            <p>
              Our mission is to build a company where our people can grow,
              thrive, and take pride in their craft while delivering exceptional
              service to every customer we serve. We accomplish that through
              professionalism, quality workmanship, honest communication, and a
              commitment to doing the job right every time.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="wg-section">
        <div className="wg-shell">
          <SectionTitle>Services</SectionTitle>

          <div className="wg-services-grid">
            {serviceCards.map((card, index) => (
              <article
                key={card.title}
                className={`wg-service-card wg-service-card-${index + 1}`}
              >
                <div className="wg-service-overlay" />
                <div className="wg-service-content">
                  <h3>{card.title}</h3>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="wg-section wg-reviews-section">
        <div className="wg-shell">
          <SectionTitle>Testimonials</SectionTitle>

          <div className="wg-testimonial-gallery">
            {testimonialImages.map((item) => (
              <article key={item.src} className="wg-testimonial-image-card">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="wg-testimonial-full-image"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="wg-section">
        <div className="wg-shell">
          <SectionTitle>Contact Us</SectionTitle>

          <div className="wg-contact-panel">
            <div className="wg-contact-copy">
              <div className="wg-contact-mini-grid">
                <div className="wg-contact-mini-box">
                  <span>Phone</span>
                  <strong>605-269-8584</strong>
                </div>
                <div className="wg-contact-mini-box">
                  <span>Email</span>
                  <strong>RobertA@wiseguyses.com</strong>
                </div>
                <div className="wg-contact-mini-box">
                  <span>Location</span>
                  <strong>Sturgis, SD 57785</strong>
                </div>
                <div className="wg-contact-mini-box">
                  <span>Walk-Throughs</span>
                  <strong>Mon & Fri • 8AM–10AM</strong>
                </div>
              </div>
            </div>

            <div className="wg-form-panel">
              <form className="wg-form" onSubmit={handleSubmit}>
                <div className="wg-form-grid">
                  <div className="wg-field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" placeholder="Your name" />
                  </div>

                  <div className="wg-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input id="phone" name="phone" type="text" placeholder="Your phone number" />
                  </div>

                  <div className="wg-field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" placeholder="Your email" />
                  </div>

                  <div className="wg-field">
                    <label htmlFor="timeline">Time Frame Needed</label>
                    <input
                      id="timeline"
                      name="timeline"
                      type="text"
                      placeholder="ASAP, this month, planning ahead, etc."
                    />
                  </div>
                </div>

                <div className="wg-field">
                  <label htmlFor="job">Brief Job Description / Service Needed</label>
                  <textarea
                    id="job"
                    name="job"
                    rows={6}
                    placeholder="Tell us what type of work you need done"
                  />
                </div>

                <div className="wg-form-actions">
                  <button
                    type="submit"
                    className="wg-btn wg-btn-gold"
                    disabled={formState === "sending"}
                  >
                    {formState === "sending" ? "Sending..." : "Submit Request"}
                  </button>
                </div>

                {formMessage ? (
                  <p
                    className={`wg-form-message ${
                      formState === "success"
                        ? "wg-form-message-success"
                        : "wg-form-message-error"
                    }`}
                  >
                    {formMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="wg-footer">
        <div className="wg-shell">
          <div className="wg-footer-top" />

          <div className="wg-footer-main">
            <a
              href="#top"
              className="wg-footer-wordmark-link"
              aria-label="Wise Guys Electrical Services home"
            >
              <Image
                src="/brand/wordmark.png"
                alt="Wise Guys Electrical Services"
                width={900}
                height={160}
                className="wg-footer-wordmark"
              />
            </a>

            <div className="wg-footer-bottom">
              <span>© 2026 Wise Guys Electrical Services. All rights reserved.</span>
              <span className="wg-footer-divider">•</span>
              <a
                href="https://zero2sixtymediallc.com/"
                target="_blank"
                rel="noreferrer"
                className="wg-credit-link"
              >
                Site designed by Zero2Sixty Media LLC
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}