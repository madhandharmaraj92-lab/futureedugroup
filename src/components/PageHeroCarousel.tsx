"use client";

import React, { useEffect, useState } from "react";
import { Link } from "./Link";

const slides = [
  {
    eyebrow: "School Integrated Program",
    title: "Stronger foundations.",
    emphasis: "Brighter futures.",
    description: "Bring foundation learning, assessments and student progress together for your school.",
    features: ["Textbooks from pre-primary to Class 5", "IIT Foundation for Classes 6 to 9", "Assessments and performance analysis"],
    image: "/assets/images/hero-foundation-learning.png",
    alt: "Illustration of students learning together in a classroom",
    note: "Learning for a brighter tomorrow.",
    link: "/gen-learning-solutions",
    linkText: "Explore school programs",
  },
  {
    eyebrow: "Future Edu Solutions",
    title: "Your next degree.",
    emphasis: "A clearer path.",
    description: "Explore undergraduate and postgraduate study options with guidance through the admission process.",
    features: ["Undergraduate and postgraduate programs", "Guidance for students and working professionals", "Admission and documentation support"],
    image: "/assets/images/hero-degree-guidance.png",
    alt: "Illustration of a student speaking with an academic adviser",
    note: "Support for your next step.",
    link: "/edu-solutions",
    linkText: "Explore higher education",
  },
  {
    eyebrow: "Future Gen Classes",
    title: "Learning that grows",
    emphasis: "with every student.",
    description: "Support classroom learning with foundation practice, assessments and English communication.",
    features: ["Mathematics and science foundations", "Practice and regular assessments", "Interactive English language learning"],
    image: "/assets/images/hero-english-learning.png",
    alt: "Illustration of students practising conversation with a teacher",
    note: "Practice. Learn. Grow.",
    link: "/gen-learning-solutions",
    linkText: "Explore Future Gen Classes",
  },
];

export const PageHeroCarousel: React.FC<{ variant: "home" }> = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (hovered || focused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [hovered, focused]);
  const slide = slides[active];
  return (
    <section className="school-hero" aria-label="Our education programs" aria-roledescription="carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="container school-hero-inner">
        <div className="school-hero-copy">
          <span className="school-hero-eyebrow">{slide.eyebrow}</span>
          <h1>{slide.title} <em>{slide.emphasis}</em></h1>
          <p>{slide.description}</p>
          <ul className="school-hero-features">{slide.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <div className="school-hero-actions">
            <Link to={slide.link}>{slide.linkText}</Link>
            <Link to="/contact-us">Contact us <span aria-hidden="true">→</span></Link>
          </div>

        </div>
        <div className="school-hero-image">
          <img src={slide.image} alt={slide.alt} width="1672" height="941" fetchPriority={active === 0 ? "high" : "auto"} />
          <div className="school-hero-image-note"><span>{slide.eyebrow.toUpperCase()}</span><strong>{slide.note}</strong></div>
        </div>
      </div>
    </section>
  );
};
