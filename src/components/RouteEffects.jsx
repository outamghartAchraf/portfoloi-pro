import { useEffect, useLayoutEffect } from "react";
import { useLocation, useMatch, useNavigationType } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS } from "../data/projects";
import portrait from "../assets/portrait-840.webp";

const descriptions = {
  home: "hero.intro",
  about: "about.intro",
  skills: "skills.sub",
  projects: "projects.sub",
  resume: "resume.sub",
  contact: "contact.sub",
};

function RouteEffects() {
  const { pathname, key } = useLocation();
  const action = useNavigationType();
  const { t, language } = useLanguage();
  const match = useMatch("/projects/:slug");
  const project = PROJECTS.find((entry) => entry.slug === match?.params.slug);
  const page = pathname.replace(/^\/|\/$/g, "").toLowerCase() || "home";

  useLayoutEffect(() => {
    // Let browser history restore scroll on Back and Forward.
    if (action === "POP") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const heading = document.querySelector("main h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [key, action]);

  useEffect(() => {
    const item = project && t(`projects.items.${project.key}`);
    const known = Object.hasOwn(descriptions, page) && (page !== "home" || pathname === "/");
    let title = t("missingPage");
    let description = title;
    if (item) {
      title = item.title;
      description = item.summary || item.desc;
    } else if (match) {
      title = t("projects.caseStudy.notFoundTitle");
      description = t("projects.caseStudy.notFound");
    } else if (known) {
      title = page === "home" ? t("hero.role") : t(`nav.${page}`);
      description = t(descriptions[page]);
    }

    document.title = `${title} | Achraf Outamghart`;
    const url = new URL(window.location.origin);
    url.pathname = pathname;
    document.querySelector('link[rel="canonical"]').href = url.href;
    document.querySelector('meta[name="robots"]').content = known || item ? "index,follow" : "noindex";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:url"]').content = url.href;
    document.querySelector('meta[property="og:image"]').content = new URL(project?.image || portrait, url).href;
  }, [pathname, page, project, match, language, t]);

  return null;
}

export default RouteEffects;
