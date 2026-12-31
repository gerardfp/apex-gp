// Bundle local authoring tools separately. No editor code is loaded by the game.
const fs=require("node:fs"),path=require("node:path")
const read=name=>fs.readFileSync(name,"utf8")
const baku=process.argv.includes("baku")
const bundle=require("esbuild").buildSync({
  stdin:{contents:read("game.js")+"\n"+read("editor.js"),resolveDir:process.cwd()},
  define:{EDIT_BAKU:String(baku)},bundle:true,write:false,minify:true
}).outputFiles[0].text
const output=path.join(require("node:os").tmpdir(),baku?"ApexGP-Baku.html":"ApexGP-Montreal.html")
fs.writeFileSync(output,read("index.html")
  .replace(/<link rel=stylesheet[^>]+>/,()=>"<style>"+read("style.css")+"</style>")
  .replace(/<script src="app.js[^>]+><\/script>/,()=>"<script>"+bundle.replaceAll("</script","<\\/script")+"</script>"))
console.log(output)
