// Bundle local authoring tools separately. No editor code is loaded by the game.
const fs=require("node:fs"),path=require("node:path")
const read=name=>fs.readFileSync(name,"utf8")
const id={vall:44,zandvoort:20,hungaroring:19,yas:27,vegas:25,madrid:5,austin:23,melbourne:12,shanghai:13,bahrain:14,interlagos:11,spielberg:18,mexico:24,singapore:22,suzuka:9,silverstone:10,baku:21,jeddah:15,montreal:17}[process.argv[2]||"montreal"]
if(!id)throw Error("Elige vall, zandvoort, hungaroring, yas, vegas, madrid, austin, melbourne, shanghai, bahrain, interlagos, spielberg, mexico, singapore, suzuka, silverstone, montreal, baku o jeddah")
const bundle=require("esbuild").buildSync({
  stdin:{contents:read("game.js")+"\n"+read("editor.js"),resolveDir:process.cwd()},
  define:{EDIT_TRACK:String(id)},bundle:true,write:false,minify:true
}).outputFiles[0].text
const output=path.join(require("node:os").tmpdir(),"ApexGP-"+({44:"Vall",20:"Zandvoort",19:"Hungaroring",27:"Yas",25:"Vegas",5:"Madrid",23:"Austin",12:"Melbourne",13:"Shanghai",14:"Bahrain",11:"Interlagos",18:"Spielberg",24:"Mexico",22:"Singapore",9:"Suzuka",10:"Silverstone",15:"Jeddah",17:"Montreal",21:"Baku"})[id]+".html")
fs.writeFileSync(output,read("index.html")
  .replace(/<link rel=stylesheet[^>]+>/,()=>"<style>"+read("style.css")+"</style>")
  .replace(/<script src="app.js[^>]+><\/script>/,()=>"<script>"+bundle.replaceAll("</script","<\\/script")+"</script>"))
console.log(output)
