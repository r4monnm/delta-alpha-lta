// Stops a publish when a list has a typo or a page points at a photo that is not there.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const problems = [];
const onDisk = new Set(readdirSync("public", { recursive: true }).map((f) => "/" + f.split("\\").join("/")));

for (const folder of ["data", "content"]) {
  for (const name of readdirSync(folder, { recursive: true })) {
    if (!/\.(json|md)$/.test(name)) continue;
    const file = join(folder, name);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, "utf8");
    if (name.endsWith(".json")) {
      try {
        JSON.parse(text);
      } catch (error) {
        problems.push(`${file} has a typo: ${error.message}`);
        continue;
      }
    }
    // Old web addresses on the left side of redirects.json are not files.
    if (name === "redirects.json") continue;
    for (const [path] of text.matchAll(/\/(?:images|brand|video)\/[^"')\s]+\.[A-Za-z0-9]+/g)) {
      // Compared with exact capital letters, because the live server is strict about them.
      if (!onDisk.has(decodeURI(path))) problems.push(`${file} uses a photo that is not in public: ${path}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Lists and photos are fine.");
