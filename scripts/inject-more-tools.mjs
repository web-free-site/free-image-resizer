#!/usr/bin/env node
// Injects the web-free.site "More free tools" block and the Cloudflare Web Analytics beacon
// before </body> of every built HTML page in out/ (outside the app root, so hydration does not remove it).
// Hooked into npm run build / postbuild so a later Next.js rebuild cannot drop the home-page snippets.
import fs from "node:fs";
import path from "node:path";

const BLOCK = `
<aside id="wf-more-tools" class="wf-more-tools" aria-labelledby="wf-mt-title">
  <style>
    .wf-more-tools{box-sizing:border-box;width:100%;margin:2.5rem 0 0;padding:1.5rem 1rem 5rem;border-top:1px solid rgba(0,0,0,.12);background:rgba(248,249,251,.97);color:#1a1a1a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.5}
    .wf-more-tools *{box-sizing:border-box}
    .wf-more-tools h2{margin:0 0 .35rem;font-size:1.15rem;font-weight:700}
    .wf-more-tools .wf-mt-lead{margin:0 0 1rem;color:#333}
    .wf-more-tools .wf-mt-lead a{color:#0b57d0}
    .wf-more-tools .wf-mt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem 1.25rem}
    .wf-more-tools h3{margin:0 0 .4rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:#444}
    .wf-more-tools ul{margin:0;padding:0;list-style:none}
    .wf-more-tools li{margin:0 0 .25rem}
    .wf-more-tools a{color:#0b57d0;text-decoration:underline}
    .wf-more-tools a:hover{text-decoration:none}
    @media (prefers-color-scheme:dark){
      .wf-more-tools{background:rgba(22,24,28,.96);color:#f2f2f2;border-top-color:rgba(255,255,255,.14)}
      .wf-more-tools .wf-mt-lead,.wf-more-tools h3{color:#c8c8c8}
      .wf-more-tools a{color:#8ab4f8}
    }
  </style>
  <h2 id="wf-mt-title">More free tools</h2>
  <p class="wf-mt-lead">These utilities run in your browser. Browse the full list on <a href="https://web-free.site/?ref=image-resizer">web-free.site</a>.</p>
  <div class="wf-mt-grid">
    <div class="wf-mt-cat wf-mt-guides"><h3>Guides on this site</h3><ul><li><a href="/en/how-to-resize-an-image-for-instagram/">How to resize an image for Instagram</a></li><li><a href="/en/how-to-resize-a-photo-for-an-id-document/">How to resize a photo for an ID document</a></li><li><a href="/en/how-to-resize-an-image-to-1080x1080-for-instagram/">How to resize an image to 1080×1080 for Instagram</a></li><li><a href="/en/how-to-resize-a-photo-to-2x2-inches-600x600-pixels/">How to resize a photo to 2×2 inches (600×600 px)</a></li></ul></div>
    <div class="wf-mt-cat"><h3>Documents &amp; writing</h3><ul><li><a href="https://free-word-counter.web-free.site/?ref=image-resizer">Free Word Counter</a></li><li><a href="https://free-pdf-converter.web-free.site/?ref=image-resizer">Free PDF Converter</a></li><li><a href="https://free-cv-maker.web-free.site/?ref=image-resizer">Free CV Maker</a></li><li><a href="https://free-invoice-generator.web-free.site/?ref=image-resizer">Free Invoice Generator</a></li><li><a href="https://free-typing-test.web-free.site/?ref=image-resizer">Free Typing Test</a></li><li><a href="https://free-signature-generator.web-free.site/?ref=image-resizer">Free Signature Generator</a></li><li><a href="https://free-email-signature-generator.web-free.site/?ref=image-resizer">Free Email Signature Generator</a></li></ul></div><div class="wf-mt-cat"><h3>Images &amp; codes</h3><ul><li><a href="https://free-qr-code-creator.web-free.site/?ref=image-resizer">Free QR Code Creator</a></li><li><strong>Free Image Resizer</strong></li><li><a href="https://free-image-to-text.web-free.site/?ref=image-resizer">Free Image to Text</a></li><li><a href="https://free-background-remover.web-free.site/?ref=image-resizer">Free Background Remover</a></li><li><a href="https://free-image-compressor.web-free.site/?ref=image-resizer">Free Image Compressor</a></li><li><a href="https://free-heic-to-jpg.web-free.site/?ref=image-resizer">Free HEIC to JPG Converter</a></li><li><a href="https://free-image-upscaler.web-free.site/?ref=image-resizer">Free Image Upscaler</a></li><li><a href="https://free-passport-photo-maker.web-free.site/?ref=image-resizer">Free Passport Photo Maker</a></li><li><a href="https://free-png-to-svg.web-free.site/?ref=image-resizer">Free PNG to SVG Converter</a></li><li><a href="https://free-meme-generator.web-free.site/?ref=image-resizer">Free Meme Generator</a></li><li><a href="https://free-color-picker.web-free.site/?ref=image-resizer">Free Color Picker</a></li><li><a href="https://free-gif-maker.web-free.site/?ref=image-resizer">Free GIF Maker</a></li><li><a href="https://free-photo-editor.web-free.site/?ref=image-resizer">Free Photo Editor</a></li><li><a href="https://free-logo-maker.web-free.site/?ref=image-resizer">Free Logo Maker</a></li></ul></div><div class="wf-mt-cat"><h3>Calculators &amp; currency</h3><ul><li><a href="https://free-online-calculator.web-free.site/en/?ref=image-resizer">Free Online Calculator</a></li><li><a href="https://free-currency-converter.web-free.site/?ref=image-resizer">Free Currency Converter</a></li><li><a href="https://free-unit-converter.web-free.site/?ref=image-resizer">Free Unit Converter</a></li><li><a href="https://free-loan-calculator.web-free.site/?ref=image-resizer">Free Loan Calculator</a></li><li><a href="https://free-age-calculator.web-free.site/?ref=image-resizer">Free Age Calculator</a></li><li><a href="https://free-percentage-calculator.web-free.site/?ref=image-resizer">Free Percentage Calculator</a></li><li><a href="https://free-bmi-calculator.web-free.site/?ref=image-resizer">Free BMI Calculator</a></li></ul></div><div class="wf-mt-cat"><h3>Text &amp; SEO</h3><ul><li><a href="https://free-ai-humanizer.web-free.site/?ref=image-resizer">Free AI Humanizer</a></li><li><a href="https://free-seo-generator.web-free.site/?ref=image-resizer">Free SEO Generator</a></li><li><a href="https://free-backlink-generator.web-free.site/?ref=image-resizer">Free Backlink Generator</a></li><li><a href="https://free-json-formatter.web-free.site/?ref=image-resizer">Free JSON Formatter</a></li><li><a href="https://free-text-to-speech.web-free.site/?ref=image-resizer">Free Text to Speech</a></li><li><a href="https://free-speech-to-text.web-free.site/?ref=image-resizer">Free Speech to Text</a></li><li><a href="https://free-diff-checker.web-free.site/?ref=image-resizer">Free Diff Checker</a></li><li><a href="https://free-citation-generator.web-free.site/?ref=image-resizer">Free Citation Generator</a></li></ul></div><div class="wf-mt-cat"><h3>Audio &amp; video</h3><ul><li><a href="https://free-video-to-mp3.web-free.site/?ref=image-resizer">Free Video to MP3 Converter</a></li><li><a href="https://free-mp3-cutter.web-free.site/?ref=image-resizer">Free MP3 Cutter</a></li><li><a href="https://free-screen-recorder.web-free.site/?ref=image-resizer">Free Screen Recorder</a></li><li><a href="https://free-video-compressor.web-free.site/?ref=image-resizer">Free Video Compressor</a></li><li><a href="https://free-video-to-gif.web-free.site/?ref=image-resizer">Free Video to GIF Converter</a></li><li><a href="https://free-audio-converter.web-free.site/?ref=image-resizer">Free Audio Converter</a></li><li><a href="https://free-video-converter.web-free.site/?ref=image-resizer">Free Video Converter</a></li></ul></div><div class="wf-mt-cat"><h3>Files</h3><ul><li><a href="https://free-zip-tool.web-free.site/?ref=image-resizer">Free ZIP Tool</a></li></ul></div><div class="wf-mt-cat"><h3>Test data</h3><ul><li><a href="https://free-fake-address-generator.web-free.site/?ref=image-resizer">Free Fake Address Generator</a></li><li><a href="https://free-fake-name-generator.web-free.site/?ref=image-resizer">Free Fake Name Generator</a></li></ul></div><div class="wf-mt-cat"><h3>Security &amp; passwords</h3><ul><li><a href="https://free-password-generator.web-free.site/?ref=image-resizer">Free Password Generator</a></li></ul></div><div class="wf-mt-cat"><h3>Time</h3><ul><li><a href="https://free-time-zone-converter.web-free.site/?ref=image-resizer">Free Time Zone Converter</a></li></ul></div><div class="wf-mt-cat"><h3>Drawing</h3><ul><li><a href="https://free-whiteboard.web-free.site/?ref=image-resizer">Free Whiteboard</a></li></ul></div><div class="wf-mt-cat"><h3>Random &amp; pickers</h3><ul><li><a href="https://free-spin-wheel.web-free.site/?ref=image-resizer">Free Spin Wheel</a></li></ul></div>
  </div>
</aside>
`;

const MARKER = 'id="wf-more-tools"';
const BEACON = "static.cloudflareinsights.com/beacon.min.js";
const SNIPPET_BEACON = "<!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{\"token\": \"3e2f5f96ab32442ebb6e6f650615b58a\"}'></script><!-- End Cloudflare Web Analytics -->";

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".git" || name === ".next" || name === "ads") continue;
      walk(p, acc);
    } else if (name.endsWith(".html") && st.size >= 80) acc.push(p);
  }
  return acc;
}

function inject(text) {
  const idx = text.toLowerCase().lastIndexOf("</body>");
  if (idx === -1) return { text, changed: false };
  const parts = [];
  if (!text.includes(MARKER)) parts.push(BLOCK);
  if (!text.includes(BEACON)) parts.push(SNIPPET_BEACON);
  if (!parts.length) return { text, changed: false };
  return { text: text.slice(0, idx) + parts.join("\n") + "\n" + text.slice(idx), changed: true };
}

const root = path.resolve(process.argv[2] || "out");
let n = 0;
for (const file of walk(root)) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  if (rel.startsWith("ads/") || rel.includes("/ads/")) continue;
  const { text, changed } = inject(fs.readFileSync(file, "utf8"));
  if (changed) {
    fs.writeFileSync(file, text);
    n += 1;
  }
}
console.log("inject-more-tools: updated", n, "HTML files in", root);
