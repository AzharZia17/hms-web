/** Colours every HMS product is available in (supplied by the client). */
export const colours = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#1A1A1A" },
  { name: "Pink", hex: "#E8C9CA" },
  { name: "Blue", hex: "#A3C0D4" },
  { name: "Sage Green", hex: "#B2BC9C" },
  { name: "Gray", hex: "#A8A8AA" },
  { name: "Beige", hex: "#DCCBB8" },
  { name: "Ivory", hex: "#F5F0E1" },
] as const;

export type Colour = (typeof colours)[number];
export type ColourName = Colour["name"];
