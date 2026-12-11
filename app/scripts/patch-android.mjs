// Applies MiniBest settings to the generated Android project (run after `cap add android`).
//   ADMOB_APP_ID  your AdMob *app* id (default: Google's sample app id)
//   VERSION_CODE, VERSION_NAME
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "android", "app");
const appId = process.env.ADMOB_APP_ID || "ca-app-pub-3940256099942544~3347511713";
const code = process.env.VERSION_CODE || "1";
const name = process.env.VERSION_NAME || "1.0";

function edit(file, must, fn) {
  const p = join(root, file);
  const before = readFileSync(p, "utf8");
  if (!must.test(before)) throw new Error(`${file}: expected ${must} - the Capacitor template changed?`);
  writeFileSync(p, fn(before));
}

edit("src/main/AndroidManifest.xml", /<\/application>[\s\S]*|<activity/, (x) => {
  x = x.replace("</application>", `    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id"/>\n    </application>`);
  return x.replace("<activity", '<activity android:screenOrientation="portrait"');
});
edit("src/main/res/values/strings.xml", /<\/resources>/, (x) =>
  x.replace("</resources>", `    <string name="admob_app_id">${appId}</string>\n</resources>`));
edit("build.gradle", /versionCode\s+\d+[\s\S]*versionName\s+"[^"]*"/, (x) => {
  x = x.replace(/versionCode\s+\d+/, `versionCode ${code}`);
  return x.replace(/versionName\s+"[^"]*"/, `versionName "${name}"`);
});
console.log(`android patched (admob app id ${appId}, versionCode ${code})`);
