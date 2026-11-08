import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const assets=Object.fromEntries(['index.html','style.css','app.js'].map(name=>['/'+name,readFileSync('dist/'+name,'utf8')]));
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+readFileSync('worker.js','utf8'));
