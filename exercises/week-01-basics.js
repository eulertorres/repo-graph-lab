const files = [
  { name: "index.html", language: "html" },
  { name: "app.js", language: "javascript" },
  { name: "styles.css", language: "css" },
  { name: "schema.sql", language: "sql" },
];

function countFiles(fileList) {
  return fileList.length;
}

function listLanguages(fileList) {
  const languages = [];

  for (const file of fileList) {
    if (!languages.includes(file.language)) {
      languages.push(file.language);
    }
  }

  return languages;
}

function buildSummary(fileList) {
  const total = countFiles(fileList);
  const languages = listLanguages(fileList).join(", ");
  return `O projeto tem ${total} arquivos e usa: ${languages}.`;
}

console.log(buildSummary(files));

