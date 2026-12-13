import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Cloud,
  Code2,
  Globe2,
  GraduationCap,
  Layers3,
  Link2,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  Shield,
  Terminal,
  X,
} from 'lucide-react'
import {
  contactEmail,
  navigation,
  portfolio,
  projectGroups,
  projects,
  skills,
  learningInterests,
  type Project,
  type ProjectGroupId,
} from './data/portfolio'
import InfrastructureVisual from './components/InfrastructureVisual'
import SectionHeading from './components/SectionHeading'
import './App.css'

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SocialLink({
  href,
  label,
  icon,
  className = '',
}: {
  href?: string
  label: string
  icon: ReactNode
  className?: string
}) {
  if (!href) {
    return (
      <span className={`social-link is-unavailable ${className}`} aria-label={`${label} profile URL not configured`}>
        {icon}
        <span>{label}</span>
      </span>
    )
  }

  return (
    <a className={`social-link ${className}`} href={href} target="_blank" rel="noreferrer">
      {icon}
      <span>{label}</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}

function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
        if (currentSection) setActiveSection(currentSection.target.id)
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.2, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Vincent Omondi home">
          <span className="brand-mark">VO</span>
          <span className="brand-copy">
            <strong>{portfolio.shortName}</strong>
            <small>Cloud &amp; Infrastructure</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              className={activeSection === item.id ? 'is-active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
              href={`#${item.id}`}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-connect" href="#contact" onClick={closeMenu}>
            Let&apos;s connect <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  const PreviewIcon = project.icon

  return (
    <div className={`project-preview preview-${project.visual}`} aria-hidden="true">
      <div className="preview-topline">
        <span className="preview-window-dots"><i /><i /><i /></span>
        <span className="preview-label">{project.previewLabel}</span>
        <span className="preview-status"><span /> concept</span>
      </div>
      {project.visual === 'sentinel' ? (
        <div className="sentinel-visual">
          <div className="sentinel-orbit orbit-one" />
          <div className="sentinel-orbit orbit-two" />
          <div className="sentinel-core"><Shield size={29} strokeWidth={1.5} /></div>
          <div className="sentinel-node node-iam"><LockKeyhole size={15} /><span>IAM</span></div>
          <div className="sentinel-node node-ec2"><Server size={15} /><span>EC2</span></div>
          <div className="sentinel-node node-trail"><Terminal size={15} /><span>CloudTrail</span></div>
          <div className="sentinel-caption">security signal monitoring</div>
        </div>
      ) : (
        <div className="generic-project-visual">
          <div className="project-visual-icon"><PreviewIcon size={28} strokeWidth={1.5} /></div>
          <div className="visual-lines"><span /><span /><span /></div>
          <span className="visual-center">{project.visualTitle}</span>
          <div className="visual-connector connector-left" />
          <div className="visual-connector connector-right" />
          <div className="visual-node visual-node-left"><span /><span /></div>
          <div className="visual-node visual-node-right"><span /><span /></div>
        </div>
      )}
      <span className="preview-placeholder">Project visual · add screenshot</span>
    </div>
  )
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={`project-card ${featured ? 'project-featured' : ''}`}>
      <ProjectPreview project={project} />
      <div className="project-content">
        <div className="project-heading-row">
          <div>
            <div className="project-overline">
              <span className="project-category">{project.category}</span>
              {featured && <span className="featured-label">FEATURED</span>}
            </div>
            <h3>{project.name}</h3>
          </div>
          <span className="project-number">{project.number}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights" aria-label={`${project.name} technical areas`}>
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <div className="project-footer">
          <div className="project-tech" aria-label="Technologies">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          {project.repositoryUrl ? (
            <a className="project-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
              <Code2 size={16} aria-hidden="true" /> View repository <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="documentation-note"><BookOpen size={14} aria-hidden="true" /> Documentation coming soon</span>
          )}
        </div>
        {project.supportedFileTypes && (
          <details className="project-formats">
            <summary>Supported file types</summary>
            <p>{project.supportedFileTypes.join(', ')}</p>
          </details>
        )}
        {project.scopeNote && <p className="project-scope-note">{project.scopeNote}</p>}
      </div>
    </article>
  )
}

function App() {
  const [activeProjectGroup, setActiveProjectGroup] = useState<ProjectGroupId | 'all'>('all')
  const visibleProjectGroups = projectGroups
    .filter((group) => activeProjectGroup === 'all' || group.id === activeProjectGroup)
    .map((group) => ({
      ...group,
      projects: projects.filter((project) => project.group === group.id),
    }))
    .filter((group) => group.projects.length > 0)
  const visibleProjectCount = visibleProjectGroups.reduce((total, group) => total + group.projects.length, 0)

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-frame">
        <SiteNav />
        <main id="main-content">
          <section className="hero-section section-wrap" id="home">
            <div className="hero-grid">
              <div className="hero-copy">
                <Reveal>
                  <div className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING &amp; COLLABORATION</div>
                  <p className="hero-role">{portfolio.professionalTitle}</p>
                  <h1>Building the infrastructure behind <span>tomorrow&apos;s technology.</span></h1>
                  <p className="hero-intro">
                    I&apos;m {portfolio.name}, an Applied Computer Science student passionate about Cloud Computing,
                    AWS Infrastructure, Networking and Cybersecurity. I enjoy building, deploying and exploring practical
                    technology solutions.
                  </p>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#projects">Explore my projects <ArrowRight size={16} /></a>
                    <a className="button button-quiet" href="#contact">Contact me <ArrowDownRight size={16} /></a>
                  </div>
                </Reveal>

                <Reveal className="hero-facts" delay={0.12}>
                  <div className="hero-fact"><MapPin size={16} /><span>{portfolio.location}</span></div>
                  <div className="fact-divider hidden sm:block" />
                  <div className="hero-fact"><GraduationCap size={17} /><span>Third-year student</span></div>
                  <div className="fact-divider" />
                  <div className="hero-fact"><Cloud size={16} /><span>Cloud &amp; infrastructure</span></div>
                </Reveal>
              </div>
              <Reveal className="hero-art-wrap" delay={0.16}>
                <InfrastructureVisual />
              </Reveal>
            </div>
            <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={14} /></a>
            <div className="hero-index"><span>01</span> / 06</div>
          </section>

          <section className="about-section section-wrap section-spacing" id="about">
            <Reveal>
              <SectionHeading index="01" kicker="A little about me" title="Engineering my way into the cloud." />
            </Reveal>
            <div className="about-grid">
              <Reveal className="about-lead">
                <p className="lead-statement">
                  Curious about what happens <span>under the interface</span> — and committed to learning how to build it better.
                </p>
                <a className="text-link" href="#journey">Follow my learning journey <ArrowRight size={15} /></a>
              </Reveal>
              <Reveal className="about-details" delay={0.1}>
                <p>
                  I&apos;m studying for a {portfolio.education.degree} at {portfolio.education.institution}, where my curiosity has
                  led me toward cloud computing and infrastructure engineering. I want to understand the systems that
                  keep applications available, connected and secure.
                </p>
                <p>
                  Through practical AWS exploration and Linux administration, I&apos;m learning by configuring real
                  environments, troubleshooting what breaks and documenting what I discover. Networking and cloud
                  security are a natural extension of that curiosity: the details matter, from an IP range to an access
                  policy.
                </p>
                <p>
                  I&apos;m at the beginning of my engineering journey, and I&apos;m deliberate about building useful skills
                  through hands-on projects, consistent practice and continuous learning.
                </p>
                <div className="about-signoff"><span className="signature-line" /> A practical mindset. A systems perspective.</div>
              </Reveal>
            </div>
          </section>

          <section className="skills-section section-wrap section-spacing" id="skills">
            <Reveal>
              <SectionHeading
                index="02"
                kicker="Technical toolkit"
                title="Tools I’m learning to build with."
                description="A growing set of practical technologies and fundamentals I’m exploring through coursework and hands-on projects."
              />
            </Reveal>
            <div className="skills-grid">
              {skills.map((group, index) => {
                const SkillIcon = group.icon
                return (
                  <Reveal className="skill-card" key={group.title} delay={index * 0.06}>
                    <div className="skill-card-top">
                      <span className="skill-icon"><SkillIcon size={18} strokeWidth={1.7} /></span>
                      <span className="skill-count">{String(group.items.length).padStart(2, '0')} AREAS</span>
                    </div>
                    <h3>{group.title}</h3>
                    <ul className="skill-list">
                      {group.items.map((skill) => <li key={skill}><span className="skill-bullet" />{skill}</li>)}
                    </ul>
                  </Reveal>
                )
              })}
            </div>
          </section>

          <section className="projects-section section-wrap section-spacing" id="projects">
            <Reveal className="projects-title-row">
              <SectionHeading
                index="03"
                kicker="Selected work"
                title="Learning by building."
                description="Practical explorations of cloud platforms, Linux systems and secure infrastructure. Each project is a step toward deeper understanding."
              />
              <div className="projects-aside"><span className="status-dot" /> {projects.length} PROJECTS</div>
            </Reveal>
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              <button
                type="button"
                className={`project-filter ${activeProjectGroup === 'all' ? 'is-active' : ''}`}
                aria-pressed={activeProjectGroup === 'all'}
                onClick={() => setActiveProjectGroup('all')}
              >
                All projects <span>{projects.length}</span>
              </button>
              {projectGroups.map((group) => {
                const count = projects.filter((project) => project.group === group.id).length
                return (
                  <button
                    key={group.id}
                    type="button"
                    className={`project-filter ${activeProjectGroup === group.id ? 'is-active' : ''}`}
                    aria-pressed={activeProjectGroup === group.id}
                    onClick={() => setActiveProjectGroup(group.id)}
                  >
                    {group.label} <span>{count}</span>
                  </button>
                )
              })}
            </div>
            <p className="sr-only" aria-live="polite">{visibleProjectCount} projects shown</p>
            <div className="project-groups">
              {visibleProjectGroups.map((group) => (
                <section key={group.id} className="project-group" aria-labelledby={`project-group-${group.id}`}>
                  <div className="project-group-heading">
                    <div>
                      <h3 id={`project-group-${group.id}`}>{group.label}</h3>
                      <p>{group.description}</p>
                    </div>
                    <span>{String(group.projects.length).padStart(2, '0')} PROJECTS</span>
                  </div>
                  <div className="project-grid">
                    {group.projects.map((project, index) => (
                      <Reveal key={project.name} delay={index * 0.04}>
                        <ProjectCard project={project} featured={project.featured} />
                      </Reveal>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section className="journey-section section-wrap section-spacing" id="journey">
            <Reveal>
              <SectionHeading
                index="04"
                kicker="The learning never stops"
                title="Currently exploring."
                description="These are active learning interests—not certifications or claims of professional expertise."
              />
            </Reveal>
            <div className="journey-grid">
              <Reveal className="journey-note">
                <div className="journey-note-icon"><Layers3 size={21} /></div>
                <span className="micro-label">NEXT UP / ALWAYS LEARNING</span>
                <h3>One layer at a time.</h3>
                <p>Building a stronger foundation by connecting the moving parts: compute, networks, operating systems and automation.</p>
                <div className="journey-line" />
              </Reveal>
              <div className="interest-list">
                {learningInterests.map((interest, index) => (
                  <Reveal key={interest} delay={index * 0.035}>
                    <div className="interest-item"><span className="interest-index">{String(index + 1).padStart(2, '0')}</span><span>{interest}</span><ChevronRight size={15} /></div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="education-section section-wrap section-spacing" id="education">
            <Reveal>
              <SectionHeading index="05" kicker="Education" title="Building the foundations." />
            </Reveal>
            <Reveal className="education-card">
              <div className="education-icon"><GraduationCap size={22} /></div>
              <div className="education-main">
                <span className="micro-label">EDUCATION</span>
                <h3>{portfolio.education.institution}</h3>
                <p>{portfolio.education.degree}</p>
              </div>
              <div className="education-status">
                <span>{portfolio.education.years}</span>
                <span className="current-study"><span className="status-dot" /> {portfolio.education.currentYear}</span>
              </div>
            </Reveal>
          </section>

          <section className="contact-section section-wrap section-spacing" id="contact">
            <Reveal className="contact-panel">
              <div className="contact-orb orb-a" />
              <div className="contact-orb orb-b" />
              <div className="contact-main">
                <span className="micro-label"><span className="status-dot" /> GET IN TOUCH</span>
                <h2>Let&apos;s build something <span>meaningful.</span></h2>
                <p>
                  I&apos;m always interested in connecting with technology professionals, engineers, mentors and
                  organizations working in cloud computing, networking, software development and infrastructure.
                </p>
                <div className="contact-actions">
                  <a className="button button-primary" href={`mailto:${contactEmail}`}>Send an email <ArrowUpRight size={16} /></a>
                  <SocialLink href={portfolio.social.github} label="GitHub" icon={<Code2 size={16} />} className="contact-social" />
                  <SocialLink href={portfolio.social.linkedin} label="LinkedIn" icon={<Link2 size={16} />} className="contact-social" />
                </div>
              </div>
              <div className="contact-details">
                <div className="contact-detail"><span className="contact-detail-icon"><Mail size={16} /></span><div><small>EMAIL</small><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Phone size={16} /></span><div><small>PHONE</small><a href={`tel:${portfolio.phoneLink}`}>{portfolio.phone}</a></div></div>
                <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={16} /></span><div><small>LOCATION</small><span>{portfolio.location}</span></div></div>
              </div>
            </Reveal>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <div className="footer-top">
            <a className="footer-brand" href="#home">{portfolio.name}<span>Building knowledge. Engineering solutions. Exploring the cloud.</span></a>
            <div className="footer-links">
              <SocialLink href={portfolio.social.github} label="GitHub" icon={<Code2 size={15} />} />
              <SocialLink href={portfolio.social.linkedin} label="LinkedIn" icon={<Link2 size={15} />} />
              <a className="social-link" href={`mailto:${contactEmail}`}><Mail size={15} /><span>Email</span><ArrowUpRight size={14} /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {portfolio.name}</span>
            <a href="#home">Back to top <ArrowUpRight size={13} /></a>
            <span className="footer-location"><Globe2 size={13} /> Busia, Kenya</span>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
