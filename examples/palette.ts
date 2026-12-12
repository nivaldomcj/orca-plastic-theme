type RGB = readonly [number, number, number];

interface Swatch {
  name: string;
  rgb: RGB;
}

// Six accents from Will Stone's Plastic palette.
const palette: Swatch[] = [
  { name: "Sunglo", rgb: [224, 108, 117] },
  { name: "Harvest Gold", rgb: [229, 192, 123] },
  { name: "Olivine", rgb: [152, 195, 121] },
  { name: "Fountain Blue", rgb: [86, 182, 194] },
  { name: "Cornflower Blue", rgb: [97, 175, 239] },
  { name: "Lavender", rgb: [181, 126, 220] },
];

function nearestColor([r, g, b]: RGB): Swatch {
  const distance = ({ rgb: [x, y, z] }: Swatch) =>
    Math.hypot(r - x, g - y, b - z);

  return palette.reduce((best, color) =>
    distance(color) < distance(best) ? color : best
  );
}

const match = nearestColor([105, 168, 245]);
console.log(`Closest color: ${match.name}`);
