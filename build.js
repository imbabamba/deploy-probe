import { mkdir, readFile, writeFile } from "node:fs/promises";
import { marked } from "marked";

const { version } = JSON.parse(await readFile("package.json", "utf8"));
const page = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>deploy-probe</title>
<h1>deploy-probe ${version}</h1>
${marked.parse("Built " + new Date().toISOString())}
</html>
`;

await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", page);
console.log(`built dist/index.html for version ${version}`);
