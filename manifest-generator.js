const fs = require("fs");
const path = require("path");

const folder = path.join(__dirname,"Livros", "Conteudo");
const output = path.join(folder, "manifest.json");

function humanize(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const files = fs.readdirSync(folder, { withFileTypes: true });

const manifest = files
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".pdf"))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
  .map((entry) => ({
    href: `./Livros/Conteudo/${entry.name}`,
    label: humanize(entry.name),
  }));

fs.writeFileSync(output, JSON.stringify(manifest, null, 2), "utf8");

console.log(`manifest.json gerado com ${manifest.length} PDFs em: ${output}`);