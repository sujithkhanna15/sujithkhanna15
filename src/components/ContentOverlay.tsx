import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  hero,
  projects,
  internships,
  publications,
  certificates,
  socialLinks,
  education,
  technicalSkills,
  extracurriculars,
  domainColors,
} from '../data/portfolioData'
import ProjectCard from './ProjectCard'
import { scrollToOffset } from '../utils/scrollStore'

/**
 * ContentOverlay — HTML sections rendered inside Drei's <Scroll html> container.
 *
 * Uses pure CSS positioning within the scroll container. Sections are placed
 * at absolute positions matching the scroll offsets defined in the Navbar.
 *
 * With pages=11, the scroll travel is (pages-1) = 10 viewport heights.
 * A section at offset X is placed at top = X * 10 * 100vh.
 */

const PAGES = 11

/** Convert a normalized offset (0–1) to a CSS top value in vh */
function sectionTop(offset: number): string {
  return `${offset * (PAGES - 1) * 100}vh`
}

export default function ContentOverlay() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [selectedInternshipId, setSelectedInternshipId] = useState<string | null>(null)

  return (
    <>
      {/* ===== SECTION 1: Hero ===== */}
      <div
        className="scroll-section scroll-section--right"
        style={{ top: sectionTop(0.0) }}
      >
        <div className="overlay-hero">
          <p className="overlay-hero__label">BANGALORE, INDIA</p>
          <h1 className="overlay-hero__title">{hero.name}</h1>
          <p className="overlay-hero__role">{hero.subtitle}</p>
          <div className="overlay-hero__links" style={{ marginTop: '0.6rem', marginBottom: '0.4rem' }}>
            {hero.highlights.map((item) => (
              <span key={item} className="skill-pill" style={{ fontSize: '0.72rem' }}>
                {item}
              </span>
            ))}
          </div>
          <p className="overlay-hero__subtitle">Scroll down to explore ↓</p>

          <div className="overlay-hero__links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('mailto') || link.url.startsWith('tel') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="overlay-hero__link-pill"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 2: Professional Summary ===== */}
      <div
        className="scroll-section scroll-section--left"
        style={{ top: sectionTop(0.1) }}
      >
        <div className="overlay-section">
          <h2 className="overlay-section__heading">Professional Summary</h2>
          <p className="summary-text">{hero.summary}</p>
          <ul className="project-detail-desc" style={{ marginTop: '1rem' }}>
            {hero.summaryPillars.map((pillar, i) => (
              <li key={i}>{pillar}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== SECTION 3: Education ===== */}
      <div
        className="scroll-section scroll-section--right"
        style={{ top: sectionTop(0.2) }}
      >
        <div className="overlay-section">
          <h2 className="overlay-section__heading">Education</h2>
          <div className="overlay-education">
            {education.map((edu) => (
              <div key={edu.id} className="edu-card">
                <div className="edu-card__header">
                  <h3 className="edu-card__degree">{edu.degree}</h3>
                  <span className="edu-card__period">{edu.period}</span>
                </div>
                <p className="edu-card__institution">{edu.institution}</p>
                {edu.focus && (
                  <p className="edu-card__cgpa" style={{ color: '#94a3b8', fontWeight: 400 }}>
                    {edu.focus}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 4: Technical Skills ===== */}
      <div
        className="scroll-section scroll-section--left scroll-section--tall"
        style={{ top: sectionTop(0.3) }}
      >
        <div className="overlay-section">
          <div className="overlay-section__header-sticky">
            <h2 className="overlay-section__heading">Technical Skills</h2>
          </div>
          <div className="overlay-skills">
            {technicalSkills.map((cat) => (
              <div key={cat.category} className="skill-group">
                <h3 className="skill-group__title">{cat.category}</h3>
                <div className="skill-group__tags">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 5: Internship ===== */}
      <div
        className="scroll-section scroll-section--right scroll-section--tall"
        style={{ top: sectionTop(0.4) }}
      >
        <div className="overlay-section">
          <div className="overlay-section__header-sticky">
            <h2 className="overlay-section__heading">Professional Experience</h2>
          </div>
          <AnimatePresence mode="wait">
            {selectedInternshipId === null ? (
              <motion.div
                key="internship-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="overlay-projects-grid"
              >
                {internships.map((internship, i) => (
                  <ProjectCard
                    key={internship.id}
                    project={internship}
                    index={i}
                    onClick={() => {
                      setSelectedInternshipId(internship.id)
                      scrollToOffset(0.4)
                    }}
                  />
                ))}
              </motion.div>
            ) : (
              (() => {
                const selectedInternship = internships.find((item) => item.id === selectedInternshipId)
                if (!selectedInternship) return null
                const accent = domainColors[selectedInternship.domain] ?? '#7c3aed'
                return (
                  <motion.div
                    key="internship-detail"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="project-detail-view"
                  >
                    <button
                      className="project-detail-back"
                      onClick={() => {
                        setSelectedInternshipId(null)
                        scrollToOffset(0.4)
                      }}
                    >
                      ← Back to Experience
                    </button>
                    <div
                      className="project-detail-card"
                      style={{ '--card-accent': accent } as React.CSSProperties}
                    >
                      <div className="project-detail-header">
                        <div
                          className="project-card__tech-dot"
                          style={{ backgroundColor: accent } as React.CSSProperties}
                        />
                        <div className="project-detail-meta">
                          <h3 className="project-detail-title">{selectedInternship.title}</h3>
                          {selectedInternship.company && (
                            <p className="project-detail-company">
                              {selectedInternship.role ? `${selectedInternship.role} • ${selectedInternship.company}` : selectedInternship.company}
                            </p>
                          )}
                          <div className="project-card__badges">
                            <span className="project-card__year">{selectedInternship.period ?? selectedInternship.year}</span>
                            <span
                              className="project-card__domain"
                              style={{ borderColor: accent, color: accent }}
                            >
                              {selectedInternship.domain}
                            </span>
                          </div>
                        </div>
                      </div>

                      <ul className="project-detail-desc">
                        {selectedInternship.description.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>

                      <div className="project-detail-tags">
                        {selectedInternship.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="project-card__tag"
                            style={{
                              borderColor: `${accent}40`,
                              background: `${accent}15`,
                              color: accent,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {selectedInternship.githubLink && (
                        <a
                          href={selectedInternship.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-detail-link"
                        >
                          View Work / Repo →
                        </a>
                      )}
                    </div>
                  </motion.div>
                )
              })()
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ===== SECTION 6: Projects ===== */}
      <div
        className="scroll-section scroll-section--left scroll-section--tall"
        style={{ top: sectionTop(0.5) }}
      >
        <div className="overlay-section">
          <div className="overlay-section__header-sticky">
            <h2 className="overlay-section__heading">Technical Projects</h2>
          </div>
          <AnimatePresence mode="wait">
            {selectedProjectId === null ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="overlay-projects-grid"
              >
                {projects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    onClick={() => {
                      setSelectedProjectId(project.id)
                      scrollToOffset(0.5)
                    }}
                  />
                ))}
              </motion.div>
            ) : (
              (() => {
                const selectedProject = projects.find((p) => p.id === selectedProjectId)
                if (!selectedProject) return null
                const accent = domainColors[selectedProject.domain] ?? '#7c3aed'
                return (
                  <motion.div
                    key="detail"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="project-detail-view"
                  >
                    <button
                      className="project-detail-back"
                      onClick={() => {
                        setSelectedProjectId(null)
                        scrollToOffset(0.5)
                      }}
                    >
                      ← Back to Projects
                    </button>
                    <div
                      className="project-detail-card"
                      style={{ '--card-accent': accent } as React.CSSProperties}
                    >
                      <div className="project-detail-header">
                        <div
                          className="project-card__tech-dot"
                          style={{ backgroundColor: accent } as React.CSSProperties}
                        />
                        <div className="project-detail-meta">
                          <h3 className="project-detail-title">{selectedProject.title}</h3>
                          {selectedProject.company && (
                            <p className="project-detail-company">{selectedProject.company}</p>
                          )}
                          <div className="project-card__badges">
                            <span className="project-card__year">{selectedProject.period ?? selectedProject.year}</span>
                            <span
                              className="project-card__domain"
                              style={{ borderColor: accent, color: accent }}
                            >
                              {selectedProject.domain}
                            </span>
                          </div>
                        </div>
                      </div>

                      <ul className="project-detail-desc">
                        {selectedProject.description.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>

                      <div className="project-detail-tags">
                        {selectedProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="project-card__tag"
                            style={{
                              borderColor: `${accent}40`,
                              background: `${accent}15`,
                              color: accent,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {selectedProject.githubLink && (
                        <a
                          href={selectedProject.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-detail-link"
                        >
                          View on GitHub →
                        </a>
                      )}
                    </div>
                  </motion.div>
                )
              })()
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ===== SECTION 7: Publications ===== */}
      <div
        className="scroll-section scroll-section--right"
        style={{ top: sectionTop(0.7) }}
      >
        <div className="overlay-section">
          <h2 className="overlay-section__heading">Publications</h2>
          <div className="overlay-publications">
            {publications.map((pub) => (
              <div key={pub.id} className="publication-card">
                <div className="publication-card__header">
                  <h3 className="publication-card__title">{pub.title}</h3>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="publication-card__conf">{pub.conference}</span>
                    {pub.period && (
                      <span className="project-card__year">{pub.period}</span>
                    )}
                  </div>
                </div>
                <ul className="publication-card__desc">
                  {pub.description.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                {pub.link && (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="publication-card__link"
                  >
                    Read Paper →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 8: Certificates ===== */}
      <div
        className="scroll-section scroll-section--left"
        style={{ top: sectionTop(0.8) }}
      >
        <div className="overlay-section">
          <h2 className="overlay-section__heading">Certifications</h2>
          <div className="overlay-certificates">
            {certificates.map((cert) => (
              <div key={cert.id} className="cert-card">
                <div className="cert-card__header">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <div className="cert-card__meta">
                    <span className="cert-card__org">{cert.organization}</span>
                    {(cert.period ?? cert.year) && (
                      <span className="cert-card__year">{cert.period ?? cert.year}</span>
                    )}
                  </div>
                </div>
                <p className="cert-card__desc">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 9: Extracurriculars ===== */}
      <div
        className="scroll-section scroll-section--right"
        style={{ top: sectionTop(0.9) }}
      >
        <div className="overlay-section">
          <h2 className="overlay-section__heading">Areas of Interest</h2>
          <div className="overlay-extras">
            {extracurriculars.map((item, i) => (
              <div key={i} className="extra-pill">
                {item.activity}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== SECTION 10: Contact ===== */}
      <div
        className="scroll-section scroll-section--center"
        style={{ top: sectionTop(1.0) }}
      >
        <div className="overlay-section overlay-contact">
          <h2 className="overlay-section__heading">Let's Connect</h2>
          <p className="overlay-contact__intro">
            Feel free to reach out via the form below or any of the platforms!
          </p>

          {/* Contact Form — opens default email client */}
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const data = new FormData(form)
              const name = String(data.get('name') ?? '')
              const email = String(data.get('email') ?? '')
              const phone = String(data.get('phone') ?? '')
              const subject = String(data.get('subject') ?? 'Portfolio Inquiry')
              const message = String(data.get('message') ?? '')
              const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
              window.location.href = `mailto:sujithkhanna15@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
              form.reset()
              const status = form.querySelector('.form-status') as HTMLElement
              if (status) {
                status.textContent = 'Opening your email client...'
                status.style.opacity = '1'
                setTimeout(() => { status.style.opacity = '0' }, 3000)
              }
            }}
          >
            <div className="contact-form__row">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="contact-form__input"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="contact-form__input"
              />
            </div>
            <div className="contact-form__row">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                className="contact-form__input"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="contact-form__input"
              />
            </div>
            <textarea
              name="message"
              rows={4}
              placeholder="Your Message"
              required
              className="contact-form__textarea"
            />
            <div className="contact-form__actions">
              <button type="submit" className="contact-form__submit">
                Send Message →
              </button>
              <span className="form-status" style={{ opacity: 0 }}>Opening your email client...</span>
            </div>
          </form>

          {/* Social Links */}
          <div className="overlay-contact__links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.url.startsWith('mailto') || link.url.startsWith('tel') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="overlay-contact__link"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <p className="overlay-contact__footer">© 2026 {hero.name} • {hero.location}</p>
        </div>
      </div>
    </>
  )
}
