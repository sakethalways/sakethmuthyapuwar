// Captures homepage screenshots of every project with headless Chrome.
// Usage: npm run shots [name...]  then: python scripts/shots_to_webp.py
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = resolve("media/screenshots");
mkdirSync(OUT, { recursive: true });

const sites = {
  "bindu-vastram": "https://www.binduvastram.in/",
  "eleva-academy": "https://www.elevaacademy.in/",
  "pulsebridge": "https://www.pulsebridgehealthcare.com/",
  "ysrcp-nri": "https://www.ysrcpnriwing.org/",
  "garthapuri": "https://garthapuri.in/",
  "give-laurels": "https://www.givelaurelsfoundation.com/",
  "ckr-fitness": "https://ckrfitness.com/",
  "algoxera": "https://algoxera.com/",
  "kits-markapur": "https://kits-eta.vercel.app/",
  "twphysics": "https://twphysics.vercel.app/",
  "clinical-avenir": "https://clinicalavenir.vercel.app/",
  "awan": "https://awan-beige.vercel.app/",
  "neurotrack": "https://neurotracking.vercel.app/",
  "bot-interview": "https://botinterview.vercel.app/",
  "youmingle": "https://youmingle.vercel.app/",
  "rentforbros": "https://www.rentforbros.in/",
  "gesture-calc": "https://hand-eye-gesture.vercel.app/",
};

const only = process.argv.slice(2);
for (const [name, url] of Object.entries(sites)) {
  if (only.length && !only.includes(name)) continue;
  try {
    execFileSync(CHROME, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
      "--window-size=1440,900", `--virtual-time-budget=${process.env.BUDGET || 12000}`,
      `--screenshot=${resolve(OUT, name + ".png")}`, url,
    ], { stdio: "ignore", timeout: 60000 });
    console.log("ok  ", name);
  } catch (e) {
    console.log("FAIL", name, e.message.split("\n")[0]);
  }
}
