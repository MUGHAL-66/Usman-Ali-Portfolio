import { useEffect, useRef, useState, type FormEvent, type ReactNode, type ComponentProps } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  CalendarDays,
  ChevronDown,
  Menu,
  X,
  CodeXml,
  BrainCircuit,
  ShoppingBag,
  Mail,
  Search,
  Check,
  Copy,
  ArrowLeft,
  ArrowRight,
  Globe,
  Gauge,
  Layers,
  Target,
  ClipboardList,
  Rocket,
  RefreshCw,
} from "lucide-react";
import { siGithub, siWhatsapp } from "simple-icons";
import Portrait from "./Portrait";
import TechStrip from "./TechStrip";
import aboutPortrait from "./assets/workspace.webp";
import aboutPagePortrait from "./assets/usman-profile.webp";
import projectCatalog from "./data/projects.json";
import { workExperience, type WorkExperience } from "./data/workExperience";
import { articles, type Article, type ArticleBlock } from "./data/articles";

const CALENDLY_URL = "https://calendly.com/dev-usman11/30min";
const EMAIL = "dev.usman11@gmail.com";
const socialLinks = [
  ["GitHub", "https://github.com/MUGHAL-66", siGithub.path],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/usmanali66/",
    "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.33V8.99h3.42v1.57h.05c.47-.9 1.64-1.86 3.37-1.86 3.6 0 4.28 2.37 4.28 5.46v6.29zM5.31 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM7.09 20.45H3.53V8.99h3.56v11.46zM22.22 0H1.77C.79 0 0 .78 0 1.74v20.52C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0Z",
  ],
  ["WhatsApp", "https://wa.me/923107243590", siWhatsapp.path],
  ["Email", "mailto:" + EMAIL, ""],
];
const images = import.meta.glob<string>("./assets/*/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

type Service = {
  slug: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
};

type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  screenshots: string[];
  image?: string;
  imageAlt?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  role?: string;
  features: { title: string; description: string }[];
  liveUrl?: string;
  githubUrl?: string;
};

const services: Service[] = [
  {
    slug: "full-stack-development",
    number: "01",
    title: "Full-Stack Development",
    description: "I build web apps from the React interface to the API, database and cloud deployment.",
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "C#",
      "ASP.NET Core",
      "SQL",
      "REST APIs",
      "AWS",
      "Azure",
    ],
  },
  {
    slug: "ai-engineering",
    number: "02",
    title: "AI Engineering",
    description:
      "I connect AI models to your software to sort requests, extract data or draft replies for review.",
    tech: ["Python", "FastAPI", "OpenAI", "TensorFlow"],
  },
  {
    slug: "shopify-development",
    number: "03",
    title: "Shopify Development",
    description: "I build custom Shopify themes and apps, connect store tools and speed up product pages.",
    tech: ["Liquid", "Shopify Plus", "APIs", "JavaScript"],
  },
];

const projects: Project[] = projectCatalog;
const legacyServiceAliases: Record<string, string> = {
  "dotnet-development": "full-stack-development",
  "api-development": "full-stack-development",
  "cloud-solutions": "full-stack-development",
};
const projectGroups = [
  {
    category: "Full-Stack",
    number: "01",
    title: "Full-Stack Projects",
    projects: projects
      .filter((project) => project.category === "Full-Stack")
      .sort((a, b) => {
        const priority = ["adab-e-jahan", "student-evaluation-system", "dailyspark"];
        const aRank = priority.indexOf(a.slug);
        const bRank = priority.indexOf(b.slug);
        return (aRank < 0 ? priority.length : aRank) - (bRank < 0 ? priority.length : bRank);
      }),
  },
  {
    category: "Frontend",
    number: "02",
    title: "Frontend Projects",
    projects: projects.filter((project) => project.category === "Frontend"),
  },
  {
    category: "Shopify",
    number: "03",
    title: "Shopify Projects",
    projects: projects.filter((project) => project.category === "Shopify"),
  },
];
const featuredProjectSlugs = [
  "trendorauk",
  "luxury-homes",
  "student-evaluation-system",
  "skysphere-weather-forecast",
  "ikhwan-unstitched",
  "aquaaid",
  "adab-e-jahan",
  "glamvision-cosmetics",
];
const featuredProjects = featuredProjectSlugs.flatMap((slug) => projects.filter((p) => p.slug === slug));
const serviceCapabilities: Record<string, string[]> = {
  "full-stack-development": [
    "Modern web applications",
    "Frontend and backend architecture",
    ".NET / C# development",
    "REST APIs and integrations",
    "Database development",
    "Cloud-ready deployment",
  ],
  "ai-engineering": [
    "AI-powered applications",
    "Automation and intelligent workflows",
    "AI API integrations",
    "Python, FastAPI and OpenAI",
  ],
  "shopify-development": [
    "Custom Shopify stores",
    "Theme and app development",
    "Store integrations",
    "Performance optimization",
  ],
};

const fullStackSpecializations = [
  {
    title: ".NET / C# Development",
    description: "Modern backend systems, REST APIs and enterprise-ready applications.",
    tech: ["C#", "ASP.NET Core", "Entity Framework Core", "SQL"],
  },
  {
    title: "API Development",
    description: "Reliable REST APIs, database integrations, authentication and third-party services.",
    tech: ["REST", "SQL", "MongoDB", "Supabase"],
  },
  {
    title: "Cloud Solutions",
    description: "Cloud-ready applications, deployments and infrastructure fundamentals.",
    tech: ["AWS", "Azure", "Docker"],
  },
];

function getRelatedProjects(service: Service) {
  return projects
    .filter((project) => {
      const searchable = `${project.title} ${project.description} ${project.tech.join(" ")}`;
      switch (service.slug) {
        case "full-stack-development":
          return project.category === "Full-Stack";
        case "ai-engineering":
          return /\b(ai|openai|fastapi|python)\b/i.test(searchable);
        case "shopify-development":
          return project.category === "Shopify";
        default:
          return false;
      }
    })
    .slice(0, 3);
}

function hasArticleDate(article: Article) {
  return Boolean(article.date && !article.date.startsWith("["));
}

function articleHeadingId(heading: string) {
  return heading
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Link({ to, children, onClick, ...rest }: Omit<ComponentProps<"a">, "href"> & { to: string }) {
  return (
    <a
      href={to}
      {...rest}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onClick?.(event);
        window.history.pushState({}, "", to);
        window.dispatchEvent(new PopStateEvent("popstate"));
        window.scrollTo({ top: 0, behavior: "instant" });
        requestAnimationFrame(() =>
          document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true }),
        );
      }}
    >
      {children}
    </a>
  );
}

function Arrow() {
  return <ArrowUpRight className="arrow" size={20} aria-hidden="true" />;
}

function ButtonLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link to={to} className={secondary ? "button button-secondary" : "button"}>
      {children}
      <Arrow />
    </Link>
  );
}

function CalendlyLink({
  children = "Book a call",
  className = "button",
  onClick,
}: {
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <Arrow />
    </a>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label">{children}</div>;
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="tag-list">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Usman Ali, home">
      <svg width="48" height="34" viewBox="0 0 53 34" aria-hidden="true" fill="currentColor">
        <path d="M6 1h9l-5.4 18q-1.5 6 3.8 6 4 0 5.7-5L25 1h9l-6.1 20.3Q24.4 33 12 33C3 33-1.7 27.6 1 18.5Z" />
        <path d="M22 33 39 1h8l5 32h-9l-1-6h-7l3-7h3.2L40 14 31 33Z" />
      </svg>
      Usman Ali
    </Link>
  );
}

function Socials({ labels = false }: { labels?: boolean }) {
  return (
    <div className={labels ? "socials labeled" : "socials"}>
      {socialLinks.map(([name, href, icon]) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          target={icon ? "_blank" : undefined}
          rel="noopener noreferrer"
        >
          {icon ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path d={icon} />
            </svg>
          ) : (
            <Mail aria-hidden="true" />
          )}
          {labels && (
            <>
              {name}
              <Arrow />
            </>
          )}
        </a>
      ))}
    </div>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = [
    ["Home", "/"],
    ["Projects", "/projects"],
    ["Services", "/services"],
    ["About", "/about"],
    ["Blog", "/blog"],
    ["Contact", "/contact"],
  ];
  const active = (to: string) => path === to || path.startsWith(to + "/");
  useEffect(() => {
    setOpen(false);
    menu.current?.close();
  }, [path]);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: PointerEvent) {
      if (!dropdown.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    const width = matchMedia("(min-width: 941px)");
    const close = () => {
      menu.current?.close();
      setOpen(false);
    };
    width.addEventListener("change", close);
    return () => width.removeEventListener("change", close);
  }, []);
  const options = (
    <>
      <Link to="/services" onClick={() => setOpen(false)}>
        All services <Arrow />
      </Link>
      {services.map((s) => (
        <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setOpen(false)}>
          {s.title}
          <Arrow />
        </Link>
      ))}
    </>
  );
  return (
    <header className="site-header">
      <div className="wrap nav-shell">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary">
          {links.map(([label, url]) =>
            url === "/services" ? (
              <div
                key={label}
                ref={dropdown}
                className="nav-group"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpen(false);
                    trigger.current?.focus();
                  }
                }}
              >
                <button
                  ref={trigger}
                  className={active(url) ? "active" : ""}
                  onClick={() => setOpen(!open)}
                  aria-expanded={open}
                >
                  Services <ChevronDown size={15} />
                </button>
                {open && (
                  <div className="dropdown">
                    {options}
                    <Link to="/faq" onClick={() => setOpen(false)}>
                      FAQs
                      <Arrow />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link to={url} key={label} aria-current={active(url) ? "page" : undefined}>
                {label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <CalendlyLink className="button button-dark nav-cta">Let’s talk</CalendlyLink>
          <button
            className="menu-toggle"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog ref={menu} className="mobile-nav" aria-label="Navigation" onClose={() => setExpanded(false)}>
        <div className="wrap">
          <div className="nav-shell">
            <Link to="/" onClick={() => menu.current?.close()} className="brand">
              Usman Ali
            </Link>
            <button className="menu-toggle" aria-label="Close menu" onClick={() => menu.current?.close()}>
              <X />
            </button>
          </div>
          <nav
            aria-label="Mobile"
            onClick={(e) => {
              if ((e.target as Element).closest("a")) menu.current?.close();
            }}
          >
            {[...links, ["FAQ", "/faq"]].map(([label, url]) =>
              url === "/services" ? (
                <div key={label}>
                  <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                    Services
                    <ChevronDown />
                  </button>
                  {expanded && <div className="subnav">{options}</div>}
                </div>
              ) : (
                <Link key={url} to={url} aria-current={active(url) ? "page" : undefined}>
                  {label}
                  <Arrow />
                </Link>
              ),
            )}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-5 py-8">
            <CalendlyLink onClick={() => menu.current?.close()} />
            <Socials />
          </div>
        </div>
      </dialog>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <span className="availability">
              <i /> Available for work
            </span>
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <a className="footer-email" href={"mailto:" + EMAIL}>
              {EMAIL}
              <Arrow />
            </a>
          </div>
          <div>
            <p>
              Have a project in mind or a role on your team? Send me a short brief or pick a time for a
              30-minute call.
            </p>
            <div className="button-row">
              <ButtonLink to="/contact">Get in touch</ButtonLink>
              <CalendlyLink className="button button-secondary" />
            </div>
          </div>
        </div>
        <div className="footer-links">
          <Brand />
          <nav aria-label="Explore">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/services">Services</Link>
            <Link to="/about">About</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <Socials />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Usman Ali</span>
          <nav aria-label="Services">
            {services.map((s) => (
              <Link to={"/services/" + s.slug} key={s.slug}>
                {s.title}
              </Link>
            ))}
          </nav>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
function ExperienceList({ entries, compact = false }: { entries: WorkExperience[]; compact?: boolean }) {
  return (
    <div className={`experience-list ${compact ? "experience-list-compact" : ""}`}>
      {entries.map((entry, index) => (
        <article className="experience-entry" key={entry.id}>
          <div className="experience-entry-meta">
            <span className="experience-entry-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="experience-entry-duration">{entry.duration}</span>
            {!compact && (
              <span className={`experience-entry-status ${entry.status === "Current" ? "is-current" : ""}`}>
                {entry.status}
              </span>
            )}
          </div>
          <div className="experience-entry-content">
            <div className="experience-entry-heading">
              <h3>{entry.title}</h3>
              <p>
                <span>{entry.company}</span>
                <span>{entry.location}</span>
                {entry.type !== entry.company && <span>{entry.type}</span>}
              </p>
            </div>
            {entry.description && <p className="experience-entry-description">{entry.description}</p>}
            {!compact && entry.achievements.length > 0 && (
              <ul className="experience-achievements">
                {entry.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            )}
            {!compact && (
              <div className="experience-technologies">
                <span>Technologies</span>
                <TagList items={entry.technologies} />
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  italic,
  description,
}: {
  eyebrow: string;
  title: string;
  italic: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <SectionLabel>{eyebrow}</SectionLabel>
      <div className="page-hero-grid">
        <h1>
          {title} <em>{italic}</em>
        </h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function ArticleArtwork({ article, className = "" }: { article: Article; className?: string }) {
  const isHero = className === "article-image" || className === "featured-article-art";
  return (
    <figure className={`article-art ${className}`}>
      <img
        src={images["./assets/articles/" + article.slug + ".webp"] ?? article.image}
        alt={article.imageAlt}
        loading={isHero ? "eager" : "lazy"}
        fetchPriority={isHero ? "high" : "auto"}
        decoding="async"
      />
      <figcaption>
        <span>{article.category} / Journal</span>
        <span>{article.time}</span>
      </figcaption>
    </figure>
  );
}

function ServiceList() {
  const icons = [CodeXml, BrainCircuit, ShoppingBag];
  return (
    <div className="service-list">
      {services.map((service, i) => {
        const Icon = icons[i];
        return (
          <Link className="service-row" to={"/services/" + service.slug} key={service.slug}>
            <Icon aria-hidden="true" strokeWidth={1.6} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="circle">
              <Arrow />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function ProjectVisual({ project, detail = false }: { project: Project; detail?: boolean }) {
  const screenshot = project.screenshots[0];
  return (
    <div className={screenshot ? "project-art screenshot" : "project-art"} data-project={project.slug}>
      <img
        loading={detail ? "eager" : "lazy"}
        src={images["./assets/work/" + (screenshot ?? project.slug + ".webp")] ?? project.image}
        alt={screenshot ? project.title + " homepage" : project.imageAlt}
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link to={"/projects/" + project.slug}>
        <ProjectVisual project={project} />
        <div className="card-heading">
          <div>
            <span className="meta">
              {project.category} &nbsp; / &nbsp;{" "}
              {project.tech
                .filter((t) => t !== project.category)
                .slice(0, 2)
                .join(" · ")}
            </span>
            <h3>{project.title.split(" – ")[0]}</h3>
          </div>
          <span className="circle">
            <Arrow />
          </span>
        </div>
      </Link>
      <p>{project.description}</p>
      <div className="card-links">
        <Link to={"/projects/" + project.slug} className="text-link">
          Project details
          <Arrow />
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Globe size={16} />
            Live site
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="16" fill="currentColor">
              <path d={siGithub.path} />
            </svg>
            Source
          </a>
        )}
      </div>
    </article>
  );
}
function EditorialArticle({ article, index }: { article: Article; index: number }) {
  return (
    <article className="editorial-article">
      <span className="editorial-article-index">{String(index + 1).padStart(2, "0")}</span>
      <Link
        to={`/blog/${article.slug}`}
        className="editorial-article-image"
        aria-label={`Read ${article.title}`}
      >
        <ArticleArtwork article={article} className="editorial-article-art" />
      </Link>
      <div className="editorial-article-content">
        <div className="editorial-article-topic">
          <span>{article.category}</span>
          {hasArticleDate(article) && <time>{article.date}</time>}
          <span>{article.time}</span>
        </div>
        <div className="editorial-article-copy">
          <h2>
            <Link to={`/blog/${article.slug}`}>{article.title}</Link>
          </h2>
          <p>{article.excerpt}</p>
        </div>
        <Link
          to={`/blog/${article.slug}`}
          className="editorial-article-link"
          aria-label={`Read Article — ${article.title}`}
        >
          Read Article <Arrow />
        </Link>
      </div>
    </article>
  );
}

function BlogCard({ article }: { article: Article }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${article.slug}`} className="blog-card-image" aria-label={`Read ${article.title}`}>
        <ArticleArtwork article={article} className="blog-card-art" />
      </Link>
      <div className="blog-meta">
        <span>{article.category}</span>
        {hasArticleDate(article) && <time>{article.date}</time>}
      </div>
      <h3>
        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      <div className="blog-card-bottom">
        <span>{article.time}</span>
        <Link to={`/blog/${article.slug}`} className="text-link">
          Read Article <Arrow />
        </Link>
      </div>
    </article>
  );
}

const skillGroups = [
  ["Frontend", "React", "Angular", "TypeScript", "Next.js", "Tailwind CSS", "Figma"],
  ["Backend", "Node.js", "Python", "FastAPI", "ASP.NET Core", "C#"],
  ["AI", "OpenAI", "TensorFlow", "AI APIs", "AI Automation"],
  ["Database", "SQL", "MongoDB", "Supabase", "Firebase", "NoSQL"],
  ["Cloud & DevOps", "Docker", "AWS", "Azure"],
  [
    "Shopify",
    "Liquid",
    "Shopify Plus",
    "Theme Development",
    "App Development",
    "API Integration",
    "Performance Optimization",
  ],
];

function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="wrap hero">
        <div className="hero-copy">
          <div className="availability">
            <i />
            Available for new projects
          </div>
          <h1 aria-label="Full-Stack Developer &amp; AI Engineer.">
            <span>Full-Stack</span>
            <span>Developer</span>
            <span>
              &amp;{" "}
              <em>
                AI Engineer
                <svg viewBox="0 0 400 32" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    pathLength="1"
                    d="M3 26 Q145 -1 394 12 Q189 6 52 27"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                  />
                </svg>
              </em>
              .
            </span>
          </h1>
          <p>
            I’m <strong>Usman Ali</strong>. I build web applications, custom Shopify stores, and AI tools that
            automate everyday work.
          </p>
          <div className="button-row">
            <Link to="/projects" className="button">
              View my work <ArrowUpRight size={21} className="arrow" />
            </Link>
            <a
              href={CALENDLY_URL}
              className="button button-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarDays size={18} />
              Book a call
            </a>
          </div>
          <div className="hero-socials">
            <Socials />
          </div>
        </div>
        <Portrait />
        <a
          href="#selected-work"
          className="scroll-link"
          aria-label="Scroll to explore • Scroll to explore • Selected work"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="scroll-text" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text>
              <textPath href="#scroll-text" textLength="232">
                SCROLL TO EXPLORE • SCROLL TO EXPLORE •{" "}
              </textPath>
            </text>
          </svg>
          <ArrowDown size={32} />
        </a>
      </section>
      <TechStrip />
      <section id="selected-work" className="section">
        <div className="section-heading">
          <h2>
            Selected <em>work.</em>
          </h2>
          <ButtonLink to="/projects" secondary>
            All {projects.length} projects
          </ButtonLink>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <ButtonLink to="/projects">Explore all {projects.length} projects</ButtonLink>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>
            My <em>services.</em>
          </h2>
          <ButtonLink to="/services" secondary>
            All services
          </ButtonLink>
        </div>
        <ServiceList />
      </section>
      <section className="section about-preview">
        <img src={aboutPagePortrait} alt="Usman Ali" loading="lazy" width="1026" height="1533" />
        <div>
          <SectionLabel>About me</SectionLabel>
          <h2>
            Hi, I’m <em>Usman.</em>
          </h2>
          <p>
            Since 2024, I’ve worked with clients on everything from a clothing store with WhatsApp integration
            to web apps backed by .NET and SQL.
          </p>
          <p>
            I like projects where I can follow a feature from the first sketch through the API, the interface
            and the launch. I also work with teams that need help on just one part of that process.
          </p>
          <div className="stats">
            <div>
              <strong>{projects.length}</strong>Projects
            </div>
            <div>
              <strong>2</strong>Years of experience
            </div>
            <div>
              <strong>10+</strong>Technologies
            </div>
            <div>
              <strong>{services.length}</strong>Services
            </div>
          </div>
          <div className="button-row">
            <ButtonLink to="/about" secondary>
              More about me
            </ButtonLink>
            <Link to="/contact?type=hiring" className="text-link">
              Discuss a role <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <section className="section split">
        <h2>
          Technical <em>skills.</em>
        </h2>
        <div className="skills-grid">
          {skillGroups.map(([title, ...skills]) => (
            <div key={title}>
              <h3>{title}</h3>
              <TagList items={skills} />
            </div>
          ))}
        </div>
      </section>
      <section className="section split">
        <div>
          <h2>
            Work <em>experience.</em>
          </h2>
          <ButtonLink to="/about" secondary>
            All experience
          </ButtonLink>
        </div>
        <ExperienceList entries={workExperience.slice(0, 3)} compact />
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>
            Working <em>together.</em>
          </h2>
          <ButtonLink to="/faq" secondary>
            FAQs
          </ButtonLink>
        </div>
        <div className="principles">
          {(
            [
              [
                Target,
                "A clear goal",
                "We pick the task that matters most, like helping a shopper find the right size or a teacher enter grades faster.",
              ],
              [
                Layers,
                "Tools that fit",
                "I check what your existing tools can do before adding another service for your team to manage.",
              ],
              [
                Gauge,
                "Performance",
                "I check loading, layout and interactions on smaller screens as well as desktop.",
              ],
              [
                CodeXml,
                "A useful handoff",
                "I walk you through what changed, where to edit content and how to run the code.",
              ],
            ] as const
          ).map(([Icon, title, text]) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <Process />
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>
            From the <em>blog.</em>
          </h2>
          <ButtonLink to="/blog" secondary>
            All articles
          </ButtonLink>
        </div>
        <div className="blog-grid">
          {articles.slice(0, 3).map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Process() {
  return (
    <ol className="process" aria-label="Development process">
      {(
        [
          [Search, "Discover", "Identify who will use the product and what they need to do."],
          [ClipboardList, "Plan", "Agree on scope, technical choices and milestones."],
          [CodeXml, "Build", "Review working features together and test the edge cases."],
          [Rocket, "Launch", "Deploy, check the live experience and hand over the code."],
          [RefreshCw, "Improve", "Use customer feedback to plan the next release."],
        ] as const
      ).map(([Icon, title, text], i) => (
        <li key={title}>
          <span>
            0{i + 1}
            <Icon aria-hidden="true" />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
function ServicesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Services"
        title="What I"
        italic="build."
        description="Choose a service to see the tools I use, examples of the work and how to get started."
      />
      <section className="section page-section">
        <h2 className="sr-only">Services</h2>
        <ServiceList />
        <Process />
      </section>
    </main>
  );
}

function ServiceDetailPage({ service }: { service: Service }) {
  const related = getRelatedProjects(service);
  return (
    <main id="main" tabIndex={-1}>
      <section className="detail-hero">
        <Link className="case-back-link" to="/services">
          <ArrowLeft size={18} /> All services
        </Link>
        <h1>{service.title}</h1>
        <p>{service.description}</p>
        <div className="button-row">
          <ButtonLink to={"/contact?type=" + service.slug}>Discuss a project</ButtonLink>
          <CalendlyLink className="button button-secondary" />
          <Link to="/projects" className="text-link">
            All projects
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="section split">
        <div>
          <h2>
            What’s <em>included.</em>
          </h2>
          <TagList items={service.tech} />
        </div>
        <ol className="numbered">
          {serviceCapabilities[service.slug].map((item, i) => (
            <li key={item}>
              <span>0{i + 1}</span>
              <strong>{item}</strong>
            </li>
          ))}
        </ol>
      </section>
      {service.slug === "full-stack-development" && (
        <section className="section split">
          <h2>
            Backend <em>&amp; cloud.</em>
          </h2>
          <div className="feature-list">
            {fullStackSpecializations.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <TagList items={item.tech} />
              </article>
            ))}
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="section related-section">
          <div className="section-heading">
            <h2>
              Related <em>work.</em>
            </h2>
          </div>
          <div className="project-grid">
            {related.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </section>
      )}
      <section className="section">
        <SectionLabel>From brief to launch</SectionLabel>
        <Process />
      </section>
      <FAQSection compact />
    </main>
  );
}

function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="section about-preview profile">
        <div>
          <SectionLabel>About me</SectionLabel>
          <h1>
            I’m <em>Usman Ali.</em>
          </h1>
          <p>
            I’m a full-stack developer working with Shopify, .NET and AI. I started freelancing in 2024 and
            spent time at AU Softs in Gujrat as a Shopify developer intern.
          </p>
          <p>
            My background in Meta Ads shapes how I build stores. I think about the whole journey, from the ad
            someone taps to the product page they land on and the steps it takes to check out.
          </p>
          <div className="button-row">
            <ButtonLink to="/contact?type=hiring">Discuss a role</ButtonLink>
            <ButtonLink to="/projects" secondary>
              View work
            </ButtonLink>
            <CalendlyLink className="text-link" />
          </div>
        </div>
        <img src={aboutPagePortrait} alt="Usman Ali" width="1026" height="1533" />
      </section>
      <section className="section split">
        <div>
          <h2>
            Work <em>experience.</em>
          </h2>
          <p>Freelance and in-house roles across software development, AI, Shopify and digital marketing.</p>
        </div>
        <ExperienceList entries={workExperience} />
      </section>
      <section className="section about-preview">
        <img src={aboutPortrait} alt="Developer workspace with frontend and backend tools" loading="lazy" />
        <div>
          <h2>
            How I <em>work.</em>
          </h2>
          <ol className="numbered">
            {[
              "Start with the customer’s task",
              "Keep the first release small",
              "Test and refine the details",
              "Ship with a handoff plan",
            ].map((text, i) => (
              <li key={text}>
                <span>0{i + 1}</span>
                <strong>{text}</strong>
              </li>
            ))}
          </ol>
          <TagList items={["React", "TypeScript", "Node.js", "Python", "Shopify", ".NET", "Azure", "AWS"]} />
        </div>
      </section>
    </main>
  );
}

function ProjectsPage() {
  const query = new URLSearchParams(location.search);
  const [filter, setFilter] = useState(
    projectGroups.find((g) => g.category === query.get("category"))?.category ?? "All",
  );
  const [search, setSearch] = useState(query.get("q") || "");
  const visibleGroups = projectGroups
    .filter((group) => filter === "All" || group.category === filter)
    .map((group) => ({
      ...group,
      projects: group.projects.filter((p) =>
        [p.title, p.category, ...p.tech, p.description]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    }))
    .filter((group) => group.projects.length);
  const count = visibleGroups.reduce((total, g) => total + g.projects.length, 0);
  function update(category: string, term: string) {
    setFilter(category);
    setSearch(term);
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (term) params.set("q", term);
    window.history.replaceState({}, "", "/projects" + (params.size ? "?" + params : ""));
  }

  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow={projects.length + " projects"}
        title="My"
        italic="work."
        description="Browse client stores and software projects. Open a project for the details, try the live site or explore the code."
      />
      <section className="section page-section">
        <div className="project-tools">
          <div className="filter-bar" role="group" aria-label="Filter projects">
            {["All", ...projectGroups.map((g) => g.category)].map((item) => (
              <button aria-pressed={filter === item} onClick={() => update(item, search)} key={item}>
                {item}
              </button>
            ))}
          </div>
          <label className="project-search">
            <Search size={18} />
            <input
              type="search"
              aria-label="Search projects"
              value={search}
              onChange={(e) => update(filter, e.target.value)}
              placeholder="Search projects or tools"
            />
          </label>
        </div>
        <p className="sr-only" role="status">
          {count} projects
        </p>
        {visibleGroups.map((group) => (
          <section
            className="project-category-section"
            id={"project-category-" + group.category.toLowerCase()}
            key={group.category}
          >
            <div className="section-heading">
              <h2>
                {group.category} <em>projects.</em>
              </h2>
              <span className="meta">({group.projects.length})</span>
            </div>
            <div className="project-grid">
              {group.projects.map((project) => (
                <ProjectCard project={project} key={project.slug} />
              ))}
            </div>
          </section>
        ))}
        {!count && (
          <div className="py-20 text-center">
            <h3>No projects match your search.</h3>
            <button className="button mt-6" onClick={() => update("All", "")}>
              Clear filters
              <X size={18} />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

function ProjectDetailPage({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const service =
    project.category === "Shopify"
      ? "shopify-development"
      : project.title.includes("AI ")
        ? "ai-engineering"
        : "full-stack-development";
  const inquiry = "/contact?type=" + service + "&project=" + project.slug;
  const limitedAccess = [
    "calculator-app",
    "student-evaluation-system",
    "glamvision-cosmetics",
    "ikhwan-unstitched",
  ].includes(project.slug);
  return (
    <main id="main" tabIndex={-1}>
      <section className="case-hero">
        <div className="case-study-topline">
          <Link to="/projects" className="case-back-link">
            <ArrowLeft size={18} />
            All projects
          </Link>
          <span className="case-study-count">
            {project.number} / {projects.length}
          </span>
        </div>
        <div className="case-title-row">
          <div>
            <SectionLabel>{project.category}</SectionLabel>
            <h1>{project.title}</h1>
          </div>
          <div>
            <p>{project.description}</p>
            <div className="card-links">
              {limitedAccess && (
                <Link to={inquiry} className="text-link">
                  Ask for a walkthrough
                  <Arrow />
                </Link>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-project-action"
                >
                  {limitedAccess ? "Store link" : "View live project"} <Arrow />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-project-action"
                >
                  {limitedAccess ? "Source (may be private)" : "View source"} <Arrow />
                </a>
              )}
            </div>
          </div>
        </div>
        <ProjectVisual project={project} detail />
        <div className="case-meta">
          {project.role && <span className="meta">{project.role}</span>}
          <TagList items={project.tech} />
        </div>
      </section>
      {(project.overview || project.challenge || project.solution) && (
        <section className="section split">
          <div>
            <h2>
              Build <em>notes.</em>
            </h2>
            {project.overview && <p>{project.overview}</p>}
          </div>
          <div className="feature-list">
            {project.challenge && (
              <article>
                <h3>Challenge</h3>
                <p>{project.challenge}</p>
              </article>
            )}
            {project.solution && (
              <article>
                <h3>Approach</h3>
                <p>{project.solution}</p>
              </article>
            )}
            {project.features.map((feature) => (
              <article key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="section case-cta">
        <h2>
          Have a similar <em>project?</em>
        </h2>
        <ButtonLink to={inquiry}>Send a brief</ButtonLink>
      </section>
      <nav className="case-project-navigation" aria-label="Browse projects">
        {previous && (
          <Link to={"/projects/" + previous.slug}>
            <span>
              <ArrowLeft size={16} /> Previous project
            </span>
            <strong>{previous.title}</strong>
          </Link>
        )}
        {next && (
          <Link to={"/projects/" + next.slug} className="next">
            <span>
              Next project <ArrowRight size={16} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </nav>
    </main>
  );
}

function BlogPage() {
  const topicOrder = ["Shopify", "AI", ".NET", "Cloud"];
  const availableCategories = [...new Set(articles.map((article) => article.category))];
  const categories = [
    "All",
    ...topicOrder.filter((item) => availableCategories.includes(item)),
    ...availableCategories.filter((item) => !topicOrder.includes(item)),
  ];
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? articles : articles.filter((article) => article.category === category);
  const [featured, ...remaining] = visible;
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Blog"
        title="Developer"
        italic="notes."
        description="Short guides on Shopify themes, full-stack development, reliable AI features and cloud deployment."
      />
      {featured && (
        <section className="section featured-article">
          <SectionLabel>Featured Article</SectionLabel>
          <div className="featured-grid">
            <Link
              to={`/blog/${featured.slug}`}
              className="featured-article-image"
              aria-label={`Read ${featured.title}`}
            >
              <ArticleArtwork article={featured} className="featured-article-art" />
            </Link>
            <div>
              <span className="project-category">
                {featured.category} · {featured.time}
              </span>
              <h2>
                <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p>{featured.excerpt}</p>
              <ButtonLink to={`/blog/${featured.slug}`} secondary>
                Read Article
              </ButtonLink>
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="article-categories">
          {categories.map((item) => (
            <button
              type="button"
              className={category === item ? "active" : ""}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        {remaining.length > 0 && <SectionLabel>Latest Articles</SectionLabel>}
        <div className="editorial-article-list">
          {remaining.map((article, index) => (
            <EditorialArticle article={article} index={index} key={article.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}

function ArticlePage({ article }: { article: Article }) {
  const articleIndex = articles.findIndex((item) => item.slug === article.slug);
  const previous = articleIndex > 0 ? articles[articleIndex - 1] : undefined;
  const next = articleIndex >= 0 ? articles[articleIndex + 1] : undefined;
  const headings =
    article.content?.filter(
      (block): block is Extract<ArticleBlock, { type: "heading" }> => block.type === "heading",
    ) ?? [];
  const showContents = headings.length >= 3;
  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug && item.category === article.category)
    .slice(0, 3);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        (document.querySelector(".article-body")?.getBoundingClientRect().bottom ?? 0) +
        window.scrollY -
        window.innerHeight;
      setReadingProgress(
        scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0,
      );
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [article.slug]);

  return (
    <main id="main" tabIndex={-1}>
      <div className="article-reading-progress" aria-hidden="true">
        <span style={{ width: `${readingProgress}%` }} />
      </div>
      <article className="article-page">
        <div className="article-topline">
          <Link to="/blog" className="article-back-link">
            <span aria-hidden="true">←</span> Back to Journal
          </Link>
          <span>ARTICLE / {String(articleIndex + 1).padStart(2, "0")}</span>
        </div>
        <header className="article-header">
          <SectionLabel>{article.category} / Journal</SectionLabel>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <div className="article-byline">
            {hasArticleDate(article) && <time>{article.date}</time>}
            <span>{article.time}</span>
            <span>By Usman Ali</span>
          </div>
        </header>
        <ArticleArtwork article={article} className="article-image" />
        <div className={`article-reading-layout ${showContents ? "has-contents" : ""}`}>
          {showContents && (
            <nav className="article-contents" aria-label="Table of contents">
              <span>In this article</span>
              {headings.map((heading) => (
                <a href={`#${articleHeadingId(heading.text)}`} key={heading.text}>
                  {heading.text}
                </a>
              ))}
            </nav>
          )}
          <div className="article-body">
            {article.content?.map((block, index) => {
              if (block.type === "heading")
                return (
                  <h2 id={articleHeadingId(block.text)} key={`${block.type}-${index}`}>
                    {block.text}
                  </h2>
                );
              if (block.type === "paragraph") return <p key={`${block.type}-${index}`}>{block.text}</p>;
              if (block.type === "quote")
                return <blockquote key={`${block.type}-${index}`}>“{block.text}”</blockquote>;
              return (
                <pre key={`${block.type}-${index}`}>
                  <code>{block.text}</code>
                </pre>
              );
            })}
          </div>
        </div>
        <footer className="article-closing">
          <div className="article-ending">
            <span>End of article</span>
            <Link to="/blog" className="text-link">
              Back to Journal <span aria-hidden="true">→</span>
            </Link>
          </div>
          {(previous || next) && (
            <nav className="article-pagination" aria-label="Browse articles">
              {previous ? (
                <Link to={`/blog/${previous.slug}`} className="article-pagination-link">
                  <span>
                    <span aria-hidden="true">←</span> Previous article
                  </span>
                  <strong>{previous.title}</strong>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/blog/${next.slug}`} className="article-pagination-link next">
                  <span>
                    Next article <span aria-hidden="true">→</span>
                  </span>
                  <strong>{next.title}</strong>
                </Link>
              )}
            </nav>
          )}
        </footer>
      </article>
      <section className="section related-articles">
        {relatedArticles.length > 0 && (
          <>
            <SectionLabel>Related Articles / {article.category}</SectionLabel>
            <div className="blog-grid">
              {relatedArticles.map((item) => (
                <BlogCard article={item} key={item.slug} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

const faqItems = [
  [
    "What type of projects do you work on?",
    "I work on full-stack web applications, AI-powered products, Shopify stores and customizations, APIs, .NET systems and cloud-ready digital products.",
  ],
  [
    "Do you work with startups?",
    "Yes. I can support startups from early product definition through implementation, launch and iteration.",
  ],
  [
    "Can you build custom Shopify solutions?",
    "Yes. This includes custom themes, Shopify Plus work, app integrations, API connections and performance optimization.",
  ],
  [
    "Can you integrate AI into an existing application?",
    "Yes. I can identify practical AI opportunities and integrate model APIs, automation and intelligent workflows into an existing product.",
  ],
  [
    "Do you provide API development?",
    "Yes. I build reliable REST APIs, authentication systems, database integrations and connections to third-party services.",
  ],
  [
    "Do you work with .NET / C#?",
    "Yes. I work with C#, ASP.NET Core, Entity Framework Core, SQL and the wider modern .NET ecosystem.",
  ],
  [
    "How does your development process work?",
    "The process moves through discovery, planning, building, launch and continued improvement—with clear communication throughout.",
  ],
  [
    "How can I start a project with you?",
    "Visit the contact page and share a short overview of what you are building, your priorities and where you need support.",
  ],
];

function FAQSection({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<number[]>(compact ? [0] : [0, 1]);
  const displayed = compact ? faqItems.slice(0, 4) : faqItems;

  const toggle = (index: number) => {
    setOpen((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  return (
    <section className={`section faq-section ${compact ? "compact-faq" : ""}`}>
      {!compact && (
        <div className="faq-page-heading">
          <h1>
            Frequently asked <em>questions.</em>
          </h1>
          <p>Here’s how I approach projects, from choosing a stack to planning a launch.</p>
        </div>
      )}
      {compact && <SectionLabel>Frequently Asked Questions</SectionLabel>}
      <div className="faq-grid">
        <div className="faq-intro">
          <h2>
            {compact ? (
              <>
                Before we <em>start.</em>
              </>
            ) : (
              <>
                Still <em>curious?</em>
              </>
            )}
          </h2>
          {!compact && (
            <>
              <p>
                Have a question that isn&apos;t covered here? Tell me a little about what you have in mind.
              </p>
              <CalendlyLink>Book a Call</CalendlyLink>
            </>
          )}
        </div>
        <div className="accordion">
          {displayed.map(([question, answer], index) => {
            const expanded = open.includes(index);
            const answerId = `faq-answer-${compact ? "compact-" : ""}${index}`;
            return (
              <article className={expanded ? "is-open" : ""} key={question}>
                <button
                  id={`${answerId}-trigger`}
                  onClick={() => toggle(index)}
                  aria-expanded={expanded}
                  aria-controls={answerId}
                >
                  <span className="faq-question-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{question}</span>
                  <strong>{expanded ? "−" : "+"}</strong>
                </button>
                <div
                  className="accordion-answer"
                  aria-hidden={!expanded}
                  id={answerId}
                  role="region"
                  aria-labelledby={`${answerId}-trigger`}
                >
                  <p>{answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQPage() {
  return (
    <main id="main" tabIndex={-1}>
      <FAQSection />
    </main>
  );
}

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
const useWebForm = accessKey && accessKey !== "replace_with_your_web3forms_access_key";

function ContactPage() {
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  const project = projects.find((p) => p.slug === params.get("project"));
  const initialType =
    type === "hiring" ? "Job opportunity" : (services.find((s) => s.slug === type)?.title ?? "");
  const [topic, setTopic] = useState(initialType);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const hiring = topic === "Job opportunity";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Select the address to copy it");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const subject = hiring ? "Job opportunity for Usman Ali" : "Portfolio inquiry — " + topic;
    setError(false);
    if (!useWebForm) {
      const body = [
        data.message,
        "",
        data.name,
        data.company,
        data.email,
        project ? "Project reference: " + project.title : "",
      ]
        .filter((line, i) => line || i === 1)
        .join("\n");
      // Keep the brief available if the browser has no email client.
      const draft = document.createElement("a");
      draft.href =
        "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      draft.target = "_blank";
      draft.rel = "noopener noreferrer";
      draft.click();
      setFeedback("Send the draft from your email app. If it didn’t open, email " + EMAIL + " directly.");
      return;
    }
    setBusy(true);
    setFeedback("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...data, access_key: accessKey, subject }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).success) throw new Error("Submission failed");
      form.reset();
      setTopic(initialType);
      setFeedback("Thanks, your message was sent. I’ll be in touch by email.");
    } catch {
      setError(true);
      setFeedback("I couldn’t confirm delivery. Please try again or email " + EMAIL + ".");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main id="main" tabIndex={-1}>
      <section className="section contact-layout">
        <div className="contact-intro">
          <div className="availability">
            <i /> Available for work
          </div>
          <h1>
            Let’s <em>talk.</em>
          </h1>
          <p>
            {hiring
              ? "Tell me about the team, the role and what you’d like me to work on."
              : "Tell me what you’re building, where you need help and when you’d like to launch."}
          </p>
          <p>Usually replies within 1–2 business days.</p>
          <CalendlyLink className="button button-dark">Book a 30-minute call</CalendlyLink>
          <div className="flex items-center gap-3">
            <a href={"mailto:" + EMAIL}>{EMAIL}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address" className="p-2">
              {copied === "Copied" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <span role="status" className="text-sm">
            {copied}
          </span>
        </div>
        <form onSubmit={onSubmit} aria-busy={busy} className="contact-form">
          <SectionLabel>{hiring ? "Hiring inquiry" : "Get in touch"}</SectionLabel>
          {project && (
            <label>
              Project reference
              <input name="reference" readOnly value={project.title} />
            </label>
          )}
          <label>
            What would you like to discuss?
            <select required name="projectType" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="" disabled>
                Choose a topic
              </option>
              {services.map((service) => (
                <option key={service.slug}>{service.title}</option>
              ))}
              <option>Job opportunity</option>
              <option>Something else</option>
            </select>
          </label>
          <div className="form-row">
            <label>
              Name
              <input required name="name" autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input required type="email" name="email" autoComplete="email" placeholder="you@company.com" />
            </label>
          </div>
          <label>
            Company <span>(optional)</span>
            <input name="company" autoComplete="organization" placeholder="Company or team" />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows={4}
              placeholder={
                hiring ? "Role, responsibilities and location…" : "Project goals, timeline and budget…"
              }
            />
          </label>
          <button disabled={busy} type="submit" className="button">
            {busy ? "Sending…" : useWebForm ? "Send message" : "Open email draft"}
            <Arrow />
          </button>
          {feedback && <p role={error ? "alert" : "status"}>{feedback}</p>}
        </form>
      </section>
      <section className="section split">
        <h2>
          Find me <em>online.</em>
        </h2>
        <Socials labels />
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main id="main" tabIndex={-1} className="not-found">
      <SectionLabel>404 — Page not found</SectionLabel>
      <h1>
        Page <em>not found.</em>
      </h1>
      <p>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink to="/">Return Home</ButtonLink>
    </main>
  );
}

function RouteView({ path }: { path: string }) {
  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const serviceSlug = legacyServiceAliases[serviceMatch[1]] ?? serviceMatch[1];
    const service = services.find((item) => item.slug === serviceSlug);
    return service ? <ServiceDetailPage service={service} /> : <NotFoundPage />;
  }

  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const project = projects.find((item) => item.slug === projectMatch[1]);
    return project ? <ProjectDetailPage project={project} /> : <NotFoundPage />;
  }

  const articleMatch = path.match(/^\/blog\/([^/]+)$/);
  if (articleMatch) {
    const article = articles.find((item) => item.slug === articleMatch[1]);
    return article ? <ArticlePage article={article} /> : <NotFoundPage />;
  }

  switch (path) {
    case "/":
      return <HomePage />;
    case "/services":
      return <ServicesPage />;
    case "/about":
      return <AboutPage />;
    case "/projects":
      return <ProjectsPage />;
    case "/blog":
      return <BlogPage />;
    case "/faq":
      return <FAQPage />;
    case "/contact":
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const [url, setUrl] = useState(() => new URL(location.href));
  const path = url.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const onPopState = () => setUrl(new URL(location.href));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const match = path.match(/^\/services\/([^/]+)$/);
    const canonicalService = match && legacyServiceAliases[match[1]];
    if (!canonicalService) return;
    window.history.replaceState({}, "", `/services/${canonicalService}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, [path]);

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Usman Ali — Full-Stack Developer, Shopify Expert & AI Engineer",
      "/services": "Services — Usman Ali",
      "/about": "About — Usman Ali",
      "/projects": "Projects — Usman Ali",
      "/blog": "Insights — Usman Ali",
      "/faq": "FAQ — Usman Ali",
      "/contact": "Contact — Usman Ali",
    };
    const [, section, slug] = path.split("/");
    const detail = section === "blog" ? articles : section === "services" ? services : projects;
    document.title =
      titles[path] || (detail.find((item) => item.slug === slug)?.title ?? "Page not found") + " — Usman Ali";
  }, [path]);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px 60px 0px" },
    );
    document
      .querySelectorAll(
        ".section-heading, .project-card, .blog-card, .service-row, .split, .principles article, .process li, .editorial-article, .footer-main, .about-preview",
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [url]);

  return (
    <div className="site">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.querySelector<HTMLElement>("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header path={path} />
      <RouteView key={path + url.search} path={path} />
      <Footer />
    </div>
  );
}
