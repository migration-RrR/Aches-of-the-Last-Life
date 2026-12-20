// Сборка одного файла: node tools/build.js  ->  dist/index.html
const fs=require('fs'),path=require('path'),W=path.join(__dirname,'..','www');
let h=fs.readFileSync(path.join(W,'index.html'),'utf8');
h=h.replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g,(m,f)=>'<style>'+fs.readFileSync(path.join(W,f),'utf8')+'</style>');
h=h.replace(/<script src="(js\/[^"]+)"><\/script>/g,(m,f)=>'<script>'+fs.readFileSync(path.join(W,f),'utf8').replace(/<\/script>/gi,'<\\/script>')+'</script>');
fs.mkdirSync(path.join(__dirname,'..','dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','dist','index.html'),h);console.log('dist/index.html',h.length,'bytes');
