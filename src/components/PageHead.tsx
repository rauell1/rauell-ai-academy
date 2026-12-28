import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: "name" | "property", value: string) => () => {
  const el = document.createElement("meta");
  el.setAttribute(key, value);
  return el;
};

/** Keeps the title, description, canonical URL and robots tag in step with the current route. */
export function PageHead() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const head = pageHead(pathname);
    document.title = head.title;
    setTag('meta[name="description"]', meta("name", "description"), "content", head.description);
    setTag('meta[name="robots"]', meta("name", "robots"), "content", head.robots);
    setTag('meta[property="og:title"]', meta("property", "og:title"), "content", head.title);
    setTag('meta[property="og:description"]', meta("property", "og:description"), "content", head.description);
    setTag('meta[property="og:url"]', meta("property", "og:url"), "content", head.canonical);
    setTag('link[rel="canonical"]', () => {
      const el = document.createElement("link");
      el.rel = "canonical";
      return el;
    }, "href", head.canonical);
  }, [pathname]);
  return null;
}
