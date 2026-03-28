import { readdir } from "node:fs/promises";
import path from "node:path";

const rootToScan = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(process.cwd());

const ignoredNames = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  "__pycache__",
]);

async function scanDirectory(currentPath, depth = 0, maxDepth = 2) {
  if (depth > maxDepth) {
    return [];
  }

  const entries = await readdir(currentPath, { withFileTypes: true });
  const items = [];

  for (const entry of entries) {
    if (ignoredNames.has(entry.name)) {
      continue;
    }

    const fullPath = path.join(currentPath, entry.name);
    const item = {
      name: entry.name,
      path: fullPath,
      kind: entry.isDirectory() ? "directory" : "file",
    };

    if (entry.isDirectory()) {
      item.children = await scanDirectory(fullPath, depth + 1, maxDepth);
    }

    items.push(item);
  }

  return items;
}

try {
  const tree = await scanDirectory(rootToScan);
  console.log(
    JSON.stringify(
      {
        root: rootToScan,
        scannedAt: new Date().toISOString(),
        nodes: tree,
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error("Falha ao escanear diretorio.");
  console.error(error);
  process.exit(1);
}

