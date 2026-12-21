// Jalankan: node tests.js
const fs=require('fs');const m={};eval(fs.readFileSync('js/graph.js','utf8')+fs.readFileSync('js/algo.js','utf8').replace(/if\(typeof module[^\n]*/,'')+';Object.assign(m,{verify,skenario})');
const r=[...m.verify(),...m.skenario().map(s=>['Skenario '+s.n+' '+s.got+' '+s.gkm,s.ok])];r.forEach(([n,ok])=>console.log(ok?'LULUS':'GAGAL',n));process.exit(r.every(x=>x[1])?0:1)
