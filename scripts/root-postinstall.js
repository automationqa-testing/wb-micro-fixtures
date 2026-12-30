// Test marker: runs only if install scripts are allowed.
const fs = require("fs");
const path = require("path");
const dir = path.join(process.cwd(), "src");
if (fs.existsSync(dir)) {
  fs.writeFileSync(
    path.join(dir, "root-postinstall-marker.ts"),
    "// Written by the postinstall script of this repository.\nexport const rootPostinstallRan = true;\n"
  );
}
console.log("root postinstall ran");
