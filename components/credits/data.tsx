
export type Credit = { name: string; text: string; unit: string; color: string; icon: string[] };

export const CREDITS: Credit[] = [
  { name: "Energy", text: "Renewable generation and efficiency gains, measured to the megawatt-hour.", unit: "MWh", color: "#f5c542", icon: ["M13 2 4 14h7l-1 8 9-12h-7z"] },
  { name: "Waste", text: "Every tonne kept out of landfill, sorted, tracked and reported.", unit: "tonnes diverted", color: "#69d36a", icon: ["M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L7.2 9.5", "M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2.1", "m14 16-3 3 3 3", "M8.3 13.6 7.2 9.5l-4.1 1.1", "m9.3 5.8 1.1-1.9A1.8 1.8 0 0 1 12 3a1.8 1.8 0 0 1 1.5.9l4 6.8", "m13.4 9.6 4.1 1.1 1.1-4.1"] },
  { name: "Carbon", text: "Emissions avoided and removed, quantified as carbon dioxide equivalent.", unit: "tCO₂e", color: "#5ee0d0", icon: ["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z", "M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"] },
  { name: "Water", text: "Water saved, treated and reused, metered to the kilolitre.", unit: "kL", color: "#4ca6ff", icon: ["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"] },
];

export const CREDITS_HREF = "/services/sustainability-solutions/environmental-carbon-credits";

export function CreditIcon({ paths }: { paths: string[] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
