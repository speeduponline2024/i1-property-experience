// All site content lives here so it can later move to a CMS such as WordPress.
import streetEvening from "@/assets/street-evening.webp.asset.json";
import northgateExterior from "@/assets/northgate-exterior.webp.asset.json";
import northgateInterior from "@/assets/northgate-interior.webp.asset.json";
import sampleHouse from "@/assets/sample-house.webp.asset.json";
import sampleDetached from "@/assets/sample-detached.webp.asset.json";
import quayside from "@/assets/quayside.webp.asset.json";

export type Lens = "first" | "investor" | "abroad";

export const company = {
  name: "i1 Real Estate",
  phone: "0191 226 1313",
  phoneHref: "tel:+441912261313",
  whatsapp: "[WhatsApp number]", // not published on i1g.co.uk yet
  whatsappHref: "", // set to https://wa.me/<number> once supplied
  currentSite: "https://i1g.co.uk/realestate/",
  emails: {
    sales: "sales@i1g.co.uk",
    lettings: "lettings@i1g.co.uk",
    info: "info@i1g.co.uk",
    repairs: "repairs@i1g.co.uk",
  },
  hours: [
    ["Monday to Friday", "9:30am to 5:30pm"],
    ["Saturday", "11am to 3pm (sales and lettings)"],
    ["Sunday", "Closed"],
  ],
  address: "7 Riverside Studios, Amethyst Road, Newcastle Business Park, Newcastle upon Tyne, NE4 7YL",
  legal: "i1 Real Estate Ltd, company number 16340449",
  proof: ["Since 2008", "500+ properties managed", "Property Ombudsman member", "Evening and Saturday viewings"],
  startingRate: 4.5,
};

export const lenses: Record<Lens, { label: string; cta: string; panel: string; sentence: string }> = {
  first: {
    label: "First home",
    cta: "Check my costs",
    panel: "Buying my first home",
    sentence: "See the full cost up front, in plain steps, with mortgage help from a real person.",
  },
  investor: {
    label: "Investing",
    cta: "Get the investment pack",
    panel: "Investing in property",
    sentence: "Price, rent, estimated yield and buying costs, with in-house tenant management.",
  },
  abroad: {
    label: "Buying from abroad",
    cta: "Book a video viewing",
    panel: "Buying from abroad",
    sentence: "Video viewings, WhatsApp in your time zone, a rupee view and a clear document checklist.",
  },
};
export const defaultCta = "Book a viewing";

export const images = {
  heroStreet: { src: streetEvening.url, alt: "Placeholder image: brick terrace street at dusk" },
  quayside: { src: quayside.url, alt: "Placeholder image: river quayside at golden hour" },
};

export type Project = {
  slug: string;
  name: string;
  area: string;
  district: string;
  priceFrom: number;
  beds: string;
  status: "Ready now" | "Under construction" | "Off-plan" | "Sold" | "[Status]";
  type: string;
  size: string;
  tenure: string;
  monthlyRent: number | null;
  sample: boolean;
  photo: { src: string; alt: string };
  photo2: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "northgate-house",
    name: "Northgate House",
    area: "Meanwood, Leeds",
    district: "LS6",
    priceFrom: 144_500,
    beds: "[Bedrooms]",
    status: "[Status]",
    type: "Apartments",
    size: "[Size]",
    tenure: "[Tenure]",
    monthlyRent: null,
    sample: false,
    photo: { src: northgateExterior.url, alt: "Placeholder image: brick apartment building at sunset" },
    photo2: { src: northgateInterior.url, alt: "Placeholder image: bright living room" },
  },
  {
    slug: "sample-two-bed-flat",
    name: "Sample: 2-bed flat",
    area: "[Area]",
    district: "[District]",
    priceFrom: 250_000,
    beds: "2",
    status: "[Status]",
    type: "Flat",
    size: "[Size]",
    tenure: "[Tenure]",
    monthlyRent: null,
    sample: true,
    photo: { src: northgateInterior.url, alt: "Placeholder image: flat interior" },
    photo2: { src: northgateExterior.url, alt: "Placeholder image: apartment exterior" },
  },
  {
    slug: "sample-three-bed-house",
    name: "Sample: 3-bed house",
    area: "[Area]",
    district: "[District]",
    priceFrom: 350_000,
    beds: "3",
    status: "[Status]",
    type: "House",
    size: "[Size]",
    tenure: "[Tenure]",
    monthlyRent: null,
    sample: true,
    photo: { src: sampleHouse.url, alt: "Placeholder image: semi-detached house" },
    photo2: { src: streetEvening.url, alt: "Placeholder image: street at dusk" },
  },
  {
    slug: "sample-four-bed-detached",
    name: "Sample: 4-bed detached",
    area: "[Area]",
    district: "[District]",
    priceFrom: 450_000,
    beds: "4",
    status: "[Status]",
    type: "Detached house",
    size: "[Size]",
    tenure: "[Tenure]",
    monthlyRent: null,
    sample: true,
    photo: { src: sampleDetached.url, alt: "Placeholder image: detached house at dusk" },
    photo2: { src: sampleHouse.url, alt: "Placeholder image: family house" },
  },
];

export const services = [
  { name: "Sales", line: "Local agents who price honestly and see every sale through.", photo: sampleHouse.url },
  { name: "Lettings and management", line: "Tenants found and looked after, with our own in-house maintenance team.", photo: northgateInterior.url },
  { name: "Investments", note: "i1 Investments", line: "Homes chosen for the numbers, with buying costs shown up front.", photo: northgateExterior.url },
  { name: "Developments", note: "i1 Developments", line: "New homes from plan to keys, sold and let by one team.", photo: sampleDetached.url },
  { name: "Mortgage, conveyancing and moving help", line: "Introductions to mortgage advisers and solicitors, and help on moving day.", photo: streetEvening.url },
];

export const quotes = [
  { text: "i1 Real Estate manages multiple properties of mine and has been doing so for several years.", who: "Mr Samuel", role: "Landlord" },
  { text: "They made the procedure easy and stress-free.", who: "Daniel Deshaveni", role: "Tenant" },
  { text: "We strongly recommend them and have been using them for numerous years.", who: "Ismail", role: "CEO, Al Murad" },
];

export const footerLinks = [
  "Report a maintenance issue", "Fees schedule", "CMP certificate", "Property Ombudsman certificate",
  "Data protection certificate", "Terms", "Privacy", "Complaints", "Client Money Protection", "Modern slavery", "i1g Group",
];
export const memberships = ["[The Property Ombudsman logo]", "[Client Money Protection logo]", "[ICO logo]"];

export const enquiryNeeds = ["Viewing", "Brochure", "Valuation", "Investment pack"] as const;
export const budgets = ["Under £150k", "£150k to £250k", "£250k to £350k", "£350k+"] as const;
export const timings = ["Now", "Within 3 months", "3 to 6 months", "Just looking"] as const;
