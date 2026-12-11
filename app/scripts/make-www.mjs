// Builds app/www from the single web source in docs/ and wires in the native ads bridge.
// Ad settings come from environment variables (GitHub Actions "variables"):
//   ADS_TEST (default "true"), AD_BANNER, AD_INTERSTITIAL, AD_REWARDED
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, "..");
const www = join(app, "www");

const test = (process.env.ADS_TEST ?? "true") !== "false";
// Google's public sample ad units (always serve test ads)
const SAMPLE = {
  banner: "ca-app-pub-3940256099942544/6300978111",
  interstitial: "ca-app-pub-3940256099942544/1033173712",
  rewarded: "ca-app-pub-3940256099942544/5224354917",
};
const cfg = {
  testAds: test,
  banner: process.env.AD_BANNER || SAMPLE.banner,
  interstitial: process.env.AD_INTERSTITIAL || SAMPLE.interstitial,
  rewarded: process.env.AD_REWARDED || SAMPLE.rewarded,
};
if (!test) {
  for (const k of ["AD_BANNER", "AD_INTERSTITIAL", "AD_REWARDED"]) {
    if (!process.env[k]) throw new Error(`ADS_TEST=false needs ${k} (your real AdMob ad unit id)`);
  }
}

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });

let html = readFileSync(join(app, "..", "docs", "index.html"), "utf8");
const tag = '<script src="ads-config.js"></script>\n<script src="ads-native.js"></script>\n<script>';
if (html.split("<script>").length !== 2) throw new Error("expected exactly one inline <script> in docs/index.html");
html = html.replace("<script>", tag);
writeFileSync(join(www, "index.html"), html);
writeFileSync(join(www, "ads-config.js"), "window.MINIBEST_ADS=" + JSON.stringify(cfg) + ";\n");
copyFileSync(join(app, "ads-native.js"), join(www, "ads-native.js"));
console.log(`www ready (testAds=${cfg.testAds})`);
