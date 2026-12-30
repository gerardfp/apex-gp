const { chromium } = require("playwright")
;(async () => {
  let b = await chromium.launch({
      args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
    }),
    p = await b.newPage({ viewport: { width: 1024, height: 768 } })
  p.on("pageerror", console.log)
  await p.goto("http://localhost:8080/ApexGP.html")
  await p.waitForTimeout(500)
  await p.screenshot({ path: "/tmp/g.png" })
  if (process.argv[2]) {
    for (let id of ["next", "quick", "t4", "start"])
      {await p.click("#" + id, { timeout: 12000 }); if(id==="quick")await p.screenshot({path:"/tmp/list.png"})}
    await p.keyboard.down("ArrowUp")
    await p.waitForTimeout(5500)
    await p.screenshot({ path: "/tmp/r.png" })
  }
  await b.close()
})()
