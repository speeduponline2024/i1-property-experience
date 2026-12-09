export const brand = {
  name: "i1 Real Estate Ltd",
  companyNumber: "16340449",
  phone: "0191 226 1313",
  emails: ["sales@i1g.co.uk", "lettings@i1g.co.uk", "info@i1g.co.uk", "repairs@i1g.co.uk"],
  address: "7 Riverside Studios, Amethyst Road, Newcastle Business Park, Newcastle upon Tyne, NE4 7YL",
  hours: ["Mon to Fri 9:30am to 5:30pm", "Sat 11am to 3pm (sales and lettings)", "Sun closed"],
  proof: ["Since 2008", "500+ properties managed", "Property Ombudsman member", "Evening and Saturday viewings"],
  sisters: ["i1 Developments", "i1 Investments"],
};

export const palette = [
  { name: "Ink", hex: "#0A0F1A", role: "Main dark background", text: "#F3EEE4", pair: "Ivory on Ink 16.6:1" },
  { name: "Navy", hex: "#111A2C", role: "Raised dark surfaces", text: "#F3EEE4", pair: "Ivory on Navy 15.0:1" },
  { name: "Pearl", hex: "#F6F3EC", role: "Light sections", text: "#0A0F1A", pair: "Ink on Pearl 17.3:1" },
  { name: "Ivory", hex: "#F3EEE4", role: "Text on dark", text: "#0A0F1A", pair: "" },
  { name: "Muted", hex: "#B4B0A6", role: "Secondary text on dark", text: "#0A0F1A", pair: "Muted on Ink 8.9:1" },
  { name: "Slate", hex: "#4A5160", role: "Secondary text on light", text: "#F6F3EC", pair: "Slate on Pearl 7.2:1" },
  { name: "Champagne", hex: "#CDAE72", role: "Hairlines, numerals, hover. Dark only", text: "#0A0F1A", pair: "Champagne on Ink 9.0:1" },
  { name: "Deep gold", hex: "#8A6B2F", role: "Gold on light, 18px and up", text: "#F6F3EC", pair: "Deep gold on Pearl 4.5:1" },
  { name: "i1 Blue", hex: "#00417E", role: "Primary buttons only. Sampled from the logo", text: "#F3EEE4", pair: "Ivory on i1 Blue 8.8:1" },
];

export const typeScale = [
  { name: "Hero", spec: "Cormorant Garamond 300, clamp(56px, 9vw, 144px), line height 0.95", cls: "text-hero font-light", sample: "Homes with room to breathe" },
  { name: "Section title", spec: "Cormorant Garamond 300, clamp(40px, 5vw, 80px)", cls: "text-section font-light", sample: "Newcastle to Leeds" },
  { name: "Subhead", spec: "Cormorant Garamond 400, 32px", cls: "font-display text-[32px] leading-tight", sample: "Lettings and management" },
  { name: "Body", spec: "Manrope 400, 17px, line height 1.65, 62 characters max", cls: "measure text-[17px]", sample: "We have sold, let and looked after homes across the North East since 2008, with evening and Saturday viewings." },
  { name: "Caption", spec: "Manrope 500, 12px, tracking 0.12em", cls: "caption font-medium", sample: "Meanwood, Leeds LS6" },
  { name: "Figures", spec: "Manrope 500, tabular numbers", cls: "num text-[40px] font-medium", sample: "£144,500" },
];

export const quote = { text: "They made the procedure easy and stress-free.", who: "Daniel Deshaveni", role: "Tenant" };

export const sampleProperty = {
  name: "Northgate House",
  area: "Meanwood, Leeds LS6",
  priceFrom: 144_500,
  status: "[Status]",
  beds: "[Bedrooms]",
};

export const motion = [
  ["Easing", "cubic-bezier(0.22, 1, 0.36, 1), everywhere"],
  ["Controls", "250ms"],
  ["Scene changes", "900 to 1200ms"],
  ["Headlines", "Line-by-line masked slide-up"],
  ["Images", "Clip-path wipe with a slow scale from 1.12 to 1"],
  ["Parallax", "8 to 12% on large images"],
  ["Primary buttons", "Magnetic hover"],
  ["Numbers", "Count up once"],
  ["Reduced motion", "Everything shows in its final state"],
];
