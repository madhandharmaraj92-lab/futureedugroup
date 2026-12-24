"use client";

import React from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Link } from "../components/Link";
import { SEO } from "../components/SEO";
import { GENLEARNING_PORTAL_URL } from "../data/siteData";

const galleryItems = [
  {
    src: "/assets/images/gallery-gen-learning.png",
    alt: "Gen Learning student illustration",
    title: "Gen Learning",
    description: "Explore the student learning application.",
    category: "LEARNING APP",
    fit: "contain",
    link: GENLEARNING_PORTAL_URL,
    linkText: "Open Gen Learning",
    external: true,
  },
  {
    src: "/assets/images/gallery-aptitude-exam.webp",
    alt: "Illustration of a student taking an exam on a laptop",
    title: "Aptitude exams",
    description: "Discover the school learning and assessment program.",
    category: "ONLINE EXAM",
    fit: "cover",
    link: "/gen-learning-solutions",
    linkText: "Explore school programs",
    external: false,
  },
  {
    src: "/assets/images/gallery-science.png",
    alt: "Illustration of students learning science with a teacher",
    title: "Science learning",
    description: "Building strong foundations in school.",
    category: "SCHOOL FOUNDATION",
    fit: "cover",
  },
  {
    src: "/assets/images/gallery-mentoring.png",
    alt: "Illustration of a student talking with an academic mentor",
    title: "Academic guidance",
    description: "Supporting students as they plan their next step.",
    category: "STUDENT GUIDANCE",
    fit: "cover",
  },
] as const;

export const StudentGalleryPage: React.FC = () => (
  <main>
    <SEO
      title="Student Gallery | Future Edu Group"
      description="Explore illustrative images representing the learning programs offered by Future Edu Group."
      canonicalPath="/student-gallery"
    />
    <Breadcrumbs
      items={[{ name: "Student Gallery", path: "/student-gallery" }]}
      subtitle="Learning Moments"
      title="Student Gallery"
    />
    <section className="student-gallery" aria-labelledby="student-gallery-heading">
      <div className="container">
        <div className="student-gallery-heading">
          <span>LEARNING AT FUTURE EDU</span>
          <h2 id="student-gallery-heading">Explore learning, <em>practice and progress.</em></h2>
          <p>Discover Gen Learning, aptitude exams and academic support through these illustrative images.</p>
        </div>
        <div className="student-gallery-grid">
          {galleryItems.map((item) => (
            <article key={item.src} className="student-gallery-card">
              <div className={`student-gallery-image${item.fit === "contain" ? " student-gallery-image-contained" : ""}`}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
              <div className="student-gallery-copy">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {"link" in item && (item.external ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">{item.linkText} <span aria-hidden="true">→</span><span className="visually-hidden"> (opens in a new tab)</span></a>
                ) : (
                  <Link to={item.link}>{item.linkText} <span aria-hidden="true">→</span></Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </main>
);
