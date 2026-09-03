const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'scripts');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk(srcDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  const contentTypes = ['AboutContent', 'HomeContent', 'ContactContent', 'WorkContent', 'NavigationContent', 'FooterContent'];

  contentTypes.forEach(type => {
    // Replace imports
    const importRegex = new RegExp(`import\\s+{[^}]*\\b${type}\\b[^}]*}\\s+from\\s+["'](\\.?\\.?\\/)+src\\/data\\/types["']`, 'g');
    if (importRegex.test(content) || content.includes(`from "../src/data/types"`) || content.includes(`from "@/data/types"`)) {
      // Replace usage of type with typeData
      content = content.replace(new RegExp(`\\b${type}\\b(?!Data)`, 'g'), `${type}Data`);
      changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
