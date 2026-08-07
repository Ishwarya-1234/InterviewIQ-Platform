const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "src", "components", "layout");
const filePath = path.join(base, "Navbar.tsx");

const content = fs.readFileSync(filePath, "utf-8");
const lines = content.split("\n");
console.log(`Total lines: ${lines.length}`);
console.log("Last 10 lines:");
for (let i = Math.max(0, lines.length - 10); i < lines.length; i++) {
  console.log(`${i + 1}: ${JSON.stringify(lines[i])}`);
}
