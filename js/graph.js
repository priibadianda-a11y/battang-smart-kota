// kode,nama,kecamatan,lat,lon,x,y (koordinat & posisi diagram dari PPTX)
const N=`A,Pantai Sigandu,Batang,-6.881254,109.753093,458,237
B,Safari Beach,Kandeman,-6.883398,109.756724,531,326
C,Masjid Agung,Batang,-6.907663,109.729358,255,319
D,Alun-Alun Batang,Batang,-6.907856,109.730194,393,395
E,Pantai Cemoro Sewu,Kandeman,-6.889482,109.786369,688,389
F,Hutan Kota Rajawali,Batang,-6.906679,109.720402,145,502
G,Sendang Sari,Batang,-6.905813,109.725249,274,470
H,Kalisalak Park,Batang,-6.919528,109.719865,393,483
I,Pantai Depok,Kandeman,-6.885329,109.764054,531,496
J,Pantai Ujungnegoro,Kandeman,-6.892146,109.799111,715,489
K,Pantai Celong,Banyuputih,-6.912420,109.926294,853,445
L,THR Kramat,Batang,-6.924320,109.733510,531,578
M,Agrowisata Pagilaran,Blado,-7.110807,109.854587,421,628
N,Kayla Hills,Blado,-7.093881,109.855565,568,659`.split('\n').map(r=>{let[id,n,kec,lat,lon,x,y]=r.split(',');return{id,n,kec,lat:+lat,lon:+lon,x:+x,y:+y}});
// u v km ; ">" = satu arah u→v ; "*" = ruas pintas
const EDGES='AB.6 AC5.1> BD5.2 BE4.3> CD.1 CF1.3> CG.6* DG.8* DH2.2 ID5.8> EI3.3> EJ1.9 KE20.4> FG.7 GH2.1 HI8> HL2.1 HM33.7* IJ5.1 IL7.1 JK18.5 JL10.5* LM32.1 MN2.5'.split(' ').map(s=>({u:s[0],v:s[1],w:parseFloat(s.slice(2)),one:s.endsWith('>'),cut:s.endsWith('*')}));
const node=id=>N.find(n=>n.id===id), key=e=>e.u+e.v;
