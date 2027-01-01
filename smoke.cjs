const { chromium } = require("playwright")
const assert = require("node:assert")
;(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader"],
  })
  try {
    const page = await browser.newPage({
      viewport: { width: 960, height: 600 },
      hasTouch: true,
    })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on("pageerror", (e) => errors.push(e))
    await page.addInitScript(() => {
      const drawText=CanvasRenderingContext2D.prototype.fillText
      window.panelText=[]
      CanvasRenderingContext2D.prototype.fillText=function(text,...args){
        if(this.canvas.height===96)window.panelText.push(text)
        return drawText.call(this,text,...args)
      }
      const raf = window.requestAnimationFrame.bind(window)
      let clock = performance.now()
      window.requestAnimationFrame = (fn) =>
        raf((t) => fn((clock = Math.max(t, clock + 150))))
      WebGL2RenderingContext.prototype.drawArrays = () => {}
      WebGL2RenderingContext.prototype.drawElements = () => {}
    })
    await page.goto("http://localhost:8080")
    const tap = async (...selectors) => {
      for (const selector of selectors) await page.tap(selector)
    }
    await page.evaluate(()=>localStorage.apex1=JSON.stringify({hills:false}))
    await page.reload()
    await tap(
      '[data-color="3"]',
      "#next",
      "#quick",
      "#t7", "#gridPreview", "#closeGrid",

      "#start",
      "#pause",
      "#resume",
    )
    assert.equal(await page.locator("#tools,#profile,#raceFull,#flat,#hills").count(),0)
    const gas=await page.locator("#gas").boundingBox()
    const brake=await page.locator("#brake").boundingBox()
    assert.equal(gas.height,brake.height)
    assert.equal(gas.width,brake.width)
    assert.ok(brake.x+brake.width<(await page.locator("#boost").boundingBox()).x)
    assert.equal(await page.locator("#map circle").count(),6)
    const {startingGrid}=await import("./drivers.mjs")
    const mapColors=()=>page.locator("#map circle").evaluateAll(dots=>dots.reverse().map(dot=>dot.getAttribute("fill")))
    assert.deepEqual(await mapColors(),startingGrid(6,"#00e6af").map(driver=>driver.color))
    assert.ok(await page.locator("#map circle").last().getAttribute("cx"))
    assert.equal(await page.innerText("#lap"),"1/3")
    await page.evaluate(()=>document.exitFullscreen())
    await tap("#restoreFull")
    await page.waitForFunction(()=>!!document.fullscreenElement)
    // Simulate the browser losing fullscreen while the game is backgrounded.
    await page.evaluate(async()=>{
      Object.defineProperty(document,"hidden",{configurable:true,value:true})
      document.dispatchEvent(new Event("visibilitychange"))
      await document.exitFullscreen()
      delete document.hidden
      document.dispatchEvent(new Event("visibilitychange"))
    })
    await page.waitForSelector("#resume")
    await tap("#pauseFull")
    await page.waitForFunction(()=>!!document.fullscreenElement)
    await page.evaluate(()=>document.exitFullscreen())
    await tap("#resume")
    await page.waitForFunction(()=>!!document.fullscreenElement)
    // Keep the first contact on gas while a second finger toggles each aid.
    const cdp=await page.context().newCDPSession(page)
    const touch=(type,...touchPoints)=>cdp.send("Input.dispatchTouchEvent",{type,touchPoints})
    await page.evaluate(()=>document.querySelector("#gas").addEventListener("pointerdown",e=>window.gasPointer=e.pointerId))
    const pedal={id:1,x:gas.x+gas.width/2,y:gas.y+gas.height/2}
    for(const id of ["#lineToggle","#mirrorToggle"]){
      const button=page.locator(id),rect=await button.boundingBox()
      const before=await button.getAttribute("aria-pressed")
      await touch("touchStart",pedal)
      await touch("touchStart",pedal,{id:2,x:rect.x+rect.width/2,y:rect.y+rect.height/2})
      assert.notEqual(await button.getAttribute("aria-pressed"),before)
      assert.ok(await page.locator("#gas").evaluate(el=>el.hasPointerCapture(window.gasPointer)))
      await touch("touchEnd")
      await tap(id)
      assert.equal(await button.getAttribute("aria-pressed"),before)
    }
    await page.keyboard.down("ArrowUp")
    await page.waitForFunction(()=>Number(document.querySelector("#dash").dataset.speed)>5,null,{timeout:20000})
    await page.keyboard.down("w")
    await page.keyboard.up("ArrowUp")
    const initialSpeed=Number(await page.getAttribute("#dash","data-speed"))
    await page.waitForFunction(v=>Number(document.querySelector("#dash").dataset.speed)>v,initialSpeed)
    await page.keyboard.up("w")
    const recovery=await page.locator("#recover").boundingBox()
    assert.ok(recovery.y+recovery.height<gas.y && recovery.x===gas.x)
    assert.ok(Math.abs(gas.height-600*.408)<1)
    await tap("#recover")
    await page.waitForFunction(()=>document.querySelector("#dash").dataset.speed==="0")
    assert.ok(await page.isVisible("#recover"))
    await tap("#pause")
    assert.equal(await page.innerText("#resume + #restart"), "REINICIAR CARRERA")
    await tap("#restart")
    assert.equal(await page.innerText("#lap"),"1/3")
    assert.equal(await page.innerText("#timer"),"0:00.00")
    assert.equal(await page.innerText("#tower .mine b"),"6")
    assert.equal(await page.innerText("#positions div:first-child strong"),"ALO")
    assert.equal(await page.getAttribute("#dash","data-speed"),"0")
    await page.reload()
    await page.waitForSelector('[data-color="3"].on')
    for(const [size,laps] of [[22,99],[2,1]]){
      await tap("#next","#quick","#t7")
      if(size===22)await tap("#night","#wet")
      await page.selectOption("#pilots",String(size))
      await page.selectOption("#rounds",String(laps))
      await tap("#start","#pause","#restart")
      if(size===22){
        await tap("#lineToggle")
        assert.equal(await page.isVisible("#rain"),true)
        assert.equal(await page.getAttribute("#mirrorToggle","aria-pressed"),"true")
        assert.equal(await page.getAttribute("#lineToggle","aria-pressed"),"true")
        await tap("#lineToggle","#mirrorToggle")
        assert.equal(await page.getAttribute("#mirrorToggle","aria-pressed"),"false")
      }
      assert.equal(await page.innerText("#lap"),"1/"+laps)
      assert.equal(await page.locator("#rank").count(),0)
      assert.equal(await page.locator("#map circle").count(),size)
      assert.deepEqual(await mapColors(),startingGrid(size,"#00e6af").map(driver=>driver.color))
      assert.equal(await page.locator("#positions div").count(),Math.min(6,size))
      assert.equal(await page.locator("#tower .mine b").innerText(),String(size))
      await page.reload()
    }
    await tap("#next","#season","#start","#pause")
    assert.equal(await page.innerText("#lap"),"1/3")
    assert.equal(await page.locator("#map circle").count(),6)
    await page.reload()
    await tap("#next","#quick","#prev","#t44")
    assert.equal(await page.textContent("aside h1"),"La Vall d’Uixó")
    await tap("#start")
    await page.waitForSelector("#tower .mine",{timeout:20000})
    const signs=await page.evaluate(()=>window.panelText)
    assert.ok(signs.includes("100"))
    for(const [_,label] of require("./vall.json").bridges)assert.ok(signs.includes(label),label)
    await page.reload()
    await tap("#next","#trial")
    assert.ok((await page.locator("aside").boundingBox()).width>800)
    await tap("#t7")
    assert.equal(await page.locator("#gridPreview,#rounds,#pilots").count(),0)
    await tap("#start")
    await page.waitForSelector("section.trial #tower",{timeout:20000})
    await tap("#lineToggle","#mirrorToggle")
    assert.equal(await page.locator("#map circle").count(),1)
    assert.equal(await page.innerText("#lap"),"1/1")
    await page.reload()
    await page.setViewportSize({width:600,height:960})
    await page.waitForSelector("#rotate")
    assert.deepEqual(errors, [])
    console.log("OK")
  } finally {
    await browser.close()
  }
})()
