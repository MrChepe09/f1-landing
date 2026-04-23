export type TeamKey = "ferrari" | "mercedes";

export type TeamData = {
  key: TeamKey;
  name: string;
  shortName: string;
  base: string;
  teamPrincipal: string;
  powerUnit: string;
  firstEntry: string;
  championships: string;
  drivers: Array<{ name: string; number: string; role: string }>;
  colors: {
    primary: string;
    secondary: string;
    highlight: string;
  };
  heroImage: string;
  carImage: string;
  gallery: string[];
  stats: Array<{ label: string; value: string }>;
  technicalSpecs: Array<{ label: string; value: string }>;
  milestones: Array<{ year: string; title: string; detail: string }>;
};

export const teamData: Record<TeamKey, TeamData> = {
  ferrari: {
    key: "ferrari",
    name: "Scuderia Ferrari",
    shortName: "Ferrari",
    base: "Maranello, Italy",
    teamPrincipal: "Frédéric Vasseur",
    powerUnit: "Ferrari 066/12 V6 turbo hybrid",
    firstEntry: "1950 (only team in every F1 season)",
    championships: "16 Constructors' • 15 Drivers'",
    drivers: [
      { name: "Charles Leclerc", number: "16", role: "Race Driver" },
      { name: "Lewis Hamilton", number: "44", role: "Race Driver" },
      { name: "Oliver Bearman", number: "87", role: "Reserve Driver" },
    ],
    colors: {
      primary: "#DC0000",
      secondary: "#2A0000",
      highlight: "#FFB4B4",
    },
    heroImage:
      "/ferrari_team.png",
    carImage: "/ferrari_scroll.png",
    gallery: [
        "/ferrari_gallery_1.png",
        "/ferrari_gallery_2.png",
        "/ferrari_gallery_3.png",
    ],
    stats: [
      { label: "Pole Positions", value: "250+" },
      { label: "Race Wins", value: "240+" },
      { label: "Fastest Laps", value: "260+" },
      { label: "Seasons in F1", value: "75+" },
    ],
    technicalSpecs: [
      { label: "Chassis", value: "Carbon-fiber composite monocoque" },
      { label: "Energy Recovery", value: "MGU-K + MGU-H hybrid system" },
      { label: "Gearbox", value: "8-speed sequential semi-automatic" },
      { label: "Fuel", value: "E10 sustainable blend" },
      { label: "DRS", value: "Hydraulic rear-wing actuation" },
      { label: "Weight", value: "798 kg (regulation minimum incl. driver)" },
    ],
    milestones: [
      {
        year: "1950",
        title: "The beginning",
        detail: "Ferrari enters Formula 1 and starts the longest continuous legacy in the sport.",
      },
      {
        year: "2000-2004",
        title: "The Schumacher era",
        detail: "A dominant period with multiple consecutive drivers' and constructors' titles.",
      },
      {
        year: "2022-2026",
        title: "Hybrid reset",
        detail: "Modern aero and operational upgrades push Ferrari back into consistent title contention.",
      },
    ],
  },
  mercedes: {
    key: "mercedes",
    name: "Mercedes-AMG PETRONAS Formula One Team",
    shortName: "Mercedes",
    base: "Brackley & Brixworth, United Kingdom",
    teamPrincipal: "Toto Wolff",
    powerUnit: "Mercedes-AMG F1 M15 E Performance",
    firstEntry: "1954 (modern works era since 2010)",
    championships: "8 Constructors' • 9 Drivers'",
    drivers: [
      { name: "George Russell", number: "63", role: "Race Driver" },
      { name: "Andrea Kimi Antonelli", number: "12", role: "Race Driver" },
      { name: "Mick Schumacher", number: "47", role: "Reserve Driver" },
    ],
    colors: {
      primary: "#00D2BE",
      secondary: "#011A1E",
      highlight: "#9EFFF5",
    },
    heroImage:
        "/mercedes_team.png",
    carImage:
        "/mercedes_scroll.png",
    gallery: [
      "/mercedes_gallery_1.png",
      "/mercedes_gallery_3.png",
      "/mercedes_gallery_2.png",
    ],
    stats: [
      { label: "Consecutive Constructors'", value: "8 (2014-2021)" },
      { label: "Race Wins", value: "120+" },
      { label: "Front-row Starts", value: "170+" },
      { label: "Hybrid Era Titles", value: "Dominant benchmark" },
    ],
    technicalSpecs: [
      { label: "Chassis", value: "Carbon-fiber honeycomb composite" },
      { label: "Power Unit", value: "1.6L V6 turbo hybrid" },
      { label: "ERS Output", value: "~120 kW from MGU-K" },
      { label: "Gearbox", value: "8-speed semi-automatic + reverse" },
      { label: "Brake System", value: "Carbon-carbon discs and pads" },
      { label: "Suspension", value: "Push-rod front / pull-rod rear architecture" },
    ],
    milestones: [
      {
        year: "1954",
        title: "Silver Arrows arrive",
        detail: "Mercedes enters F1 with legendary engineering focus and immediate pace.",
      },
      {
        year: "2010",
        title: "Modern factory team",
        detail: "The current works team era begins, setting up a decade of technical excellence.",
      },
      {
        year: "2014-2021",
        title: "Hybrid dominance",
        detail: "Mercedes defines the hybrid era with unmatched performance and operations.",
      },
    ],
  },
};
