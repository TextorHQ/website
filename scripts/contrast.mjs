// Checks every colour pair the site uses for text or for edges a reader needs to see.
// Run: node scripts/contrast.mjs. Exits 1 if any pair is below its WCAG 2.2 minimum.
const lum = (hex) => {
  const c = hex.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// [what, foreground, background, minimum]
const light = { paper: "#F5F4F2", paper2: "#ECEAE7", card: "#FFFFFF", panel: "#161414", ink: "#0B0A0A", ink2: "#45413F", strong: "#6B6764" };
const dark = { paper: "#0B0A0A", paper2: "#161414", card: "#232120", panel: "#312E2C", ink: "#F5F4F2", ink2: "#A8A3A0", strong: "#8A8582" };
const panelInk = "#F5F4F2", panelInk2 = "#A8A3A0";

const pairs = [];
for (const [mode, t] of [["light", light], ["dark", dark]]) {
  for (const ground of ["paper", "paper2", "card"]) {
    pairs.push([`${mode} text on ${ground}`, t.ink, t[ground], 7]);
    pairs.push([`${mode} secondary text on ${ground}`, t.ink2, t[ground], 4.5]);
    pairs.push([`${mode} strong line on ${ground}`, t.strong, t[ground], 3]);
  }
  pairs.push([`${mode} panel text`, panelInk, t.panel, 7]);
  pairs.push([`${mode} panel secondary text`, panelInk2, t.panel, 4.5]);
  pairs.push([`${mode} panel status border`, panelInk2, t.panel, 3]);
  pairs.push([`${mode} button text`, mode === "light" ? light.paper : dark.paper, t.ink, 7]);
  pairs.push([`${mode} button hover text`, mode === "light" ? light.paper : dark.paper, t.ink2, 4.5]);
  pairs.push([`${mode} panel button text`, "#0B0A0A", panelInk, 7]);
  pairs.push([`${mode} focus ring on paper`, t.ink, t.paper, 3]);
}

let fail = 0;
for (const [what, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)} : 1  (needs ${min})  ${what}  ${fg} on ${bg}`);
}
console.log(fail ? `\n${fail} pair(s) fail` : `\nAll ${pairs.length} pairs pass`);
process.exit(fail ? 1 : 0);
