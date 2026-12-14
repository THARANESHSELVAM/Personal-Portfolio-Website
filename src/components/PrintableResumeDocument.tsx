import React from "react";
import { ProfileState, Project } from "@/data/profile";

interface PrintableResumeDocumentProps {
  profile: ProfileState;
  projects: Project[];
}

function getProjectStatusLabel(project: Project): string {
  if (project.status) return project.status;
  if (project.id === "personal-portfolio") return "Live Application";
  if (project.id === "land-stack") return "Early-Stage Concept";
  if (project.id === "ai-ml-projects") return "Learning Focus";
  return project.domainTag;
}

/**
 * Dedicated, print-only A4 ATS-friendly résumé document.
 * Rendered hidden on screen and isolated as the sole visible document during @media print.
 */
export function PrintableResumeDocument({ profile, projects }: PrintableResumeDocumentProps) {
  const locationText = "Coimbatore, Tamil Nadu, India";
  const githubUrl = profile.contact?.github || "https://github.com/THARANESHSELVAM";
  const githubHandle = githubUrl.replace(/^https?:\/\/(www\.)?/, "");
  const livePortfolioUrl = projects.find((p) => p.id === "personal-portfolio")?.liveUrl;
  const livePortfolioDisplay = livePortfolioUrl
    ? livePortfolioUrl.replace(/^https?:\/\/(www\.)?/, "")
    : null;

  const summaryText =
    profile.resume?.summary ||
    "Integrated M.Tech in Computer Science and Engineering candidate at Sri Krishna College of Engineering and Technology (2025–2030) with hands-on experience building modern, responsive web applications using Next.js, React, TypeScript, and Tailwind CSS with AI-assisted workflows. Eager to solve real-world problems through clean code, structured learning, and engineering fundamentals.";

  const educationList = profile.resume?.education || [];
  const certifications = profile.resume?.certifications || [];

  return (
    <article
      id="printable-resume-root"
      aria-label="Printable ATS Résumé"
      className="printable-resume-doc hidden print:block"
    >
      {/* 1. Candidate Header */}
      <div className="printable-resume-header">
        <h1 className="printable-resume-name">{profile.name}</h1>
        <p className="printable-resume-title">
          Integrated M.Tech CSE Student | Aspiring Software Engineer
        </p>
        <p className="printable-resume-contact">
          <span>{locationText}</span>
          <span className="printable-sep" aria-hidden="true"> | </span>
          <a href={githubUrl}>{githubHandle}</a>
          {livePortfolioDisplay ? (
            <>
              <span className="printable-sep" aria-hidden="true"> | </span>
              <a href={livePortfolioUrl}>{livePortfolioDisplay}</a>
            </>
          ) : null}
          {profile.contact?.email ? (
            <>
              <span className="printable-sep" aria-hidden="true"> | </span>
              <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
            </>
          ) : null}
          {profile.contact?.linkedin ? (
            <>
              <span className="printable-sep" aria-hidden="true"> | </span>
              <a href={profile.contact.linkedin}>
                {profile.contact.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </>
          ) : null}
        </p>
      </div>

      {/* 2. Professional Summary */}
      <section className="printable-resume-section">
        <h2 className="printable-resume-heading">Professional Summary</h2>
        <p className="printable-resume-text">{summaryText}</p>
      </section>

      {/* 3. Education */}
      {educationList.length > 0 && (
        <section className="printable-resume-section">
          <h2 className="printable-resume-heading">Education</h2>
          <div className="printable-resume-stack">
            {educationList.map((edu, idx) => (
              <div key={idx} className="printable-resume-entry">
                <div className="printable-resume-row">
                  <h3 className="printable-resume-entry-title">
                    {edu.degree.includes("Five-Year") ? edu.degree : `Five-Year ${edu.degree}`}
                  </h3>
                  <span className="printable-resume-meta">{edu.year} · Pursuing</span>
                </div>
                <p className="printable-resume-subtext">{edu.institution} — Coimbatore, Tamil Nadu</p>
                <p className="printable-resume-text">
                  Curriculum Focus: Foundational Computer Science, Discrete Mathematics, Data Structures, Algorithms, and Software Engineering Principles.
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Technical Skills */}
      <section className="printable-resume-section">
        <h2 className="printable-resume-heading">Technical Skills</h2>
        <ul className="printable-resume-kv-list">
          <li>
            <strong>Programming Languages:</strong> TypeScript, JavaScript (ES6+), Python (Foundations), HTML5, CSS3, SQL
          </li>
          <li>
            <strong>Frontend Development:</strong> Next.js 16 (App Router), React 19, Tailwind CSS v4, Responsive UI Architecture
          </li>
          <li>
            <strong>Backend &amp; Data Concepts:</strong> Node.js (Foundations), RESTful API Concepts, Relational Data Modeling, LocalStorage Persistence
          </li>
          <li>
            <strong>Tools &amp; Workflows:</strong> Git, GitHub, VS Code, Antigravity (AI-assisted engineering environment), Vercel Edge Platform, npm
          </li>
          <li>
            <strong>Conceptual Study Areas:</strong> Geospatial Systems (GIS Concepts), Machine Learning &amp; Data Science Fundamentals
          </li>
        </ul>
      </section>

      {/* 5. Projects & Conceptual Studies */}
      <section className="printable-resume-section">
        <h2 className="printable-resume-heading">Projects &amp; Conceptual Studies</h2>
        <div className="printable-resume-stack">
          {projects.map((proj) => {
            const statusLabel = getProjectStatusLabel(proj);
            return (
              <div key={proj.id} className="printable-resume-entry">
                <div className="printable-resume-row">
                  <h3 className="printable-resume-entry-title">
                    {proj.title}{" "}
                    <span className="printable-resume-tag">[{statusLabel}]</span>
                  </h3>
                  <span className="printable-resume-meta">{proj.techStack.join(" · ")}</span>
                </div>
                <p className="printable-resume-text">{proj.solution}</p>
                {proj.id === "personal-portfolio" && (
                  <ul className="printable-resume-bullets">
                    <li>
                      Built with Next.js 16 App Router, React 19, strict TypeScript, and Tailwind CSS v4 featuring light/dark themes and responsive navigation.
                    </li>
                    <li>
                      Implemented dynamic plain-text ATS résumé export, A4 PDF print isolation, and a separate client-side developer workspace (/workspace) with GitHub repository integration.
                    </li>
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Engineering Experience & Project Contributions */}
      <section className="printable-resume-section">
        <h2 className="printable-resume-heading">Engineering Experience &amp; Project Contributions</h2>
        <div className="printable-resume-stack">
          <div className="printable-resume-entry">
            <div className="printable-resume-row">
              <h3 className="printable-resume-entry-title">
                Portfolio Application Developer — Personal Portfolio Website
              </h3>
              <span className="printable-resume-meta">2026</span>
            </div>
            <ul className="printable-resume-bullets">
              <li>
                Designed, structured, and deployed an interactive personal portfolio using Next.js 16, React 19, TypeScript, and Tailwind CSS with Antigravity AI-assisted workflows.
              </li>
              <li>
                Reviewed generated code, verified client-side persistence, separated public recruiter views from the sandbox workspace, and validated build/lint/accessibility checks.
              </li>
            </ul>
          </div>

          <div className="printable-resume-entry">
            <div className="printable-resume-row">
              <h3 className="printable-resume-entry-title">
                Project Researcher — Land Stack Concept
              </h3>
              <span className="printable-resume-meta">2026 (Early-Stage Concept)</span>
            </div>
            <ul className="printable-resume-bullets">
              <li>
                Explored conceptual GIS land governance workflows, spatial database schema modeling, and cadastral parcel boundary verification concepts.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Certifications & Technical Training */}
      {certifications.length > 0 && (
        <section className="printable-resume-section">
          <h2 className="printable-resume-heading">Technical Training &amp; Certifications</h2>
          <ul className="printable-resume-bullets">
            {certifications.map((cert, idx) => (
              <li key={idx}>{cert}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
