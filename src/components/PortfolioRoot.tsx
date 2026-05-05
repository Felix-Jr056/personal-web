"use client";

import { useEffect, useState } from "react";
import { Preloader } from "./Preloader";
import { HeroIntro } from "./HeroIntro";
import { MainProjects } from "./MainProjects";
import { SubProjects } from "./SubProjects";
import { ContactFooter } from "./ContactFooter";
import { ProjectDetail } from "./ProjectDetail";

export function PortfolioRoot() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Always open at the top of the page — disable browser auto-scroll restoration
  // and snap to top after the preloader unmounts.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    // Re-snap right after the preloader (~2.1s) so any layout-shift doesn't strand us
    const t = setTimeout(() => window.scrollTo(0, 0), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Preloader />
      <main style={{ backgroundColor: "rgb(226, 229, 230)" }}>
        <HeroIntro onProjectClick={setOpenSlug} />
        <MainProjects onProjectClick={setOpenSlug} />
        <SubProjects onProjectClick={setOpenSlug} />
        <ContactFooter />
      </main>
      <ProjectDetail slug={openSlug} onClose={() => setOpenSlug(null)} />
    </>
  );
}
