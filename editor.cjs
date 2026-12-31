// Bundle local authoring tools separately. No editor code is loaded by the game.
const fs=require("node:fs"),path=require("node:path")
const read=name=>fs.readFileSync(name,"utf8")
const bundle=require("esbuild").buildSync({
  stdin:{contents:read("game.js")+"\n"+read("editor.js"),resolveDir:process.cwd()},
  bundle:true,write:false,minify:true
}).outputFiles[0].text
const output=path.join(require("node:os").tmpdir(),"ApexGP-Montreal.html")
fs.writeFileSync(output,read("index.html")
  .replace(/<link rel=stylesheet[^>]+>/,()=>"<style>"+read("style.css")+"</style>")
  .replace(/<script src="app.js[^>]+><\/script>/,()=>"<script>"+bundle.replaceAll("</script","<\\/script")+"</script>"))
console.log(output)
