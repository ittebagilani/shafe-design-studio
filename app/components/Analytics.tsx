"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const id = "G-HVZLM3L1QE";
const adsId = "AW-18656843634";
const key = "shafe-analytics";
// Existing "allow" choices cover Analytics only.
const choices = { decline: "Decline", allow: "Analytics only", both: "Allow both" } as const;
type Choice = keyof typeof choices;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    "ga-disable-G-HVZLM3L1QE"?: boolean;
  }
}

function consent(analytics: boolean, ads: boolean) {
  return {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: ads ? "granted" : "denied",
    ad_user_data: ads ? "granted" : "denied",
    ad_personalization: "denied",
  };
}

function init(ads: boolean) {
  window.dataLayer ||= [];
  window.gtag = function () {
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", consent(true, ads));
  window.gtag("js", new Date());
  window.gtag("config", id, {
    send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + (ads ? adsId : id);
  script.referrerPolicy = "origin";
  document.head.appendChild(script);
}

function pageLocation() {
  const page = new URL(location.pathname, location.origin);
  const query = new URLSearchParams(location.search);
  for (const name of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = query.get(name);
    if (value && /^[a-z0-9_-]{1,80}$/i.test(value)) page.searchParams.set(name, value);
  }
  return page.href;
}

export function recordConsultation() {
  if (location.pathname !== "/book" || window["ga-disable-G-HVZLM3L1QE"]) return;
  window.gtag?.("event", "generate_lead", {
    send_to: id, page_location: location.origin + "/book", page_referrer: "",
  });
}

export function AnalyticsSettings() {
  return (
    <button type="button" className="text-xs underline underline-offset-4"
      onClick={() => window.dispatchEvent(new Event(key))}>
      Cookie settings
    </button>
  );
}

export function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice>();
  const [open, setOpen] = useState(false);
  const lastConsent = useRef<Choice | undefined>(undefined);
  const adsConfigured = useRef(false);
  const previous = useRef("");
  const enabled = path !== "/admin" && !path.startsWith("/admin/");

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(key); } catch {}
    if (saved === "allow" || saved === "decline" || saved === "both") setChoice(saved);
    else setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(key, show);
    return () => window.removeEventListener(key, show);
  }, []);

  useEffect(() => {
    const analytics = enabled && (choice === "allow" || choice === "both");
    const ads = enabled && choice === "both";
    const current = enabled ? choice : "decline";
    if (window.gtag && current !== lastConsent.current) {
      window.gtag("consent", "update", consent(analytics, ads));
    }
    lastConsent.current = current;
    if (!analytics) {
      window["ga-disable-G-HVZLM3L1QE"] = true;
      previous.current = "";
      return;
    }
    window["ga-disable-G-HVZLM3L1QE"] = false;
    if (!window.gtag) init(ads);
    if (ads && !adsConfigured.current) {
      window.gtag?.("config", adsId, {
        page_location: pageLocation(), page_referrer: "",
        allow_ad_personalization_signals: false,
      });
      adsConfigured.current = true;
    }
    if (previous.current === path) return;
    let referrer = "";
    try { referrer = new URL(document.referrer).origin; } catch {}
    window.gtag?.("event", "page_view", {
      send_to: id, page_location: pageLocation(), page_title: document.title,
      page_referrer: previous.current ? location.origin + previous.current : referrer,
    });
    previous.current = path;
  }, [choice, enabled, path]);

  function choose(value: Choice) {
    try { localStorage.setItem(key, value); } catch {}
    if (value !== "both" && (choice === "both" || value === "decline")) {
      const names = document.cookie.split(";").map(pair => pair.split("=")[0].trim());
      for (const name of names) {
        if (!/^_gcl_/.test(name) && !(value === "decline" && /^_ga($|_)/.test(name))) continue;
        for (const domain of ["", "; Domain=shafedesign.studio"]) {
          document.cookie = name + "=; Max-Age=0; Path=/" + domain;
        }
      }
    }
    setChoice(value);
    setOpen(false);
  }

  if (!enabled || !open) return null;
  return (
    <aside aria-label="Analytics cookies" className="fixed inset-x-4 bottom-4 z-[90] mx-auto flex max-w-3xl flex-wrap items-center gap-4 rounded-xl border border-umber/20 bg-cream p-5 text-sm text-ink shadow-lg md:bottom-6">
      <p className="flex-1 basis-[300px]">
        Google Analytics measures visits and consultation requests. Google Ads measures
        which ads bring visitors here. May we use cookies for these purposes?
        You can change your choice in Cookie settings.{" "}
        <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses data</a>
      </p>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(choices) as Choice[]).map(value => (
          <button key={value} type="button" onClick={() => choose(value)}
            className="rounded-lg border border-ink px-3 py-3 hover:bg-ink hover:text-cream">
            {choices[value]}
          </button>
        ))}
      </div>
    </aside>
  );
}
