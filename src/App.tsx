import Resume from "./Resume";

import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useLocation,
} from "react-router-dom";

import { motion } from "motion/react";

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  profile,
  experiences,
  projects,
  education,
  organizations,
  skillGroups,
  certificates,
} from "./portfolio";

import type { PortfolioItem } from "./portfolio";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Photo({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="photo-fallback">
        <span>H.</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", to: "/" },
    { label: "Experience", to: "/experience" },
    { label: "Projects", to: "/projects" },
    { label: "Credentials", to: "/credentials" },
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          humaida<span>.</span>
        </Link>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
          >
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function SectionTitle({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        {number} / {label}
      </p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero container">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <p className="eyebrow">
          Electrical Engineering / Indonesia
        </p>

        <p className="hero-intro">Hello, I'm</p>

        <h1>Humaida.</h1>

        <h2>
          Electrical engineering,
          <br />
          <em>research & innovation.</em>
        </h2>

        <p className="hero-description">
          Assistant Electrical Engineer at{" "}
          <strong>{profile.company}</strong>.
          Interested in instrumentation, industrial
          control, and sustainable energy systems.
        </p>

        <div className="hero-actions">
          <Link to="/experience" className="button">
            Explore my work
            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/resume"
            className="text-link"
          >
            View résumé <FileText size={16} />
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
      >
        <div className="portrait">
          <Photo src={profile.image} alt="Professional portrait" />
        </div>

        <div className="photo-caption">
          <span>01 / Humaida</span>
          <span>Electrical Engineer</span>
        </div>
      </motion.div>
    </section>
  );
}

function ExperienceRow({
  item,
}: {
  item: PortfolioItem;
}) {
  return (
    <Link
      to={`/experience/${item.id}`}
      className="experience-row"
    >
      <div className="experience-date">
        {item.period}
      </div>

      <div className="experience-info">
        <h3>{item.title}</h3>
        <p>{item.organization}</p>
        <span>{item.category}</span>
      </div>

      {item.images.length > 0 && (
        <div className="experience-thumbnail">
          <Photo
            src={item.images[0]}
            alt={item.organization}
          />
        </div>
      )}

      <ArrowUpRight
        size={23}
        className="row-arrow"
      />
    </Link>
  );
}

function ProjectCard({
  item,
  index,
}: {
  item: PortfolioItem;
  index: number;
}) {
  return (
    <Link
      to={`/projects/${item.id}`}
      className="project-card"
    >
      <div className="project-image">
        {item.images.length > 0 ? (
          <Photo
            src={item.images[0]}
            alt={item.title}
          />
        ) : (
          <div className="project-type">
            <span>0{index + 1} / Research</span>
            <h3>{item.title}</h3>
            <p>{item.category}</p>
          </div>
        )}
      </div>

      <div className="project-meta">
        <div>
          <p className="eyebrow">
            {item.category} · {item.period}
          </p>
          <h3>{item.title}</h3>
          <p>{item.organization}</p>
        </div>
        <ArrowUpRight size={22} />
      </div>
    </Link>
  );
}

function Home() {
  return (
    <>
      <Hero />

      <section className="section about-section">
        <div className="container about-grid">
          <SectionTitle
            number="01"
            label="About"
            title="A little about me."
          />

          <div>
            <p className="large-paragraph">
              {profile.about}
            </p>

            <div className="education-block">
              <p className="eyebrow">Education</p>
              <h3>{education.university}</h3>
              <p>{education.degree}</p>
              <p>{education.specialization}</p>
              <p>{education.period}</p>

              <div className="education-detail">
                <strong>{education.gpa}</strong>
                <span>{education.scholarship}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-top">
          <SectionTitle
            number="02"
            label="Experience"
            title="My professional journey."
          />

          <Link to="/experience" className="text-link">
            All experience <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="experience-list">
          {experiences.slice(0, 4).map((item) => (
            <ExperienceRow key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section project-section">
        <div className="container">
          <div className="section-top">
            <SectionTitle
              number="03"
              label="Selected Work"
              title="Research & innovation."
            />

            <Link to="/projects" className="text-link">
              View all projects <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="project-grid">
            {projects.slice(0, 4).map((item, index) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle
          number="04"
          label="Expertise"
          title="Areas of expertise."
        />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              {group.skills.map((skill) => (
                <p key={skill}>{skill}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionTitle
          number="05"
          label="Leadership"
          title="Beyond engineering."
        />

        <div className="organization-list">
          {organizations.map((org) => (
            <article key={org.name} className="organization">
              <p className="eyebrow">{org.period}</p>
              <h3>{org.name}</h3>
              <strong>{org.role}</strong>
              <p>{org.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section credentials-banner">
        <div className="container section-top">
          <SectionTitle
            number="06"
            label="Credentials"
            title="Learning never stops."
            description="Professional certifications, academic achievements, and recognition."
          />

          <Link to="/credentials" className="button">
            Browse credentials
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

function PageHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-header">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function ExperiencePage() {
  return (
    <main className="container page">
      <PageHeader
        label="01 / Career"
        title="Professional experience."
        description="A journey through electrical engineering, industrial systems, and technical leadership."
      />

      <div className="experience-list">
        {experiences.map((item) => (
          <ExperienceRow key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}

function ProjectsPage() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((item) => item.category)),
  ];

  const filtered = projects.filter(
    (item) => category === "All" || item.category === category
  );

  return (
    <main className="container page">
      <PageHeader
        label="02 / Selected work"
        title="Research & projects."
        description="Exploring practical engineering solutions through technology, automation, and sustainable energy."
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filtered.map((item, index) => (
          <ProjectCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}
      </div>
    </main>
  );
}

function Gallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);

      if (event.key === "ArrowRight") {
        setSelected((value) =>
          value === null
            ? null
            : (value + 1) % images.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelected((value) =>
          value === null
            ? null
            : (value - 1 + images.length) % images.length
        );
      }
    }

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [selected, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="gallery-section">
      <h2>Documentation.</h2>

      <div className={`gallery-grid count-${images.length}`}>
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            className="gallery-image"
            onClick={() => setSelected(index)}
            aria-label={`Open photograph ${index + 1}`}
          >
            <Photo src={src} alt={`Documentation ${index + 1}`} />
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery"
          onClick={() => setSelected(null)}
        >
          <button
            className="lightbox-close"
            aria-label="Close gallery"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>

          {images.length > 1 && (
            <button
              className="lightbox-prev"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(
                  (selected - 1 + images.length) % images.length
                );
              }}
            >
              <ChevronLeft />
            </button>
          )}

          <img
            src={images[selected]}
            alt="Enlarged documentation"
            onClick={(event) => event.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              className="lightbox-next"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation();
                setSelected(
                  (selected + 1) % images.length
                );
              }}
            >
              <ChevronRight />
            </button>
          )}

          <span className="lightbox-counter">
            {selected + 1} / {images.length}
          </span>
        </div>
      )}
    </section>
  );
}

function DetailPage({
  type,
}: {
  type: "experience" | "projects";
}) {
  const { id } = useParams();

  const data = type === "experience" ? experiences : projects;
  const item = data.find((entry) => entry.id === id);

  if (!item) {
    return <NotFound />;
  }

  return (
    <main className="container detail-page">
      <Link to={`/${type}`} className="text-link">
        <ArrowLeft size={18} /> Back to {type}
      </Link>

      <PageHeader
        label={`${item.category} / ${item.period}`}
        title={item.title}
        description={item.organization}
      />

      {item.images.length > 0 && (
        <div className="detail-cover">
          <Photo src={item.images[0]} alt={item.title} />
        </div>
      )}

      <div className="detail-grid">
        <div>
          <h2>Overview.</h2>
          <p>{item.description}</p>

          {item.highlights.length > 0 && (
            <>
              <h2>Key contributions.</h2>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside>
          <p className="eyebrow">Organization</p>
          <p>{item.organization}</p>

          <p className="eyebrow">Period</p>
          <p>{item.period}</p>

          <p className="eyebrow">Technical skills</p>
          <div className="skill-tags">
            {item.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </aside>
      </div>

      <Gallery images={item.images} />
    </main>
  );
}

function CredentialsPage() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(certificates.map((item) => item.category)),
  ];

  const filtered = certificates.filter(
    (item) => category === "All" || item.category === category
  );

  return (
    <main className="container page">
      <PageHeader
        label="03 / Credentials"
        title="Credentials & recognition."
        description="A collection of professional qualifications, academic achievements, and organizational milestones."
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="certificate-list">
        {filtered.map((item) => (
          <article className="certificate-row" key={item.id}>
            {item.image && (
              <div className="certificate-image">
                <Photo src={item.image} alt={item.title} />
              </div>
            )}

            <div className="certificate-info">
              <p className="eyebrow">
                {item.category}
                {item.year && ` / ${item.year}`}
              </p>
              <h3>{item.title}</h3>
              {item.issuer && <p>{item.issuer}</p>}
            </div>

            {item.file ? (
              <a
                href={item.file}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                View certificate <ArrowUpRight size={18} />
              </a>
            ) : (
              <span className="certificate-pending">
                Document not attached
              </span>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

function NotFound() {
  return (
    <main className="container page">
      <PageHeader
        label="404"
        title="Page not found."
        description="The requested page is unavailable."
      />
      <Link to="/" className="button">
        Return home <ArrowRight size={18} />
      </Link>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="eyebrow">Get in touch</p>

        <div className="footer-main">
          <h2>
            Let's build something
            <br />
            <em>meaningful.</em>
          </h2>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="footer-social"
          >
            <ExternalLink size={20} />
            LinkedIn
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Humaida.
          </span>
          <span>Electrical Engineering Portfolio</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/resume" element={<Resume />} />

        <Route
          path="/experience"
          element={<ExperiencePage />}
        />

        <Route
          path="/experience/:id"
          element={<DetailPage type="experience" />}
        />

        <Route
          path="/projects"
          element={<ProjectsPage />}
        />

        <Route
          path="/projects/:id"
          element={<DetailPage type="projects" />}
        />

        <Route
          path="/credentials"
          element={<CredentialsPage />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
