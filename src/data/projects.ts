export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  type: "Individual Project" | "Group Project";
  brief: string;
  longDescription: string;
  tags: string[];
  features: ProjectFeature[];
  process: string[];
  tools: string[];
  context: string;
  accent: string;
  bg: string;
  tier: "main" | "sub";
}

export const projects: Project[] = [
  // ── Main projects ───────────────────────────────────────────────
  {
    slug: "celer",
    number: "01",
    code: "CELER",
    title: "Celer",
    subtitle: "Cycling Water Bottle",
    category: "Product Design",
    duration: "8 Weeks",
    type: "Individual Project",
    tier: "main",
    brief:
      "A water bottle designed specifically for cycling enthusiasts. Providing a more professional, safer and high-efficiency drinking experience.",
    longDescription:
      "Celer challenges a long-held assumption: must a cycling water bottle be disposable? Field research into UCI road-race rules revealed how the throw-away culture of professional cycling has shaped the entire consumer category — leading to fragile, ergonomically thin, and visually anonymous products. Celer reframes the bottle as a piece of personal kit, like a jersey or helmet — durable, modular, and worth keeping.",
    tags: ["Product Design", "Durable Design", "Ergonomics Evaluation", "Sustainability"],
    features: [
      {
        title: "Reverse-hold geometry",
        description:
          "An upside-down resting form keeps the nozzle protected from grit, mud, and exhaust during a ride — no cleaning ritual required at the next pit stop.",
      },
      {
        title: "Double-layer architecture",
        description:
          "A replaceable Tritan inner tank handles hygiene, while a hard PA (Polyamide) outer shell takes the abuse. Each layer can be replaced independently.",
      },
      {
        title: "Streamlined aero shell",
        description:
          "CFD simulations at 10/20/40 km/h confirmed the form outperforms conventional bottles at all three speeds.",
      },
      {
        title: "Eco-conscious materials",
        description:
          "BPA-free Tritan + recycled silicone seal. Modular upgrades (UV steriliser, filter) extend the life of a single shell.",
      },
    ],
    process: [
      "User interviews (2 cyclists · 7 + 10 yrs experience)",
      "UCI rule-book review · waste analysis",
      "Sketch ideation · 30+ concepts",
      "Aerodynamic CFD (10/20/40 km/h)",
      "Material tests · abrasion, mechanical, thermal, UV",
      "1:1 model · on-bike ergonomic testing",
    ],
    tools: ["Rhino", "Keyshot", "Ansys CFD", "Vacuum forming", "User research"],
    context: "Industrial Design Studio · 2024",
    accent: "rgb(255, 107, 53)",
    bg: "url('/images/projects/celer.png') center/cover no-repeat, linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)",
  },
  {
    slug: "observia",
    number: "02",
    code: "OBSERVIA",
    title: "Observia",
    subtitle: "Multi-Purpose Outdoor Binoculars",
    category: "Product Design",
    duration: "12 Weeks",
    type: "Individual Project",
    tier: "main",
    brief:
      "Optical elements meet modern imaging — a versatile telescope built for both observation and photography.",
    longDescription:
      "Observia condenses three field-research instruments — binoculars, camera, and route-tracking display — into a single device shaped around the human hand. Born from a two-week field study in Inner Mongolia (1–13 Aug 2024), the design responds directly to researchers' real complaints: heavy gear, equipment-switching that breaks attention, and heatstroke risk on long line-transect surveys.",
    tags: ["Integrated Design", "Pattern Design", "Optical Structure Design", "Field Research"],
    features: [
      {
        title: "Three optical paths in one body",
        description:
          "Binoculars Mode (path 1, direct optics) · Camera Mode (path 2, half-mirror to CMOS) · Map Mode (path 3, camera lens to display).",
      },
      {
        title: "Fly-bird-type form",
        description:
          "Hand-curve-matched grip with a 30° wrist angle reduces muscle tension during steady focus.",
      },
      {
        title: "Field-research informed",
        description:
          "Two weeks shadowing biology researchers on line-transect surveys in Inner Mongolia. Watched · timed · catalogued every gear-switch.",
      },
      {
        title: "Single-handed control cluster",
        description:
          "Power, mode, shutter, and record on the dominant-hand thumb plate; secondary information display on the optical bridge.",
      },
    ],
    process: [
      "Field research · Inner Mongolia, 2 weeks",
      "User interviews · 2 senior researchers",
      "Competitor analysis · Leica Trinovid · Sony DEV-50",
      "Optical-path study · 30+ form sketches",
      "Hand-anatomy modelling · 30° angle study",
      "Final mode UI · binoculars, camera, map",
    ],
    tools: ["Rhino", "Keyshot", "Optical-path diagramming", "Field ethnography"],
    context: "Industrial Design Studio · 2024",
    accent: "rgb(74, 124, 89)",
    bg: "url('/images/projects/observia.png') center/cover no-repeat, linear-gradient(135deg, #3d5a47 0%, #2a3f31 100%)",
  },
  {
    slug: "mirage",
    number: "03",
    code: "MIRAGE",
    title: "Mirage",
    subtitle: "Self-Deception · Wearable",
    category: "Interactive Design",
    duration: "12 Weeks",
    type: "Group Project",
    tier: "main",
    brief:
      "An arm-worn device that detects physiological responses and amplifies them as haptic feedback — surfacing self-deception in real time.",
    longDescription:
      "Self-deception is a complex psychological phenomenon often deployed under high-cognitive-load — a protective mechanism that becomes a barrier to growth. Mirage proposes a theory called Amplified Awareness Through Biophysical Feedback (AABF): by amplifying physiological tells (HRV, GSR, EMG) into perceptible haptic and thermal signals, the wearer is pulled out of dissonance and into reconciliation. The form is sculpted from the anatomy of the human forearm muscle, so that the device feels like an extension of the body it is reading.",
    tags: ["Interactive Design", "Experimental Discussion", "Human Psychology", "Wearable"],
    features: [
      {
        title: "AABF feedback loop",
        description:
          "Detection (sensor cluster) → feedback (haptic + thermal + visual) → cognitive reconciliation (guided prompts).",
      },
      {
        title: "Inflatable muscle modular",
        description:
          "Rubber-latex modules inflate and deflate at the wearer's heart-rate frequency — a literal externalisation of internal state.",
      },
      {
        title: "Anatomy-driven form",
        description:
          "Forearm-muscle silhouettes guided the soft-material prototyping — sketch model → fabric sleeve → 3D-printed mould → final silicone modular.",
      },
      {
        title: "Sensor cluster",
        description:
          "SparkFun pulse sensor (radial artery) · LilyPad temperature sensor (wrist) · EMG electrodes (forearm) · driven by Arduino Uno + air-pump controller.",
      },
    ],
    process: [
      "Background research · self-deception literature",
      "AABF theory paper · feedback-loop diagram",
      "Sensor selection · pulse, GSR, EMG, temperature",
      "Form ideation · forearm-muscle anatomy study",
      "Prototype iteration · sketch · fabric · 3D-printed mould · silicone",
      "Hardware integration · Arduino + pump + valve",
      "User testing · pulse-sync inflation/deflation",
    ],
    tools: ["Arduino", "SparkFun sensors", "Rubber-latex moulding", "3D printing", "C/C++"],
    context: "Group Project · Interactive Design Studio · 2024",
    accent: "rgb(135, 206, 235)",
    bg: "url('/images/projects/mirage.png') center/cover no-repeat, linear-gradient(135deg, #1a2940 0%, #0d1730 100%)",
  },

  // ── Sub projects ────────────────────────────────────────────────
  {
    slug: "duo-bench",
    number: "04",
    code: "Duo Bench",
    title: "Duo Bench",
    subtitle: "FEA-driven Outdoor Bench",
    category: "FEA Study",
    duration: "5 Weeks",
    type: "Individual Project",
    tier: "sub",
    brief: "An outdoor bench designed for studying the application of FEA (Finite Element Analysis).",
    longDescription:
      "The brief was to learn the tools, but Duo Bench became a study in how aesthetic decisions influence structural behaviour. Mid-Century Modern formal language was paired with SolidWorks Simulation to discover where the design wanted to fail — and where it could be safely thinned.",
    tags: ["FEA Study", "SolidWorks Simulation", "Mid-Century Modern", "Polypropylene"],
    features: [
      {
        title: "Simplification before analysis",
        description: "Aesthetic fillets removed · screws abstracted to pins · structure split into 5 main parts.",
      },
      {
        title: "Convergence study",
        description: "Element size 47 → 25 mm tested · 25 mm chosen as the best efficiency / accuracy trade-off.",
      },
      {
        title: "Three-scenario load test",
        description:
          "Support, connection, and bench-seat scenarios — all yielded actionable optimisation directions (drill-hole reinforcement, middle-edge thickness, overall thickness).",
      },
    ],
    process: [
      "Mid-Century Modern reference study",
      "5-part assembly modelling",
      "Convergence + manual mesh control",
      "Three scenario loading runs",
      "Optimisation directions documented",
    ],
    tools: ["SolidWorks", "SolidWorks Simulation", "Polypropylene material library"],
    context: "MMME3096 Industrial Design Professional Practice 3B · 2024",
    accent: "rgb(160, 160, 160)",
    bg: "linear-gradient(135deg, #c8c8c8 0%, #9a9a9a 100%)",
  },
  {
    slug: "cofe",
    number: "05",
    code: "COFE",
    title: "COFE",
    subtitle: "Portable Coffee Percolator",
    category: "Product Design",
    duration: "4 Weeks",
    type: "Individual Project",
    tier: "sub",
    brief: "A lighter, smaller-volume and more portable 1–2 person coffee percolator.",
    longDescription:
      "COFE strips the household percolator down to a one-or-two-cup, travel-friendly object. The brief was self-set: how light and how small can a percolator be without compromising the brewing ritual?",
    tags: ["Product Design", "Compact Form", "Domestic Object"],
    features: [
      {
        title: "Travel-scale volume",
        description: "Sized for one or two cups — enough for a desk pot or a hotel room.",
      },
      {
        title: "Single-piece silhouette",
        description: "A continuous body with minimal seams — fewer parts to wash, fewer parts to break.",
      },
    ],
    process: ["Volume study", "Silhouette sketches", "Material exploration"],
    tools: ["Rhino", "Keyshot"],
    context: "Self-initiated · 2024",
    accent: "rgb(212, 160, 94)",
    bg: "linear-gradient(135deg, #e8d4b3 0%, #b8946a 100%)",
  },
  {
    slug: "leaf-chair",
    number: "06",
    code: "Leaf Chair",
    title: "Leaf Chair",
    subtitle: "Mid-Century Modern Lounge Chair",
    category: "Furniture Design",
    duration: "6 Weeks",
    type: "Individual Project",
    tier: "sub",
    brief: "An organic Mid-Century Modern lounge chair inspired by leaves.",
    longDescription:
      "Leaf Chair takes the visual language of a single fallen leaf — its curl, its rib, its taper — and translates it into a moulded shell suited to relaxed reading or conversation.",
    tags: ["Furniture", "Mid-Century Modern", "Organic Form"],
    features: [
      {
        title: "Single-shell construction",
        description: "Inspired by the curve of a leaf, the seat and back read as one continuous moulded surface.",
      },
      {
        title: "Slim wooden frame",
        description: "A stained timber base anchors the organic shell to the floor without crowding it.",
      },
    ],
    process: ["Botanical reference", "Form sketches", "1:5 scale model"],
    tools: ["Rhino", "Keyshot"],
    context: "Furniture Design module · 2024",
    accent: "rgb(61, 90, 71)",
    bg: "linear-gradient(135deg, #4a6b56 0%, #2e4434 100%)",
  },
  {
    slug: "site",
    number: "07",
    code: "Site",
    title: "Site",
    subtitle: "Smart Vibrating Brace",
    category: "Product Design",
    duration: "6 Weeks",
    type: "Individual Project",
    tier: "sub",
    brief:
      "A smart vibrating brace designed for visually impaired people for assistive locating, holding and ranging.",
    longDescription:
      "Site is a wearable assistive device for the visually impaired. Worn on the wrist, it emits short-range vibrations that translate spatial information — distance to objects, hand orientation, grip stability — into haptic patterns the wearer can read by feel.",
    tags: ["Accessibility", "Wearable", "Haptic Feedback"],
    features: [
      {
        title: "Three modes",
        description: "Locating — find an object · Holding — grip stability · Ranging — distance estimation.",
      },
      {
        title: "Discreet wrist form",
        description: "Sized to feel like a quiet bracelet, not medical equipment.",
      },
    ],
    process: ["User research with low-vision testers", "Mode mapping", "Haptic-pattern study"],
    tools: ["Rhino", "Arduino prototype", "Haptic motors"],
    context: "Accessibility studio · 2023",
    accent: "rgb(180, 180, 200)",
    bg: "linear-gradient(135deg, #f0f0f0 0%, #c8ccd6 100%)",
  },
  {
    slug: "scoot-drop",
    number: "08",
    code: "Scoot-Drop",
    title: "Scoot-Drop",
    subtitle: "Transformable Electric Kick Scooter",
    category: "Product Design",
    duration: "6 Weeks",
    type: "Individual Project",
    tier: "sub",
    brief: "A transformable electric kick scooter for students to cruise around campus and get deliveries.",
    longDescription:
      "Scoot-Drop is a dual-mode kick scooter for the campus economy. In Cruise Mode it's a slim commuter; in Delivery Mode the deck transforms to carry a parcel cradle, so students can run last-mile drops between classes.",
    tags: ["Mobility", "Transformable", "Student-life"],
    features: [
      {
        title: "Cruise → Delivery in seconds",
        description: "Deck mechanism unfolds a cargo cradle without tools.",
      },
      {
        title: "Campus-scale battery",
        description: "Sized for a full day of class-to-class hops, plus a few delivery jobs on top.",
      },
    ],
    process: ["Use-case interviews", "Mechanism sketching", "Folding study"],
    tools: ["Rhino", "Keyshot"],
    context: "Mobility studio · 2023",
    accent: "rgb(59, 130, 246)",
    bg: "linear-gradient(135deg, #5a8fdb 0%, #2a5ba8 100%)",
  },
  {
    slug: "smart",
    number: "09",
    code: "Smart",
    title: "Smart",
    subtitle: "Sustainable Store-Operative System",
    category: "System Design",
    duration: "8 Weeks",
    type: "Group Project",
    tier: "sub",
    brief: "A sustainable store-operative programme designed for a smart-car brand.",
    longDescription:
      "Smart is a system-design proposal for a small electric-car brand's retail showroom. Instead of treating each store as an island, the programme centralises consumables (cleaning kits, demo accessories, charging cables) into a circular loop between dealers and the brand HQ — cutting waste and reducing per-store overhead.",
    tags: ["System Design", "Retail", "Circular Economy"],
    features: [
      {
        title: "Circular consumables loop",
        description: "Used materials are returned to HQ, refurbished, and re-issued — no per-store landfill.",
      },
      {
        title: "Operating-cost study",
        description: "Modelled the per-store savings under three rollout scales.",
      },
    ],
    process: ["Stakeholder mapping", "Lifecycle analysis", "Service-blueprint diagrams"],
    tools: ["Service design canvas", "Figma", "Excel"],
    context: "System Design module · 2023",
    accent: "rgb(34, 197, 94)",
    bg: "linear-gradient(135deg, #4caf50 0%, #1f6b30 100%)",
  },
];

export const mainProjects = projects.filter((p) => p.tier === "main");
export const subProjects = projects.filter((p) => p.tier === "sub");

export function getProjectBySlug(slug: string | null): Project | null {
  if (!slug) return null;
  return projects.find((p) => p.slug === slug) ?? null;
}
