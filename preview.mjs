import { cpSync, rmSync } from "node:fs";
// Refresh only the generated files used by the public GitHub preview.
rmSync("build", { recursive: true, force: true });
cpSync("dist/build", "build", { recursive: true });
cpSync("dist/index.html", "index.html");
import { guides } from "./src/guides.ts";
for (const { slug } of guides) cpSync("dist/" + slug + ".html", slug + ".html");
for (const { slug } of guides)
  cpSync("dist/" + slug, slug, { recursive: true });
