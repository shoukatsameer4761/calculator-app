export type CategoryKey = 'Length' | 'Weight' | 'Temperature' | 'Volume' | 'Speed' | 'Area';
export type ConversionUnit = { name: string; short: string };

export const categories: Record<CategoryKey, ConversionUnit[]> = {
  Length: [
    { name: 'Meter', short: 'm' }, { name: 'Kilometer', short: 'km' }, { name: 'Centimeter', short: 'cm' },
    { name: 'Millimeter', short: 'mm' }, { name: 'Mile', short: 'mi' }, { name: 'Yard', short: 'yd' }, { name: 'Foot', short: 'ft' }, { name: 'Inch', short: 'in' },
  ],
  Weight: [
    { name: 'Kilogram', short: 'kg' }, { name: 'Gram', short: 'g' }, { name: 'Milligram', short: 'mg' },
    { name: 'Pound', short: 'lb' }, { name: 'Ounce', short: 'oz' }, { name: 'Metric ton', short: 't' },
  ],
  Temperature: [{ name: 'Celsius', short: '°C' }, { name: 'Fahrenheit', short: '°F' }, { name: 'Kelvin', short: 'K' }],
  Volume: [
    { name: 'Liter', short: 'L' }, { name: 'Milliliter', short: 'mL' }, { name: 'Cubic meter', short: 'm³' },
    { name: 'US gallon', short: 'gal' }, { name: 'US cup', short: 'cup' }, { name: 'Fluid ounce', short: 'fl oz' },
  ],
  Speed: [
    { name: 'Meters / second', short: 'm/s' }, { name: 'Kilometers / hour', short: 'km/h' },
    { name: 'Miles / hour', short: 'mph' }, { name: 'Knot', short: 'kn' },
  ],
  Area: [
    { name: 'Square meter', short: 'm²' }, { name: 'Square kilometer', short: 'km²' }, { name: 'Square foot', short: 'ft²' },
    { name: 'Acre', short: 'ac' }, { name: 'Hectare', short: 'ha' }, { name: 'Square mile', short: 'mi²' },
  ],
};

const factors: Partial<Record<CategoryKey, Record<string, number>>> = {
  Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 },
  Weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237, oz: 0.028349523125, t: 1000 },
  Volume: { L: 1, mL: 0.001, 'm³': 1000, gal: 3.785411784, cup: 0.2365882365, 'fl oz': 0.0295735295625 },
  Speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, kn: 0.5144444444 },
  Area: { 'm²': 1, 'km²': 1_000_000, 'ft²': 0.09290304, ac: 4046.8564224, ha: 10000, 'mi²': 2_589_988.110336 },
};

function toCelsius(value: number, unit: string): number {
  if (unit === '°F') return (value - 32) * (5 / 9);
  if (unit === 'K') return value - 273.15;
  return value;
}

function fromCelsius(value: number, unit: string): number {
  if (unit === '°F') return value * (9 / 5) + 32;
  if (unit === 'K') return value + 273.15;
  return value;
}

export function convert(value: number, category: CategoryKey, from: string, to: string): number {
  if (category === 'Temperature') return fromCelsius(toCelsius(value, from), to);
  const categoryFactors = factors[category];
  if (!categoryFactors || categoryFactors[from] === undefined || categoryFactors[to] === undefined) return value;
  return (value * categoryFactors[from]) / categoryFactors[to];
}
