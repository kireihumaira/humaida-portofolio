
import Resume from "./Resume";

import { useEffect, useState } from "react";

import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useLocation,
} from "react-router-dom";

import { motion, useReducedMotion } from "motion/react";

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

import { PortfolioProvider, usePortfolio } from "./cms";

import type {
  PortfolioItem,
  Certificate,
} from "./portfolio";

/* SCROLL TO TOP */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

/* SCROLL REVEAL — lightweight, responsive and progressive enhancement */

function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const selector = [
      ".section-heading",
      ".section-top > .text-link",
      ".about-portrait",
      ".large-paragraph",
      ".education-block",
      ".featured-main-photo",
      ".featured-side-photo",
      ".featured-description > div",
      ".home-experience-card",
      ".current-career",
      ".experience-row",
      ".project-card",
      ".other-projects > h2",
      ".other-project-row",
      ".skill-group",
      ".organization",
      ".volunteering-heading",
      ".volunteering-card",
      ".page-header",
      ".detail-cover",
      ".detail-grid > div > h2",
      ".detail-grid > div > p",
      ".detail-grid > div > ul",
      ".detail-grid > aside",
      ".gallery-section > h2",
      ".gallery-image",
      ".presentation-heading",
      ".presentation-viewer",
      ".certificate-row",
      ".footer-main > h2",
      ".footer-social",
      ".footer-bottom",
      ".credentials-banner .button",
    ].join(", ");

    const observed = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.classList.contains("reveal-pending")) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("reveal-visible");
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -16px 0px" }
    );

    function register() {
      observed.forEach((element) => {
        if (!element.isConnected) {
          observer.unobserve(element);
          observed.delete(element);
        }
      });

      document.querySelectorAll(selector).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);

        // Avoid hiding content already on screen, including on route changes.
        const rect = element.getBoundingClientRect();
        if (rect.top >= window.innerHeight - 16) {
          element.classList.add("reveal-pending");
        }
        observer.observe(element);
      });
    }

    register();

    // Also register items added by category filters and route updates.
    const mutations = new MutationObserver(register);
    mutations.observe(document.body, { childList: true, subtree: true });

    function stopReveal() {
      observer.disconnect();
      mutations.disconnect();
      observed.forEach((element) => {
        element.classList.remove("reveal-pending", "reveal-visible");
      });
      observed.clear();
    }

    function handlePreferenceChange() {
      if (reducedMotion.matches) stopReveal();
    }

    reducedMotion.addEventListener("change", handlePreferenceChange);

    return () => {
      stopReveal();
      reducedMotion.removeEventListener("change", handlePreferenceChange);
    };
  }, [pathname]);

  return null;
}

/* PHOTO COMPONENT */

function Photo({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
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
      onError={() => setFailedSrc(src)}
    />
  );
}

/* NAVBAR */

function Navbar() {
  const { profile } = usePortfolio();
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
          {profile.name.toLowerCase()}<span>.</span>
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

/* SECTION TITLE */

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}



/* HERO */

function Hero() {
  const { profile } = usePortfolio();
  const reduceMotion = useReducedMotion();
  const commaIdx = profile.headline.indexOf(",");
  const headlineLead =
    commaIdx >= 0 ? profile.headline.slice(0, commaIdx + 1) : profile.headline;
  const headlineEmphasis =
    commaIdx >= 0 ? profile.headline.slice(commaIdx + 1).trim() : "";

  return (
    <section className="hero container">
      <motion.div
        className="hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.65 }}
      >
        <p className="hero-intro">Hello, I'm</p>

        <h1>{profile.name}.</h1>

        <h2>
          {headlineLead}
          {headlineEmphasis && (
            <>
              <br />
              <em>{headlineEmphasis}</em>
            </>
          )}
        </h2>

        <p className="hero-description">
          {profile.role} at{" "}
          <strong>{profile.company}</strong>.
          Interested in instrumentation, industrial
          control, and sustainable energy systems.
        </p>

        <div className="hero-actions">
          <Link to="/experience" className="button">
            Explore my work
            <ArrowUpRight size={18} />
          </Link>

          <Link to="/resume" className="text-link">
            View résumé <FileText size={16} />
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.9 }}
      >
        <div className="portrait">
          <Photo
            src={profile.image}
            alt={`${profile.name} professional portrait`}
          />
        </div>

        <div className="photo-caption">
          <span>{profile.name}</span>
          <span>Electrical Engineer</span>
        </div>
      </motion.div>
    </section>
  );
}

/* EXPERIENCE ROW */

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

/* PROJECT CARD */

function ProjectCard({
  item,
}: {
  item: PortfolioItem;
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

/* VOLUNTEERING CARD */

function VolunteeringCard({
  item,
}: {
  item: PortfolioItem;
}) {
  return (
    <Link
      to={`/volunteering/${item.id}`}
      className="volunteering-card"
    >
      <div className="volunteering-image">
        {item.images.length > 0 ? (
          <Photo
            src={item.images[0]}
            alt={item.title}
          />
        ) : (
          <div className="photo-fallback">
            <span>H.</span>
          </div>
        )}
      </div>

      <p className="volunteering-period">
        {item.period}
      </p>

      <div className="volunteering-info">
        <div>
          <h3>{item.title}</h3>
          <p>{item.organization}</p>
        </div>

        <ArrowUpRight size={22} />
      </div>
    </Link>
  );
}

/* HOME PAGE */

function Home() {
  const {
    profile,
    education,
    experiences,
    projects,
    skillGroups,
    organizations,
    volunteering,
  } = usePortfolio();

  const featuredExperience =
    experiences.find((item) => item.homeSlot === "featured") ??
    experiences.find((item) => item.images.length >= 2);
  const highlightExperiences = experiences.filter(
    (item) => item.homeSlot === "highlight"
  );
  const currentExperience = experiences.find(
    (item) => item.homeSlot === "current"
  );
  const featuredProjects = projects.filter(
    (item) => item.featured && item.images.length > 0
  );
  const homeProjects = (
    featuredProjects.length > 0
      ? featuredProjects
      : projects.filter((item) => item.images.length > 0)
  ).slice(0, 4);

  return (
    <>
      <Hero />

      {/* ABOUT */}

      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-left">
            <SectionTitle title="A little about me." />

            <figure className="about-portrait">
              <img
                src={profile.aboutImage}
                alt={`${profile.name} at ${profile.aboutCaption}`}
                loading="lazy"
              />

              <figcaption>
                {profile.aboutCaption}
              </figcaption>
            </figure>
          </div>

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

      {/* EXPERIENCE */}

      
    <section className="section container home-experience">
      <div className="section-top">
        <SectionTitle title="Engineering in practice." />

        <Link to="/experience" className="text-link">
          All experience <ArrowUpRight size={18} />
        </Link>
      </div>

      {featuredExperience && (
          <article
            className="featured-experience"
            key={featuredExperience.id}
          >
            <div className="featured-photos">
              {featuredExperience.images[0] && (
                <Link
                  to={`/experience/${featuredExperience.id}`}
                  className="featured-main-photo"
                >
                  <Photo
                    src={featuredExperience.images[0]}
                    alt={featuredExperience.title}
                  />
                </Link>
              )}

              {featuredExperience.images[1] && (
                <Link
                  to={`/experience/${featuredExperience.id}`}
                  className="featured-side-photo"
                >
                  <Photo
                    src={featuredExperience.images[1]}
                    alt={featuredExperience.organization}
                  />
                </Link>
              )}
            </div>

            <div className="featured-description">
              <div>
                <p className="experience-period">
                  {featuredExperience.period}
                </p>

                <h3>{featuredExperience.organization}</h3>

                <p className="experience-role">
                  {featuredExperience.title}
                </p>
              </div>

              <div>
                <p>{featuredExperience.description}</p>

                <Link
                  to={`/experience/${featuredExperience.id}`}
                  className="text-link"
                >
                  View experience
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </article>
      )}

      {highlightExperiences.length > 0 && (
        <div className="home-experience-grid">
          {highlightExperiences.map((item) => (
            <Link
              to={`/experience/${item.id}`}
              className="home-experience-card"
              key={item.id}
            >
              {item.images[0] && (
                <div className="home-experience-photo">
                  <Photo
                    src={item.images[0]}
                    alt={item.title}
                  />
                </div>
              )}

              <div className="home-experience-info">
                <div>
                  <p className="experience-period">
                    {item.period}
                  </p>

                  <h3>{item.organization}</h3>
                  <p>{item.title}</p>
                </div>

                <ArrowUpRight size={22} />
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="current-career">
        <div>
          <p>Currently working at</p>
          <h3>{currentExperience?.organization || profile.company}</h3>
          <p>{currentExperience?.title || profile.role}</p>
        </div>

        <Link
          to={
            currentExperience
              ? `/experience/${currentExperience.id}`
              : experiences[0]
                ? `/experience/${experiences[0].id}`
                : "/experience"
          }
          className="text-link"
        >
          Current role <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>


      {/* PROJECTS */}

      <section className="section project-section">
        <div className="container">
          <div className="section-top">
            <SectionTitle title="Research & innovation." />

            <Link to="/projects" className="text-link">
              View all projects <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="project-grid">
            {homeProjects.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE */}

      <section className="section container">
        <SectionTitle title="Areas of expertise." />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div
              className="skill-group"
              key={group.title}
            >
              <h3>{group.title}</h3>

              {group.skills.map((skill) => (
                <p key={skill}>{skill}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP AND ORGANIZATIONS */}

      <section className="section container">
        <SectionTitle title="Beyond engineering." />

        <div className="organization-list">
          {organizations.map((org) => (
            <article
              key={org.name}
              className="organization"
            >
              <p className="eyebrow">{org.period}</p>

              <h3>{org.name}</h3>
              <strong>{org.role}</strong>
              <p>{org.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* VOLUNTEERING */}

      <section
        id="volunteering"
        className="section container"
      >
        <h2 className="volunteering-heading">
          Volunteering.
        </h2>

        <div className="volunteering-grid">
          {volunteering.map((item) => (
            <VolunteeringCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      </section>

      {/* CREDENTIALS */}

      <section className="section credentials-banner">
        <div className="container section-top">
          <SectionTitle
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

/* PAGE HEADER */

function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

/* EXPERIENCE PAGE */

function ExperiencePage() {
  const { experiences } = usePortfolio();
  return (
    <main className="container page">
      <PageHeader
        title="Professional experience."
        description="A journey through electrical engineering, industrial systems, and technical leadership."
      />

      <div className="experience-list">
        {experiences.map((item) => (
          <ExperienceRow
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </main>
  );
}

/* PROJECTS PAGE */

function ProjectsPage() {
  const { projects } = usePortfolio();
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((item) => item.category)),
  ];

  const filtered = projects.filter(
    (item) => category === "All" || item.category === category
  );

  const visualProjects = filtered.filter((item) => item.images.length > 0);
  const otherProjects = filtered.filter((item) => item.images.length === 0);

  return (
    <main className="container page">
      <PageHeader
        title="Research & projects."
        description="Exploring practical engineering solutions through technology, automation, and sustainable energy."
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {visualProjects.length > 0 && (
        <div className="project-grid">
          {visualProjects.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {otherProjects.length > 0 && (
        <section className="other-projects">
          <h2>Other projects.</h2>
          <div className="other-project-list">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.id}`}
                className="other-project-row"
              >
                <span className="other-project-year">{item.period}</span>
                <div className="other-project-info">
                  <h3>{item.title}</h3>
                  <p>{item.organization}</p>
                  <p className="other-project-description">{item.description}</p>
                </div>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}


/* PHOTO GALLERY */

function Gallery({
  images,
}: {
  images: string[];
}) {
  const [selected, setSelected] =
    useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelected(null);
      }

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
            : (value - 1 + images.length) %
              images.length
        );
      }
    }

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [selected, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="gallery-section">
      <h2>Documentation.</h2>

      <div
        className={`gallery-grid count-${images.length}`}
      >
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            className="gallery-image"
            onClick={() => setSelected(index)}
            aria-label={`Open photograph ${index + 1}`}
          >
            <Photo
              src={src}
              alt={`Documentation ${index + 1}`}
            />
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
                  (selected - 1 + images.length) %
                    images.length
                );
              }}
            >
              <ChevronLeft />
            </button>
          )}

          <img
            src={images[selected]}
            alt="Enlarged documentation"
            onClick={(event) =>
              event.stopPropagation()
            }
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


function PresentationViewer({
  slides,
  pdf,
}: {
  slides: string[];
  pdf?: string;
}) {
  const [current, setCurrent] = useState(0);

  if (slides.length === 0) return null;

  const previousSlide = () => {
    setCurrent((value) =>
      Math.max(0, value - 1)
    );
  };

  const nextSlide = () => {
    setCurrent((value) =>
      Math.min(slides.length - 1, value + 1)
    );
  };

  return (
    <section className="presentation-section">
      <div className="presentation-heading">
        <div>
          <h2>Project presentation.</h2>

          <p>
            Explore the project design,
            development process, and technical
            documentation.
          </p>
        </div>

        {pdf && (
          <a
            href={pdf}
            download
            className="text-link"
          >
            Download PDF
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>

      <div className="presentation-viewer">

        <div className="presentation-stage">
          <img
            src={slides[current]}
            alt={`Presentation slide ${current + 1}`}
          />
        </div>

        <div className="presentation-controls">

          <button
            type="button"
            onClick={previousSlide}
            disabled={current === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
            <span>Previous</span>
          </button>

          <span className="presentation-counter">
            {current + 1} / {slides.length}
          </span>

          <button
            type="button"
            onClick={nextSlide}
            disabled={
              current === slides.length - 1
            }
            aria-label="Next slide"
          >
            <span>Next</span>
            <ChevronRight size={20} />
          </button>

        </div>

        <div className="presentation-thumbnails">
          {slides.map((src, index) => (
            <button
              type="button"
              key={src}
              className={
                current === index
                  ? "slide-thumbnail active"
                  : "slide-thumbnail"
              }
              onClick={() => setCurrent(index)}
              aria-label={`View slide ${index + 1}`}
              aria-pressed={current === index}
            >
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                loading="lazy"
              />

              <span>{index + 1}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}


/* DETAIL PAGE */

function DetailPage({
  type,
}: {
  type: "experience" | "projects" | "volunteering";
}) {
  const { experiences, volunteering, projects } = usePortfolio();
  const { id } = useParams();

  const data =
    type === "experience"
      ? experiences
      : type === "volunteering"
        ? volunteering
        : projects;

  const item = data.find(
    (entry) => entry.id === id
  );

  if (!item) {
    return <NotFound />;
  }

  const backPath =
    type === "volunteering"
      ? "/"
      : `/${type}`;

  const backLabel =
    type === "volunteering"
      ? "home"
      : type;

  return (
    <main className="container detail-page">
      <Link
        to={backPath}
        className="text-link"
      >
        <ArrowLeft size={18} />
        Back to {backLabel}
      </Link>

      <PageHeader
        title={item.title}
        description={item.organization}
      />

      {item.images.length > 0 && (
        <div className="detail-cover">
          <Photo
            src={item.images[0]}
            alt={item.title}
          />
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
                  <li key={highlight}>
                    {highlight}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside>
          <p className="eyebrow">
            Organization
          </p>

          <p>{item.organization}</p>

          <p className="eyebrow">Period</p>
          <p>{item.period}</p>

          <p className="eyebrow">
            {type === "volunteering"
              ? "Skills"
              : "Technical skills"}
          </p>

          <div className="skill-tags">
            {item.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </aside>
      </div>

      
    {item.presentation && (
      <PresentationViewer
        key={`${item.id}-presentation`}
        slides={item.presentation.slides}
        pdf={item.presentation.pdf}
      />
    )}

    <Gallery
      key={item.id}
      images={item.images}
    />

    </main>
  );
}


function DocumentViewer({
  certificate,
  onClose,
}: {
  certificate: Certificate;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(0);

  const pages = certificate.pages ?? [];

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        setCurrent((value) =>
          Math.min(pages.length - 1, value + 1)
        );
      }

      if (event.key === "ArrowLeft") {
        setCurrent((value) =>
          Math.max(0, value - 1)
        );
      }
    }

    document.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [onClose, pages.length]);

  if (pages.length === 0) return null;

  return (
    <div
      className="document-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onClick={onClose}
    >
      <div
        className="document-modal"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div className="document-header">
          <div>
            <h2>{certificate.title}</h2>
            <p>{certificate.issuer}</p>
          </div>

          <button
            type="button"
            className="document-close"
            onClick={onClose}
            aria-label="Close document"
            autoFocus
          >
            <X size={26} />
          </button>
        </div>

        <div className="document-stage">
          <img
            src={pages[current]}
            alt={`Document page ${current + 1}`}
          />
        </div>

        <div className="document-controls">
          <button
            type="button"
            disabled={current === 0}
            onClick={() =>
              setCurrent((value) => value - 1)
            }
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <span>
            {current + 1} / {pages.length}
          </span>

          <button
            type="button"
            disabled={
              current === pages.length - 1
            }
            onClick={() =>
              setCurrent((value) => value + 1)
            }
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="document-thumbnails">
          {pages.map((src, index) => (
            <button
              type="button"
              key={src}
              className={
                current === index
                  ? "document-thumbnail active"
                  : "document-thumbnail"
              }
              onClick={() => setCurrent(index)}
              aria-label={`View page ${index + 1}`}
              aria-pressed={current === index}
            >
              <img
                src={src}
                alt={`Page ${index + 1}`}
                loading="lazy"
              />

              <span>{index + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* CREDENTIALS PAGE */


function CredentialsPage() {
  const { certificates } = usePortfolio();
  const [category, setCategory] =
    useState("All");

  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const categories = [
    "All",
    ...new Set(
      certificates.map((item) => item.category)
    ),
  ];

  const filtered = certificates.filter(
    (item) =>
      category === "All" ||
      item.category === category
  );

  return (
    <main className="container page">
      <PageHeader
        title="Credentials & recognition."
        description="A collection of professional qualifications, academic achievements, and organizational milestones."
      />

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={
              category === item ? "active" : ""
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div className="certificate-list">
        {filtered.map((item) => (
          <article
            className="certificate-row"
            key={item.id}
          >
            {item.image && (
              <div className="certificate-image">
                <Photo
                  src={item.image}
                  alt={item.title}
                />
              </div>
            )}

            <div className="certificate-info">
              <p className="eyebrow">
                {item.category}
                {item.year && ` · ${item.year}`}
              </p>

              <h3>{item.title}</h3>

              {item.issuer && (
                <p>{item.issuer}</p>
              )}

              {item.pages && item.pages.length > 0 && (
                <p className="certificate-page-count">
                  {item.pages.length} pages
                </p>
              )}
            </div>

            {item.pages && item.pages.length > 0 ? (
              <button
                type="button"
                className="text-link certificate-view-button"
                onClick={() =>
                  setSelectedCertificate(item)
                }
              >
                View certificate
                <ArrowUpRight size={18} />
              </button>
            ) : item.file ? (
              <a
                href={item.file}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                View certificate
                <ArrowUpRight size={18} />
              </a>
            ) : (
              <span className="certificate-pending">
                Document not attached
              </span>
            )}
          </article>
        ))}
      </div>

      {selectedCertificate && (
        <DocumentViewer
          key={selectedCertificate.id}
          certificate={selectedCertificate}
          onClose={() =>
            setSelectedCertificate(null)
          }
        />
      )}
    </main>
  );
}


/* NOT FOUND */

function NotFound() {
  return (
    <main className="container page">
      <PageHeader
        title="Page not found."
        description="The requested page is unavailable."
      />

      <Link to="/" className="button">
        Return home
        <ArrowRight size={18} />
      </Link>
    </main>
  );
}

/* FOOTER */

function Footer() {
  const { profile } = usePortfolio();
  return (
    <footer className="footer">
      <div className="container">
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
            © {new Date().getFullYear()} {profile.name}.
          </span>

          <span>
            Electrical Engineering Portfolio
          </span>
        </div>
      </div>
    </footer>
  );
}

/* MAIN APP AND ROUTING */

export default function App() {
  return (
    <PortfolioProvider>
      <HashRouter>
        <ScrollToTop />
        <ScrollReveal />

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/resume"
            element={<Resume />}
          />

          <Route
            path="/experience"
            element={<ExperiencePage />}
          />

          <Route
            path="/experience/:id"
            element={
              <DetailPage type="experience" />
            }
          />

          <Route
            path="/projects"
            element={<ProjectsPage />}
          />

          <Route
            path="/projects/:id"
            element={
              <DetailPage type="projects" />
            }
          />

          <Route
            path="/volunteering/:id"
            element={
              <DetailPage type="volunteering" />
            }
          />

          <Route
            path="/credentials"
            element={<CredentialsPage />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>

        <Footer />
      </HashRouter>
    </PortfolioProvider>
  );
}
