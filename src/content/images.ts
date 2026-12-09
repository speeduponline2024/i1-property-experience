// Curated Unsplash photography. Each entry is tagged REPLACE_WITH_I1_PHOTO so it can be swapped
// for i1's own photos. These are not i1 homes and are labelled as placeholders on the page.
const u = (id: string, w = 2400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80&fm=webp`;

export type Photo = { id: string; src: string; srcSm: string; alt: string; tag: "REPLACE_WITH_I1_PHOTO" };
const photo = (id: string, alt: string): Photo => ({ id, src: u(id), srcSm: u(id, 1200), alt, tag: "REPLACE_WITH_I1_PHOTO" });

export const photos = {
  duskFacade: photo("photo-1494526585095-c41746248156", "Placeholder: modern home entrance lit at dusk"),
  duskModern: photo("photo-1600585154340-be6161a56a0c", "Placeholder: contemporary house glowing at dusk"),
  goldenStreet: photo("photo-1449844908441-8829872d2607", "Placeholder: brick house in golden evening light"),
  livingWarm: photo("photo-1600210492486-724fe5c67fb0", "Placeholder: living room with natural materials"),
  livingTimber: photo("photo-1600607687939-ce8a6c25118c", "Placeholder: open-plan interior with timber wall"),
  apartments: photo("photo-1460317442991-0ec209397118", "Placeholder: apartment building facade"),
};
// Still needed from i1: Newcastle and Leeds city views at golden hour.
