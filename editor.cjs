// Bundle local authoring tools separately. No editor code is loaded by the game.
const fs=require("node:fs"),path=require("node:path")
const read=name=>fs.readFileSync(name,"utf8")
const id={baku:21,jeddah:15,montreal:17}[process.argv[2]||"montreal"]
if(!id)throw Error("Elige montreal, baku o jeddah")
const bundle=require("esbuild").buildSync({
  stdin:{contents:read("game.js")+"\n"+read("editor.js"),resolveDir:process.cwd()},
  define:{EDIT_TRACK:String(id)},bundle:true,write:false,minify:true
}).outputFiles[0].text
const output=path.join(require("node:os").tmpdir(),"ApexGP-"+({15:"Jeddah",17:"Montreal",21:"Baku"})[id]+".html")
fs.writeFileSync(output,read("index.html")
  .replace(/<link rel=stylesheet[^>]+>/,()=>"<style>"+read("style.css")+"</style>")
  .replace(/<script src="app.js[^>]+><\/script>/,()=>"<script>"+bundle.replaceAll("</script","<\\/script")+"</script>"))
console.log(output)
