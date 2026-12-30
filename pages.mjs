import { readFileSync, writeFileSync } from "node:fs";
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
  writeFileSync("dist/" + guide.slug + ".html", page);
}
