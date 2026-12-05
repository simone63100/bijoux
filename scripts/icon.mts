// Renders the app icon once at 1024 px (icon.html, Fraunces b with the striped shadow), then every size from it:
// app/icon.png (rounded, transparent corners), app/apple-icon.png 180, public/icon-192/512 (full bleed), favicon.ico.
// Usage: npx tsx scripts/icon.mts [dx] [dy]   (viewBox units; the optical centring of 5 Dec is 4.2 2.4)
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
mkdirSync(".shots", { recursive: true });
const [dx = "4.2", dy = "2.4"] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 2 });
await p.goto(`${pathToFileURL(resolve("scripts/icon.html")).href}?dx=${dx}&dy=${dy}`, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(500);
await p.addStyleTag({ content: "#i{border-radius:0!important}" });
await p.locator("#i").screenshot({ path: ".shots/icon-1024.png" });
await b.close();
execFileSync("python", ["-I", "-c", `
from PIL import Image, ImageDraw
src = Image.open(".shots/icon-1024.png").convert("RGB")
for path, n in [("app/apple-icon.png", 180), ("public/icon-192.png", 192), ("public/icon-512.png", 512)]:
    src.resize((n, n), Image.LANCZOS).save(path, optimize=True)
big = src.convert("RGBA"); m = Image.new("L", big.size, 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, 1023, 1023), radius=224, fill=255); big.putalpha(m)
big.resize((512, 512), Image.LANCZOS).save("app/icon.png", optimize=True)
big.resize((48, 48), Image.LANCZOS).save("app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
`], { stdio: "inherit" });
console.log("icone rigenerate con dx", dx, "dy", dy);
