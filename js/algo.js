function adj(off=new Set){const g={};N.forEach(n=>g[n.id]=[]);EDGES.forEach(e=>{if(off.has(key(e)))return;const w=Math.round(e.w*10);g[e.u].push([e.v,w]);if(!e.one)g[e.v].push([e.u,w])});return g}
const trail=(p,t)=>{const r=[t];while(p[r[0]])r.unshift(p[r[0]]);return r};
function dijkstra(s,t,off){const g=adj(off),d={},p={},seen=new Set,steps=[];N.forEach(n=>d[n.id]=Infinity);d[s]=0;
 for(;;){let u=null;for(const k in d)if(!seen.has(k)&&d[k]<Infinity&&(!u||d[k]<d[u]))u=k;if(!u)break;seen.add(u);const log=[];
  if(u!==t)for(const[v,w]of g[u])if(!seen.has(v)&&d[u]+w<d[v]){d[v]=d[u]+w;p[v]=u;log.push(v+'='+d[v]/10)}
  steps.push({u,d:{...d},p:{...p},seen:[...seen],log});if(u===t)break}
 return{path:d[t]<Infinity?trail(p,t):null,km:d[t]/10,steps}}
function longest(s,t,off){const g=adj(off);let best=null,max=-1;const seen=new Set([s]),path=[s];
 (function dfs(u,c){if(u===t){if(c>max){max=c;best=[...path]}return}for(const[v,w]of g[u])if(!seen.has(v)){seen.add(v);path.push(v);dfs(v,c+w);path.pop();seen.delete(v)}})(s,0);
 return{path:best,km:best?max/10:Infinity}}
function bellman(s){const g=adj(),d={};N.forEach(n=>d[n.id]=Infinity);d[s]=0;for(let i=1;i<N.length;i++)for(const u in g)for(const[v,w]of g[u])d[v]=Math.min(d[v],d[u]+w);return d}
function enumerate(s,t){const g=adj(),q=[[[s],0]];let max=-1;while(q.length){const[p,c]=q.pop(),u=p[p.length-1];if(u===t){max=Math.max(max,c);continue}for(const[v,w]of g[u])if(!p.includes(v))q.push([[...p,v],c+w])}return max/10}
function verify(){const one=EDGES.filter(e=>e.one).length;let bf=true,en=true,dir=true,sum=true;const g=adj();
 for(const a of N){const b=bellman(a.id);for(const z of N)if(a!==z){const s=dijkstra(a.id,z.id),l=longest(a.id,z.id);if(s.km!==b[z.id]/10)bf=false;if(l.km!==enumerate(a.id,z.id))en=false;
  for(const r of[s,l]){let c=0;r.path.slice(1).forEach((v,i)=>{const h=g[r.path[i]].find(x=>x[0]===v);if(h)c+=h[1];else dir=false});if(c/10!==r.km)sum=false}}}
 return[['14 simpul',N.length===14],['24 sisi',EDGES.length===24],['17 ruas dua arah',EDGES.length-one===17],['7 segmen satu arah',one===7],['4 ruas pintas',EDGES.filter(e=>e.cut).length===4],['Bobot nonnegatif',EDGES.every(e=>e.w>=0)],['Sisi menghubungkan simpul valid',EDGES.every(e=>node(e.u)&&node(e.v))],['Rute mengikuti arah (182 pasangan)',dir],['Total = jumlah bobot',sum],['Dijkstra = Bellman-Ford (182 pasangan)',bf],['DFS = enumerasi jalur sederhana (182 pasangan)',en]]}
// [nama,asal,tujuan,sisi ditutup,jalur referensi,km]
const SKENARIO=[['1','F','K','','FGCDBEJK',31.3],['2','F','K','BD','FGHLJK',33.9],['3','K','F','','KJIDCF',30.8],['4','A','I','','ABEI',8.2],['5','A','I','BE','ACDHI',15.4],['6','I','N','','ILMN',41.7],['7','I','N','LM','IDHMN',44.2]];
const skenario=()=>SKENARIO.map(([n,s,t,c,ref,km])=>{const r=dijkstra(s,t,new Set([c]));return{n,s,t,c,ref,km,got:r.path.join(''),gkm:r.km,ok:r.path.join('')===ref&&r.km===km}});
if(typeof module!=='undefined')module.exports={dijkstra,longest,verify,skenario};
