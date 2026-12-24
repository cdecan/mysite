const ENDPOINT = "https://colormind.io/api/";

const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];

// Blend color a toward color b. amount goes from 0 (all a) to 1 (all b).
const mix = (a, b, amount) => a.map((v, i) => Math.round(v + (b[i] - v) * amount));

// Perceived brightness and contrast ratio, as defined by the WCAG guidelines
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

// Push a color toward black or white until text in it is readable
const readable = (color, background, toward) => {
  let result = color;
  for (let step = 1; step <= 20 && contrast(result, background) < 4.5; step++) {
    result = mix(color, toward, step / 20);
  }
  return result;
};

// Turn five palette colors into the site's color variables
export function buildTheme(palette, dark) {
  const sorted = [...palette].sort((a, b) => luminance(a) - luminance(b));
  const [darkest, , middle, , lightest] = sorted;

  const bg = dark ? mix(darkest, BLACK, 0.7) : mix(lightest, WHITE, 0.6);
  const card = dark ? mix(darkest, BLACK, 0.55) : mix(lightest, WHITE, 0.85);
  const ink = dark ? WHITE : BLACK;
  const text = dark ? mix(lightest, WHITE, 0.8) : mix(darkest, BLACK, 0.7);

  // Check against whichever surface gives the lower contrast
  const surface = dark ? card : bg;

  return {
    "--bg": bg,
    "--card": card,
    "--text": text,
    "--muted": readable(mix(text, surface, 0.3), surface, ink),
    "--line": mix(card, middle, 0.35),
    "--accent": readable(middle, surface, ink),
  };
}

// Fetch a new palette and apply it. If Colormind is unavailable,
// the default colors in styles.css stay in place.
export async function applyColormindTheme(signal) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ model: "default" }),
    signal,
  });
  if (!response.ok) throw new Error(`Colormind returned HTTP ${response.status}`);

  const { result } = await response.json();
  if (!Array.isArray(result) || result.length !== 5) {
    throw new Error("Colormind returned an unexpected palette");
  }

  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  for (const [name, rgb] of Object.entries(buildTheme(result, dark))) {
    document.documentElement.style.setProperty(name, `rgb(${rgb.join(",")})`);
  }
}
