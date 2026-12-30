import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { guides } from "./src/guides.ts";
const template = readFileSync("dist/index.html", "utf8");
for (const guide of guides) {
  const page = template
    .replace(
      /<title>.*?<\/title>/,
      "<title>" + guide.name + " | GKB Capital</title>",
    )
    .replace(
      /name="description"\s+content="[^"]*"/,
      'name="description" content="' +
        guide.intro.replaceAll("&", "&amp;").replaceAll('"', "&quot;") +
        '"',
    );
  mkdirSync("dist/" + guide.slug, { recursive: true });
  writeFileSync(
    "dist/" + guide.slug + "/index.html",
    page.replaceAll('"./build/', '"../build/'),
  );
  writeFileSync("dist/" + guide.slug + ".html", page);
}
