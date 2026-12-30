const http = require("node:http")
const fs = require("node:fs")
function game(req,res) {
    if (!["/", "/ApexGP.html"].includes(req.url)) {
      res.writeHead(404)
      res.end()
      return
    }
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
    })
    fs.createReadStream(__dirname + "/ApexGP.html").pipe(res)
}
const folder = require("node:os").homedir()+"/.local/share/apex-gp/"
if (!process.argv.includes("--https-only")) http.createServer(game).listen(8080)
if(fs.existsSync(folder+"server.key")){
  require("node:https").createServer({
    key:fs.readFileSync(folder+"server.key"),
    cert:fs.readFileSync(folder+"server.pem")
  },game).listen(18443)
}
