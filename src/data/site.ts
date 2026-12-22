export const BRAND = "AERON";
export const EMAIL = "hello@example.com"; // change this

// Picks up every image in src/assets, sorted by file name
const files = import.meta.glob("../assets/*.{png,webp,avif,jpg,jpeg,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const images = Object.keys(files)
  .filter((k) => !k.endsWith("react.svg"))
  .sort()
  .map((k) => files[k]);

export const PRODUCTS = [
  { name: "AERON 01", line: "Light, shaped like sculpture.", img: images[0] },
  { name: "AERON 02", line: "A quiet object. A strong presence.", img: images[1] ?? images[0] },
];

export const CRAFT = [
  ["Lighting", "Pendants, table, floor and wall."],
  ["Objects", "Vases, planters and centrepieces."],
  ["Bespoke interiors", "Made for homes and hospitality."],
  ["Product development", "From idea to production, for brands."],
];

export const PROCESS = [
  ["Research", "Needs and materials."],
  ["Design", "Form, 3D and drawings."],
  ["Fabricate", "3D printing and handwork."],
  ["Prototype", "Test and refine."],
  ["Make", "Small batches, custom runs."],
  ["Deliver", "Finished and documented."],
];