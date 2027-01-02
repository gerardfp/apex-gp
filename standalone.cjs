const fs = require("node:fs")
const read = (file) => fs.readFileSync(file, "utf8")
const style = read("style.css").replace(
  /(title|body).woff2/g,
  (file) =>
    "data:font/woff2;base64," + fs.readFileSync(file).toString("base64"),
)
const html = read("index.html")
  .replace(
    '<link rel=stylesheet href="style.css?v=53">',
    () => "<style>" + style + "</style>",
  )
  .replace(
    '<script src="app.js?v=53"></script>',
    () =>
      "<script>" +
      read("app.js").replaceAll("</script", "<\\/script") +
      "</script>",
  )
fs.writeFileSync("ApexGP.html", html + "<!--" + read("barlow-LICENSE")+read("tracks-LICENSE") + "-->")
