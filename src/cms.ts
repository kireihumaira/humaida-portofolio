import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  profile as fallbackProfile,
  experiences as fallbackExperiences,
  projects as fallbackProjects,
  education as fallbackEducation,
  organizations as fallbackOrganizations,
  skillGroups as fallbackSkillGroups,
  certificates as fallbackCertificates,
  volunteering as fallbackVolunteering,
  type PortfolioItem,
  type Certificate,
} from "./portfolio";

export const NEXA_CONTENT_URL =
  import.meta.env.VITE_NEXA_CONTENT_URL ||
  "https://cms.razik.id/content/v1/humaida-portofolio.json";

export interface ProfileData {
  name: string;
  role: string;
  company: string;
  location: string;
  image: string;
  linkedin: string;
  resume: string;
  about: string;
  headline: string;
  aboutImage: string;
  aboutCaption: string;
  email: string;
  phone: string;
  seoDescription: string;
}

export interface EducationData {
  university: string;
  degree: string;
  specialization: string;
  period: string;
  gpa: string;
  scholarship: string;
}

export interface OrganizationData {
  name: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillGroupData {
  title: string;
  skills: string[];
}

export interface ResumeMeta {
  title: string;
  description: string;
}

export interface PortfolioData {
  profile: ProfileData;
  education: EducationData;
  experiences: PortfolioItem[];
  projects: PortfolioItem[];
  volunteering: PortfolioItem[];
  organizations: OrganizationData[];
  skillGroups: SkillGroupData[];
  certificates: Certificate[];
  cvPages: string[];
  resumeMeta: ResumeMeta;
}

export interface NexaSettings {
  name: string;
  headline: string;
  intro: string;
  email: string;
  phone: string;
  description: string;
}

export interface NexaItem {
  id: string;
  kind: string;
  title: string;
  slug: string;
  description: string;
  cover: string;
  gallery: string[];
  link: string;
  seo: string;
  fields?: Record<string, string>;
}

export interface NexaMedia {
  id: string;
  alt: string;
  url: string;
}

export interface NexaResponse {
  apiVersion: number;
  siteId: string;
  settings: NexaSettings;
  collections: Array<{
    id: string;
    name: string;
    fields: Array<{ id: string; label: string; type: string }>;
  }>;
  items: NexaItem[];
  media: NexaMedia[];
}

function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith(base)) {
    return path;
  }
  return base + path.replace(/^\/+/, "");
}

const DEFAULT_HOME_SLOTS: Record<string, PortfolioItem["homeSlot"]> = {
  shinryo: "current",
  "pln-ip": "featured",
  "pln-emi": "highlight",
  laboratory: "highlight",
};

const DEFAULT_FEATURED_PROJECTS = new Set(["ehc", "benosan", "satria", "gorobot"]);

export const fallbackData: PortfolioData = {
  profile: {
    ...fallbackProfile,
    headline: "Electrical engineering, research & innovation.",
    aboutImage: publicAsset("/images/profile/about.jpeg"),
    aboutCaption: "Institut Teknologi PLN",
    email: "",
    phone: "",
    seoDescription:
      "Humaida — Electrical Engineering, Instrumentation, Control Systems, Research and Innovation Portfolio.",
  },
  education: { ...fallbackEducation },
  experiences: fallbackExperiences.map((item) => ({
    ...item,
    homeSlot: item.homeSlot ?? DEFAULT_HOME_SLOTS[item.id] ?? "regular",
  })),
  projects: fallbackProjects.map((item) => ({
    ...item,
    featured: item.featured ?? DEFAULT_FEATURED_PROJECTS.has(item.id),
  })),
  volunteering: fallbackVolunteering,
  organizations: fallbackOrganizations,
  skillGroups: fallbackSkillGroups,
  certificates: fallbackCertificates,
  cvPages: [
    publicAsset("/documents/cv-page-1.jpg"),
    publicAsset("/documents/cv-page-2.jpg"),
  ],
  resumeMeta: {
    title: "Résumé.",
    description:
      "Professional experience, education, technical expertise, and qualifications.",
  },
};

function safeExternalUrl(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

function splitLines(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitCommaOrLines(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/[\r\n,]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function getField(item: NexaItem, key: string): string {
  return item.fields?.[key]?.trim() ?? "";
}

function resolveImages(item: NexaItem, mediaMap: Map<string, NexaMedia>): string[] {
  const ids = [item.cover, ...(item.gallery ?? [])].filter(Boolean);
  const urls: string[] = [];
  for (const id of ids) {
    const url = safeExternalUrl(mediaMap.get(id)?.url);
    if (url) urls.push(url);
  }
  return urls;
}

function normalizeHomeSlot(raw: string): PortfolioItem["homeSlot"] {
  const lower = raw.toLowerCase();
  if (lower === "featured" || lower === "highlight" || lower === "current") {
    return lower;
  }
  return "regular";
}

export function mapNexaToPortfolio(
  raw: NexaResponse,
  fallback: PortfolioData = fallbackData
): PortfolioData {
  if (!raw || raw.apiVersion !== 1 || !Array.isArray(raw.items) || raw.items.length === 0) {
    return fallback;
  }

  const mediaMap = new Map((raw.media ?? []).map((m) => [m.id, m]));
  const byKind = (kind: string) => raw.items.filter((item) => item.kind === kind);

  const profileItem = byKind("c-profile")[0];
  const profileImages = profileItem ? resolveImages(profileItem, mediaMap) : [];
  const profile: ProfileData = {
    name: raw.settings?.name?.trim() || profileItem?.title || fallback.profile.name,
    role: (profileItem && getField(profileItem, "f-role")) || fallback.profile.role,
    company: (profileItem && getField(profileItem, "f-company")) || fallback.profile.company,
    location: (profileItem && getField(profileItem, "f-location")) || fallback.profile.location,
    image: profileImages[0] || fallback.profile.image,
    linkedin: safeExternalUrl(profileItem?.link) || fallback.profile.linkedin,
    resume: fallback.profile.resume,
    about: profileItem?.description?.trim() || raw.settings?.intro?.trim() || fallback.profile.about,
    headline: raw.settings?.headline?.trim() || fallback.profile.headline,
    aboutImage: profileImages[1] || fallback.profile.aboutImage,
    aboutCaption:
      (profileItem && getField(profileItem, "f-about-caption")) || fallback.profile.aboutCaption,
    email: raw.settings?.email?.trim() || fallback.profile.email,
    phone: raw.settings?.phone?.trim() || fallback.profile.phone,
    seoDescription: raw.settings?.description?.trim() || fallback.profile.seoDescription,
  };

  const education: EducationData = profileItem
    ? {
        university: getField(profileItem, "f-university") || fallback.education.university,
        degree: getField(profileItem, "f-degree") || fallback.education.degree,
        specialization:
          getField(profileItem, "f-specialization") || fallback.education.specialization,
        period: getField(profileItem, "f-edu-period") || fallback.education.period,
        gpa: getField(profileItem, "f-gpa") || fallback.education.gpa,
        scholarship: getField(profileItem, "f-scholarship") || fallback.education.scholarship,
      }
    : fallback.education;

  const experienceItems = byKind("c-experience");
  const experiences: PortfolioItem[] =
    experienceItems.length > 0
      ? experienceItems.map((item) => ({
          id: item.slug || item.id,
          title: item.title,
          organization: getField(item, "f-organization"),
          period: getField(item, "f-period"),
          category: getField(item, "f-category") || "Experience",
          description: item.description,
          highlights: splitLines(getField(item, "f-highlights")),
          skills: splitCommaOrLines(getField(item, "f-skills")),
          images: resolveImages(item, mediaMap),
          homeSlot: normalizeHomeSlot(getField(item, "f-home-slot")),
        }))
      : fallback.experiences;

  const presentationMap = new Map<string, { slides: string[]; pdf?: string }>();
  for (const pres of byKind("c-presentations")) {
    const targetSlug = getField(pres, "f-project-slug");
    if (!targetSlug) continue;
    const slides = resolveImages(pres, mediaMap);
    const pdf = safeExternalUrl(pres.link) || undefined;
    if (slides.length > 0) {
      presentationMap.set(targetSlug, { slides, pdf });
    }
  }

  const projectItems = byKind("c-projects");
  const projects: PortfolioItem[] =
    projectItems.length > 0
      ? projectItems.map((item) => {
          const slug = item.slug || item.id;
          const cmsPres = presentationMap.get(slug);
          const fallbackPres = fallback.projects.find((p) => p.id === slug)?.presentation;
          const presentation = cmsPres
            ? {
                slides: cmsPres.slides,
                pdf: cmsPres.pdf || fallbackPres?.pdf,
              }
            : fallbackPres;

          return {
            id: slug,
            title: item.title,
            organization: getField(item, "f-organization"),
            period: getField(item, "f-period"),
            category: getField(item, "f-category") || "Project",
            description: item.description,
            highlights: splitLines(getField(item, "f-highlights")),
            skills: splitCommaOrLines(getField(item, "f-skills")),
            images: resolveImages(item, mediaMap),
            featured: getField(item, "f-featured").toLowerCase() === "ya",
            ...(presentation ? { presentation } : {}),
          };
        })
      : fallback.projects;

  const volunteeringItems = byKind("c-volunteering");
  const volunteering: PortfolioItem[] =
    volunteeringItems.length > 0
      ? volunteeringItems.map((item) => ({
          id: item.slug || item.id,
          title: item.title,
          organization: getField(item, "f-organization"),
          period: getField(item, "f-period"),
          category: getField(item, "f-category") || "Volunteering",
          description: item.description,
          highlights: splitLines(getField(item, "f-highlights")),
          skills: splitCommaOrLines(getField(item, "f-skills")),
          images: resolveImages(item, mediaMap),
        }))
      : fallback.volunteering;

  const credentialItems = byKind("c-credentials");
  const certificates: Certificate[] =
    credentialItems.length > 0
      ? credentialItems.map((item) => {
          const images = resolveImages(item, mediaMap);
          const cover = images[0];
          const externalLink = safeExternalUrl(item.link);
          const isMultiPage = item.gallery.length > 0 && images.length > 1;
          return {
            id: item.id,
            title: item.title,
            issuer: getField(item, "f-issuer"),
            category: getField(item, "f-category") || "General",
            year: getField(item, "f-year"),
            ...(cover ? { image: cover } : {}),
            ...(isMultiPage
              ? { pages: images }
              : externalLink || cover
                ? { file: externalLink || cover }
                : {}),
          };
        })
      : fallback.certificates;

  const organizationItems = byKind("c-organizations");
  const organizations: OrganizationData[] =
    organizationItems.length > 0
      ? organizationItems.map((item) => ({
          name: item.title,
          role: getField(item, "f-role"),
          period: getField(item, "f-period"),
          description: item.description,
        }))
      : fallback.organizations;

  const expertiseItems = byKind("c-expertise");
  const skillGroups: SkillGroupData[] =
    expertiseItems.length > 0
      ? expertiseItems.map((item) => ({
          title: item.title,
          skills: splitLines(getField(item, "f-skills")),
        }))
      : fallback.skillGroups;

  const resumePage = byKind("page").find((item) => item.slug === "resume");
  const resumeImages = resumePage ? resolveImages(resumePage, mediaMap) : [];
  const cvPages = resumeImages.length > 0 ? resumeImages : fallback.cvPages;
  const resumeMeta: ResumeMeta = resumePage
    ? {
        title: resumePage.title || fallback.resumeMeta.title,
        description: resumePage.description || fallback.resumeMeta.description,
      }
    : fallback.resumeMeta;
  const resumeLink = safeExternalUrl(resumePage?.link);
  if (resumeLink) {
    profile.resume = resumeLink;
  }

  return {
    profile,
    education,
    experiences,
    projects,
    volunteering,
    organizations,
    skillGroups,
    certificates,
    cvPages,
    resumeMeta,
  };
}

const CACHE_KEY = `nexacms:${NEXA_CONTENT_URL}`;

function readCachedData(): PortfolioData | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as NexaResponse;
    return mapNexaToPortfolio(parsed, fallbackData);
  } catch {
    return null;
  }
}

const PortfolioContext = createContext<PortfolioData>(fallbackData);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => readCachedData() ?? fallbackData);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(NEXA_CONTENT_URL, {
          credentials: "omit",
          cache: "no-store",
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`NexaCMS HTTP ${res.status}`);
        const json = (await res.json()) as NexaResponse;
        if (json.apiVersion !== 1) throw new Error("Unexpected NexaCMS apiVersion");
        if (Array.isArray(json.items) && json.items.length > 0) {
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(json));
          } catch {
            // Ignore sessionStorage quota or privacy mode errors.
          }
          setData(mapNexaToPortfolio(json, fallbackData));
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        console.warn("Using fallback portfolio data:", err);
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const roleLabel = data.profile.role || "Portfolio";
    document.title = `${data.profile.name} — ${roleLabel}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && data.profile.seoDescription) {
      meta.setAttribute("content", data.profile.seoDescription);
    }
  }, [data.profile.name, data.profile.role, data.profile.seoDescription]);

  return createElement(PortfolioContext.Provider, { value: data }, children);
}

export function usePortfolio(): PortfolioData {
  return useContext(PortfolioContext);
}
