export interface PillarMediaItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  metric: string;
  theme: "amber" | "teal" | "slate" | "gold";
  /**
   * Drop your image into /public/images/ and set its path here (e.g. "/images/protein.jpg").
   * Leave as null to show the built-in vector silhouette artwork.
   */
  imageSrc: string | null;
  imageAlt: string;
}

export interface ProcessStageItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  statLabel: string;
  statValue: string;
  /**
   * Drop your stage image into /public/images/ and set its path here (e.g. "/images/stage-1.jpg").
   * Leave as null to show the built-in bioconversion schematic artwork.
   */
  imageSrc: string | null;
  imageAlt: string;
  imagePosition?: string;
}

export const SITE_MEDIA = {
  brand: {
    name: "A4Conserv",
    legalName: "A4Conserv Pvt. Ltd.",
    tagline: "Wealth Out of Waste — Conserve to Preserve",
    logoSrc: "/images/A4Conserv Pvt. Ltd._20241213_112352_0000.png" as string | null,
    logoDarkSrc: "/images/A4Conserv Pvt. Ltd._20241213_112352_0000.png" as string | null,
    logoAlt: "A4Conserv Wealth Out of Waste circular economy logo",
  },
  hero: {
    videoSrc: "/images/greenmission.mp4" as string | null,
    mobileVideoSrc: null as string | null,
    posterSrc: "/images/hero-preview.jpg" as string | null,
    mobilePosterSrc: null as string | null,
    headlineLine1: "The Shape of",
    headlineLine2: "Recovered Value.",
    scrollHint: "Scroll down to play the video",
  },
  impact: {
    backgroundSrc: "/images/Guardian Fly_ From Waste to Wealth.png" as string | null,
    backgroundAlt: "Guardian Black Soldier Fly turning organic waste into wealth and protecting lives",
  },
  pillars: [
    {
      id: "bio-protein",
      title: "Bio-Protein",
      tagline: "Where yesterday's food waste transforms into tomorrow's protein.",
      description:
        "High-protein Hermetia illucens larval meal powers fish and poultry feed—replacing costly fishmeal with locally bioconverted nutrition.",
      metric: "High-Protein Meal",
      theme: "amber",
      imageSrc: "/images/bioprotien.jpg",
      imageAlt: "Hands holding harvested Black Soldier Fly larvae for bio-protein meal",
    },
    {
      id: "daily-reset",
      title: "IoT Bioconversion",
      tagline: "Turnkey 10 TPD units converting organic scraps in 14 days.",
      description:
        "Collected, shredded, and fed to Black Soldier Fly larvae inside sensor-monitored IoT climate bays—zero chemicals, zero burning, zero landfill methane.",
      metric: "10 TPD Modular",
      theme: "teal",
      imageSrc: "/images/bsffeeding.jpg",
      imageAlt: "Black Soldier Fly larvae feeding on organic fruit and vegetable waste",
    },
    {
      id: "living-frass",
      title: "Living Frass",
      tagline: "Every biological ending feeds a regenerative harvest.",
      description:
        "Stabilized larval castings deliver rich organic fertilizer to regional farmers, restoring soil vitality while cutting chemical fertilizer dependency.",
      metric: "Organic Soil Input",
      theme: "gold",
      imageSrc: "/images/frass.jpg",
      imageAlt: "Hand holding nutrient-rich Black Soldier Fly organic frass fertilizer",
    },
    {
      id: "bio-lipids",
      title: "BSF Oil",
      tagline: "Cold-pressed insect lipids unlocking circular bio-markets.",
      description:
        "Harvested, dried, and mechanically pressed to extract nutrient-rich BSF oil serving high-value feed, pet nutrition, and cosmetic applications.",
      metric: "Zero Secondary Waste",
      theme: "slate",
      imageSrc: "/images/bsfoil.webp",
      imageAlt: "Dried Black Soldier Fly larvae alongside cold-pressed golden BSF oil",
    },
  ] satisfies PillarMediaItem[],
  stages: [
    {
      step: "01",
      title: "Collect & Shred Organics",
      subtitle: "From homes, markets & kitchens",
      description:
        "Vegetable peels, fruit scraps, hotel leftovers, and agro-residues are collected before landfill decomposition can generate methane—28x more potent than CO₂—and shredded into uniform substrate.",
      statLabel: "Methane Prevented",
      statValue: "28x Potency Cut",
      imageSrc: "/images/1.jpg",
      imageAlt: "Fresh organic fruit, vegetable, and kitchen food scraps collected for BSF substrate",
      imagePosition: "object-center",
    },
    {
      step: "02",
      title: "IoT-Controlled Larval Feeding",
      subtitle: "Temperature & humidity precision",
      description:
        "Black Soldier Fly larvae feed voraciously inside IoT-monitored units (~27.1°C) with no chemicals and no burning, storing dense natural protein and lipids over ~14 days.",
      statLabel: "Cycle Time",
      statValue: "~14 Days",
      imageSrc: "/images/2.webp",
      imageAlt: "A4Conserv containerized Black Soldier Fly larvae and frass production unit",
      imagePosition: "object-center",
    },
    {
      step: "03",
      title: "Harvest, Dry & Mechanical Press",
      subtitle: "Clean separation into 3 products",
      description:
        "Mature larvae are harvested, gently dried, and cold-pressed—extracting golden BSF oil while the remaining high-protein cake and larval frass separate cleanly.",
      statLabel: "Turnkey Setup",
      statValue: "30–45 Days",
      imageSrc: "/images/3.png",
      imageAlt: "Operator pressing dried Black Soldier Fly larvae into BSF oil and high-protein meal",
      imagePosition: "object-[center_18%]",
    },
    {
      step: "04",
      title: "Wealth Out of Waste",
      subtitle: "Rural livelihoods & green return",
      description:
        "Each 10 TPD unit delivers high-protein fish & poultry meal, farmer-ready organic frass, and BSF oil while creating 10 local livelihoods led by women-led Self-Help Groups.",
      statLabel: "Local Jobs / Unit",
      statValue: "10 Livelihoods",
      imageSrc: "/images/4.jpg",
      imageAlt: "Women-led Self-Help Group converting organic waste into soil frass, bio-protein meal, and BSF oil",
      imagePosition: "object-[center_20%]",
    },
  ] satisfies ProcessStageItem[],
} as const;
