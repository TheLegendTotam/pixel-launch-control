{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U=(m,d,h,mi)=>Date.UTC(2026,m-1,d,h,mi);

const SITES={
 vsfb:{n:'Vandenberg SFB',c:'California, USA',lat:34.7,lon:-120.6},
 cape:{n:'Cape Canaveral / KSC',c:'Florida, USA',lat:28.5,lon:-80.6},
 wal:{n:'Wallops Flight Facility',c:'Virginia, USA',lat:37.9,lon:-75.5},
 kou:{n:'Guiana Space Centre',c:'Kourou, French Guiana',lat:5.2,lon:-52.8},
 and:{n:'Andøya Spaceport',c:'Norway',lat:69.3,lon:16},
 hai:{n:'Haiyang Oriental Spaceport',c:'Shandong, China',lat:36.7,lon:121.2},
 jiu:{n:'Jiuquan',c:'Gansu / Inner Mongolia, China',lat:40.96,lon:100.3},
 wen:{n:'Wenchang',c:'Hainan, China',lat:19.6,lon:110.95},
 shar:{n:'Satish Dhawan Space Centre',c:'Sriharikota, India',lat:13.7,lon:80.2},
 mah:{n:'Rocket Lab LC-1',c:'Mahia, New Zealand',lat:-39.26,lon:177.86},
 etl:{n:'Etlaq Spaceport',c:'Duqm, Oman',lat:19.6,lon:57.7}
};
const W1='#ececec',BK='#1d1d22';
const R={
 f9:{n:'Falcon 9',hm:70,cw:9,st:[[76,W1],[8,BK],[18,W1]],fa:{h:24,w:13,c:'#f5f5f5'},legs:1,fins:1,fact:'Two stages; the first stage lands itself and flies again.'},
 fh:{n:'Falcon Heavy',hm:70,cw:9,st:[[76,W1],[8,BK],[18,W1]],fa:{h:24,w:13,c:'#f5f5f5'},bo:{w:9,h:76,nh:8,c:W1,nc:W1,band:BK},legs:1,fins:1,fact:'Three Falcon 9 cores strapped together, 27 engines at liftoff.'},
 kin:{n:'Kinetica-1',hm:31,cw:9,st:[[20,'#e8e8e8'],[4,'#2a5bd7'],[14,'#e8e8e8'],[2,'#2a5bd7']],fa:{h:12,w:9,c:'#f2f2f2'},fact:'Solid-fuel rocket from CAS Space, a Chinese Academy of Sciences spin-off.'},
 kz11:{n:'Kuaizhou 11',hm:25,cw:9,st:[[18,'#ededed'],[4,'#d23b3b'],[10,'#ededed']],fa:{h:10,w:13,c:'#ededed'},fact:'Solid-fuel launcher from ExPace, built for quick turnaround.'},
 lm12:{n:'Long March 12',hm:62,cw:13,st:[[60,'#ededed'],[2,'#d23b3b'],[6,'#5a606d'],[22,'#ededed']],fa:{h:18,w:13,c:'#f4f4f4'},fact:'Liquid-fuel Long March flying from the Hainan commercial launch site.'},
 a62:{n:'Ariane 62',hm:63,cw:13,st:[[64,'#efefef'],[6,'#3b3f48'],[16,'#efefef']],fa:{h:24,w:13,c:'#f6f6f6'},bo:{w:7,h:24,nh:5,c:'#d9d9d9',nc:'#2c2c30'},fact:'Europe’s big launcher in its two-booster setup.'},
 vegc:{n:'Vega-C',hm:35,cw:9,st:[[22,'#eaeaea'],[4,'#26262b'],[14,'#eaeaea'],[4,'#26262b'],[6,'#eaeaea']],fa:{h:10,w:9,c:'#f4f4f4'},fact:'Europe’s small launcher: three solid stages plus a liquid upper stage.'},
 el:{n:'Electron',hm:18,cw:7,st:[[16,'#33333c'],[2,'#e2e2e2'],[4,'#33333c']],fa:{h:8,w:7,c:'#33333c'},fact:'Carbon-composite rocket with 3D-printed, battery-pumped engines.'},
 spec:{n:'Spectrum',hm:28,cw:9,st:[[24,'#efefef'],[4,'#17171a'],[8,'#efefef']],fa:{h:10,w:9,c:'#2a2a31'},fact:'Two-stage rocket from Germany’s Isar Aerospace.'},
 vik:{n:'Vikram-I',hm:20,cw:7,st:[[16,'#f0f0f0'],[2,'#ff7a1a'],[8,'#f0f0f0']],fa:{h:6,w:7,c:'#f0f0f0'},fact:'Skyroot Aerospace’s first orbital rocket, mostly solid-fuel.'},
 sslv:{n:'SSLV',hm:34,cw:9,st:[[26,'#efefef'],[4,'#6f82a3'],[14,'#efefef']],fa:{h:14,w:9,c:'#f4f4f4'},fact:'ISRO’s small launcher: three solid stages plus a liquid trim module.'},
 zep:{n:'Zéphyr',hm:19,cw:7,st:[[16,'#2c3d6e'],[2,'#ffffff'],[6,'#2c3d6e']],fa:{h:6,w:7,c:'#ffffff'},fact:'Small French launcher from Latitude, on its first flight.'}
};
const L=[
 {id:'ussf-380',m:'USSF-380',r:'f9',p:'SpaceX',s:'vsfb',t:U(11,30,4,22),st:'GO'},
 {id:'kinetica-dec1',m:'Unknown payload',r:'kin',p:'CAS Space',s:'hai',t:U(12,1,1,45),st:'GO'},
 {id:'kz11-dec2',m:'Unknown payload',r:'kz11',p:'ExPace',s:'jiu',t:U(12,2,11,55),st:'GO'},
 {id:'nrol-132',m:'NROL-132',r:'f9',p:'SpaceX',s:'vsfb',t:U(12,2,20,30),st:'TBC'},
 {id:'chorus',m:'CHORUS',r:'f9',p:'SpaceX',s:'cape',t:U(12,4,12,55),st:'GO'},
 {id:'satnet-lm12',m:'SatNet LEO Group',r:'lm12',p:'CASC',s:'wen',t:U(12,10,7,0),st:'TBC'},
 {id:'metop-sg-b1',m:'Metop-SG B1',r:'a62',p:'Arianespace',s:'kou',t:U(12,18,0,36),st:'GO'},
 {id:'iride-1',m:'IRIDE 1',r:'vegc',p:'Avio',s:'kou',net:'Dec 2026',st:'TBD'},
 {id:'globalstar',m:'Globalstar 2-R Mission 2',r:'f9',p:'SpaceX',s:'cape',net:'Dec 2026',st:'TBD'},
 {id:'amazon-leo',m:'Amazon Leo (LF-04)',r:'f9',p:'SpaceX',s:'cape',net:'Dec 2026',st:'TBD'},
 {id:'blacksky-7',m:'BlackSky Gen-3 7',r:'el',p:'Rocket Lab',s:'mah',net:'Dec 2026',st:'TBD'},
 {id:'leidos-5',m:'Leidos-5 (HASTE)',r:'el',p:'Rocket Lab',s:'wal',net:'Dec 2026',st:'TBD'},
 {id:'spectrum-3',m:'Spectrum Flight 3',r:'spec',p:'Isar Aerospace',s:'and',net:'Dec 2026',st:'TBD'},
 {id:'vikram-1',m:'NILA III & SCOPE',r:'vik',p:'Skyroot Aerospace',s:'shar',net:'Dec 2026',st:'TBD'},
 {id:'sslv-aayul',m:'AayulSAT-1A & others',r:'sslv',p:'ISRO',s:'shar',net:'Dec 2026',st:'TBD'},
 {id:'zephyr-1',m:'Maiden flight',r:'zep',p:'Latitude',s:'etl',net:'Dec 2026',st:'TBD'},
 {id:'ussf-75',m:'USSF-75',r:'fh',p:'SpaceX',s:'cape',net:'2026',st:'TBD'}
];
const byId=Object.fromEntries(L.map(l=>[l.id,l]));

/* ---------- pixel helpers ---------- */
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const sh=(h,a)=>{let c=rgb(h);const t=a>0?255:0,k=Math.abs(a);return '#'+c.map(v=>Math.round(v+(t-v)*k).toString(16).padStart(2,'0')).join('')};
const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function grad(ctx,x0,y0,w,h,cols){const im=ctx.createImageData(w,h),d=im.data,C=cols.map(rgb);
 for(let y=0;y<h;y++){const v=y/Math.max(1,h-1)*(C.length-1),b=Math.min(C.length-2,Math.floor(v)),f=v-b;
  for(let x=0;x<w;x++){const c=f>(BAY[y&3][x&3]+.5)/16?C[b+1]:C[b],i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}}
 ctx.putImageData(im,x0,y0)}
function pcirc(ctx,cx,cy,r,cl,cm,cd){r=Math.max(1,Math.round(r));for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(r*r-dy*dy)),q=dy/r;ctx.fillStyle=q<-.4?cl:q>.4?cd:cm;ctx.fillRect(Math.round(cx-w),Math.round(cy+dy),w*2+1,1)}}
const hash=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const vn=(x,y,s)=>{x/=s;y/=s;const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};

/* ---------- 16-bit sprites ---------- */
const shadeAt=(i,w)=>{if(w<3)return 0;const t=(i+.5)/w,k=Math.cos((t-.3)*Math.PI*.95);return Math.round((-.5+.72*k)*6)/6};
function build(s){
 const cw=s.cw,fw=s.fa.w,bw=s.bo?s.bo.w:0,coreW=Math.max(cw,fw),W=coreW+2*bw+12;
 const H=6+s.st.reduce((a,b)=>a+b[0],0)+s.fa.h+2,cx=(W-1)/2;
 const g=Array.from({length:H},()=>Array(W).fill(null));
 const span=(y,w,c,ox,flat)=>{if(y<0||y>=H)return;const l=ox-(w-1)/2;for(let i=0;i<w;i++){const a=flat?0:shadeAt(i,w);g[y][l+i]=a?sh(c,a):c}};
 let y=H-2;
 const eng=(ox,w)=>{const bell='#7b7b8c',rim='#3d3d48';span(y,w-2,rim,ox);span(y-1,w-2,bell,ox);span(y-2,w-4,bell,ox);span(y-3,w-4,bell,ox);span(y-4,w,'#2e2e36',ox);span(y-5,w,'#3a3a44',ox)};
 eng(cx,cw);y-=6;
 let row=0;
 for(const[h,c]of s.st)for(let i=0;i<h;i++,row++){span(y,cw,(c!=BK&&row%14==13)?sh(c,-.1):c,cx);y--}
 const T=Math.round(fw*1.15);
 for(let i=0;i<s.fa.h;i++){const ft=s.fa.h-1-i,v=ft>=T?fw:fw*Math.sqrt((ft+1)/T),w=Math.max(1,2*Math.round((v-1)/2)+1);span(y--,w,s.fa.c,cx)}
 const engs=[[0,cw-2]];
 if(s.bo){const b=s.bo;for(const sg of[-1,1]){const ox=cx+sg*((cw-1)/2+1+(bw-1)/2);engs.push([ox-cx,bw-2]);
  let yy=H-2;span(yy,bw-2,'#3d3d48',ox);span(yy-1,bw-2,'#7b7b8c',ox);span(yy-2,bw-4>0?bw-4:1,'#7b7b8c',ox);span(yy-3,bw,'#2e2e36',ox);yy-=4;
  for(let i=0;i<b.h;i++)span(yy-i,bw,(b.band&&i>=b.h-8)?b.band:b.c,ox);yy-=b.h;
  for(let j=0;j<b.nh;j++){const v=bw*Math.sqrt((b.nh-j)/b.nh),w=Math.max(1,2*Math.round((v-1)/2)+1);span(yy-j,w,b.nc,ox)}}}
 const x0=cx-(cw-1)/2,x1=cx+(cw-1)/2;
 if(s.legs){for(let i=8;i<26;i++){g[H-i][x0]='#16161a';g[H-i][x1]='#16161a'}for(const[x,yy]of[[x0-1,H-2],[x0-2,H-2],[x1+1,H-2],[x1+2,H-2],[x0-1,H-3],[x1+1,H-3]])g[yy][x]='#16161a'}
 if(s.fins){const top=H-2-6-s.st[0][0]-s.st[1][0]+1;for(let r=0;r<4;r++)for(const x of[x0-1,x0-2,x1+1,x1+2])g[top+r][x]=r%2?'#4a4a55':'#8a8a99'}
 const out=g.map(r=>r.slice());
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!g[j][i]&&((g[j-1]||[])[i]||(g[j+1]||[])[i]||g[j][i-1]||g[j][i+1]))out[j][i]='#0a0a0f';
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 out.forEach((r,j)=>r.forEach((col,i)=>{if(col){c.fillStyle=col;c.fillRect(i,j,1,1)}}));
 return{W,H,cx,img:cv,eng:engs,bodyL:x0};
}
const SPR={};for(const k in R)SPR[k]=build(R[k]);

const FR=['#ffffff','#fff6c2','#ffe066','#ffb02e','#ff7a1a','#e84a1c','#b02a17','#6e1a12'];
function flame(ctx,x,y,w,len){
 for(let i=0;i<len;i++){const f=i/len,jit=(Math.random()*2-1),ww=Math.max(1,Math.round((w+2)*(1-f*.55)+jit)),iw=Math.max(1,Math.round(ww*.5*(1-f)));
  ctx.fillStyle=FR[Math.min(7,2+Math.floor(f*6))];ctx.fillRect(Math.round(x-(ww-1)/2),y+i,ww,1);
  ctx.fillStyle=FR[Math.min(7,Math.floor(f*5))];ctx.fillRect(Math.round(x-(iw-1)/2),y+i,iw,1)}
}

/* ---------- scenes ---------- */
const STARS=Array.from({length:110},(_,i)=>[Math.floor(hash(i,7)*400),Math.floor(hash(i,11)*150),hash(i,3)]);
function padBg(sp,W,H,gy,rx){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 grad(c,0,0,W,gy+1,['#04050c','#080b1a','#0e1328','#151b36','#1e2442','#2a2d4c','#3d3a55','#5a4a5c']);
 for(const[x,y,b]of STARS){c.fillStyle=b>.8?'#ffffff':b>.4?'#c9cfe6':'#7c84a6';c.fillRect(x,y,1,1);if(b>.93){c.fillStyle='#8f97ba';c.fillRect(x-1,y,1,1);c.fillRect(x+1,y,1,1);c.fillRect(x,y-1,1,1);c.fillRect(x,y+1,1,1)}}
 pcirc(c,64,44,14,'#fffaf0','#f1e8cc','#d6cba7');c.fillStyle='rgba(20,24,50,.35)';for(let dy=-14;dy<=14;dy++){const w=Math.round(Math.sqrt(196-dy*dy));c.fillRect(64+Math.round(w*.35),44+dy,Math.max(0,w-Math.round(w*.35))+1,1)}
 for(const[x,y,r]of[[58,40,3],[69,49,2],[62,51,2],[70,38,1]])pcirc(c,x,y,r,'#cfc4a0','#d9cfae','#e6ddc0');
 const ridge=(base,amp,col,rim,ph)=>{for(let x=0;x<W;x++){const h=Math.round(base+amp*(Math.sin(x/41+ph)*.55+Math.sin(x/17+ph*2)*.3+Math.sin(x/6.3)*.15));c.fillStyle=col;c.fillRect(x,gy-h,1,h);c.fillStyle=rim;c.fillRect(x,gy-h,1,1)}};
 ridge(38,16,'#1b2236','#2c3654',0);ridge(18,8,'#11161f','#232c3e',2);
 grad(c,0,gy+1,W,H-gy-1,['#2f361f','#20251a','#14170f']);
 for(let i=0;i<90;i++){c.fillStyle=i%3?'#3e4728':'#4b5630';c.fillRect(Math.floor(hash(i,91)*W),gy+2+Math.floor(hash(i,17)*(H-gy-3)),2,1)}
 const pw=sp.W+60,px=rx-pw/2;c.fillStyle='#9a9ca3';c.fillRect(px,gy+1,pw,1);c.fillStyle='#6a6c73';c.fillRect(px,gy+2,pw,6);c.fillStyle='#45474e';c.fillRect(px,gy+8,pw,2);
 c.fillStyle='#0c0d10';c.fillRect(rx-sp.cx+2,gy+2,sp.W-4,7);
 const th=Math.round(sp.H*.85)+22,tx=Math.round(rx-sp.W/2-26);
 for(const[x,col1,col2]of[[tx,'#b9bccb','#7d8193'],[tx+12,'#9a9eb0','#5f6374']]){c.fillStyle=col1;c.fillRect(x,gy-th,1,th);c.fillStyle=col2;c.fillRect(x+1,gy-th,1,th)}
 c.fillStyle='#6c7083';for(let y=gy-th;y<gy-1;y+=12)for(let k=0;k<12;k++){c.fillRect(tx+1+k,y+k,1,1);c.fillRect(tx+12-k,y+k,1,1)}
 for(let y=gy-th;y<gy;y+=24){c.fillStyle='#c94a3a';c.fillRect(tx-2,y,18,2);c.fillStyle='#7a2a20';c.fillRect(tx-2,y+2,18,1)}
 c.fillStyle='#9a9eb0';c.fillRect(tx+6,gy-th-10,1,10);
 return{img:cv,tx,th};
}
function mkScene(cv,key,mode){
 const sp=SPR[key],ctx=cv.getContext('2d'),W=cv.width,H=cv.height,pad=mode=='pad';
 const gy=pad?226:144,rx=pad?250:Math.floor(W/2),bg=pad?padBg(sp,W,H,gy,rx):null;
 const s={ph:'idle',y:0,v:0,t0:0,parts:[],gone:false,keep:false};
 s.draw=now=>{
  ctx.clearRect(0,0,W,H);const sk=(s.ph=='ign'||(s.ph=='up'&&s.y<40))?((Math.random()*3)|0)-1:0;
  ctx.save();ctx.translate(sk,(s.ph=='ign'?((Math.random()*2)|0):0));
  if(pad){ctx.drawImage(bg.img,0,0);
   for(let i=0;i<STARS.length;i+=9){const[x,y]=STARS[i];if(((now/350+i)|0)%4==0){ctx.fillStyle='#ffffff';ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}}
   ctx.fillStyle=((now/600)|0)%2?'#ff4040':'#5a1414';ctx.fillRect(bg.tx+5,gy-bg.th-12,3,3);
   if(s.ph=='idle'){const ay=gy-Math.round(bg.th*.8),ax=bg.tx+14,aw=rx-sp.cx+sp.bodyL-ax-1;ctx.fillStyle='#9a9eb0';ctx.fillRect(ax,ay,aw,1);ctx.fillRect(ax,ay+3,aw,1);ctx.fillStyle='#6c7083';for(let x=0;x<aw;x+=3)ctx.fillRect(ax+x,ay+1,1,2)}}
  else{ctx.fillStyle='#9a9ca3';ctx.fillRect(rx-Math.ceil(sp.W/2)-3,gy+1,sp.W+6,1);ctx.fillStyle='#5d6067';ctx.fillRect(rx-Math.ceil(sp.W/2)-3,gy+2,sp.W+6,4)}
  if(!s.gone){const by=Math.round(gy-s.y);
   if(s.ph!='idle')for(const[dx,w]of sp.eng)flame(ctx,rx+dx,by,w,s.ph=='ign'?5+Math.random()*6:22+Math.random()*16);
   ctx.drawImage(sp.img,rx-sp.cx,by-sp.H+1)}
  for(const p of s.parts){ctx.globalAlpha=Math.max(0,Math.min(1,p.l*1.4));const hot=p.h>0;pcirc(ctx,p.x,p.y,p.r,hot?'#ffe3b0':'#f1eef6',hot?'#ffb060':'#c6c2d2',hot?'#d9782e':'#8e89a2')}
  ctx.globalAlpha=1;ctx.restore();
 };
 s.step=(dt,now)=>{
  if(s.ph=='ign'&&now-s.t0>1400){s.ph='up';s.v=8}
  if(s.ph=='up'){s.v+=dt*92;s.y+=s.v*dt;if(gy-s.y<-12){s.gone=true;s.ph='done'}}
  if(s.ph=='ign'||(s.ph=='up'&&s.y<70))for(let i=0;i<(pad?5:3);i++)s.parts.push({x:rx+(Math.random()*10-5),y:gy-2-Math.random()*4,vx:(Math.random()<.5?-1:1)*(25+Math.random()*70),vy:-Math.random()*14,r:2+Math.random()*3,l:1,h:Math.random()<.35?1:0});
  for(const p of s.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.982;p.r+=dt*(pad?7:4);p.l-=dt*.3;p.h-=dt*2.5}
  s.parts=s.parts.filter(p=>p.l>0);
 };
 s.busy=()=>s.ph=='ign'||s.ph=='up'||s.parts.length>0;
 s.launch=()=>{if(s.ph=='ign'||s.ph=='up')return;s.gone=false;s.y=0;s.ph='ign';s.t0=performance.now();kick(s)};
 s.reset=()=>{s.ph='idle';s.y=0;s.v=0;s.gone=false;s.parts=[];s.draw(performance.now())};
 s.draw(0);return s;
}
const active=new Set();let raf=0,last=0;
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 for(const s of active){s.step(dt,now);s.draw(now);if(!s.busy()&&!s.keep)active.delete(s)}
 raf=active.size?requestAnimationFrame(loop):0}
function kick(s){active.add(s);if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}

/* ---------- time ---------- */
const p2=n=>String(n).padStart(2,'0');
function cd(l,now){
 if(!l.t)return{txt:'NET '+l.net.toUpperCase(),c:'tbd'};
 let d=l.t-now;const neg=d<0;d=Math.abs(d);const s=Math.floor(d/1000),D=Math.floor(s/86400);
 return{txt:(neg?'T+':'T-')+(D?p2(D)+'D ':'')+p2(Math.floor(s/3600)%24)+':'+p2(Math.floor(s/60)%60)+':'+p2(s%60),c:neg?'past':d<36e5?'soon':''};
}
const fLoc=t=>new Date(t).toLocaleString([],{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
const fUtc=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC';
const order=[...L].sort((a,b)=>(a.t||9e15)-(b.t||9e15));

/* ---------- 16-bit map ---------- */
const B=[[85,[[-90,-62],[-60,-20],[12,28],[45,62]]],[80,[[-120,-75],[-72,-18],[52,68],[92,108]]],[75,[[-125,-80],[-58,-20],[66,180]]],
[70,[[-180,-168],[-166,-140],[-140,-62],[-55,-20],[12,180]]],[65,[[-166,-140],[-140,-95],[-78,-62],[-50,-42],[-24,-13],[5,18],[25,180]]],
[60,[[-165,-95],[-80,-58],[-6,0],[8,18],[22,140],[155,165]]],[55,[[-128,-82],[-78,-55],[-10,-6],[-5,2],[4,140]]],[50,[[-125,-55],[-2,47],[54,135],[140,145]]],
[45,[[-125,-70],[-10,3],[6,28],[41,47],[54,120],[125,130],[140,142]]],[40,[[-122,-76],[-9,-1],[9,11],[12,17],[20,122],[126,129],[132,141]]],
[35,[[-118,-80],[-10,32],[34,122],[130,132]]],[30,[[-115,-97],[-82,-80],[-14,33],[35,49],[52,122]]],[25,[[-106,-97],[-84,-75],[-16,36],[39,59],[68,88],[90,117],[120,122]]],
[20,[[-105,-88],[-74,-68],[-16,39],[42,56],[73,84],[94,109],[120,123]]],[15,[[-92,-83],[-17,51],[74,80],[98,109],[120,126]]],[10,[[-83,-52],[-13,49],[76,82],[98,104],[118,126]]],
[5,[[-80,-50],[9,45],[95,104],[109,119],[120,125]]],[0,[[-81,-35],[9,40],[100,106],[110,117],[120,123],[132,151]]],[-5,[[-79,-35],[12,40],[105,115],[140,150]]],
[-10,[[-77,-37],[13,40],[48,50],[130,142]]],[-15,[[-75,-39],[12,37],[44,50],[122,146]]],[-20,[[-70,-40],[13,35],[44,48],[114,153]]],[-25,[[-71,-48],[15,32],[114,153]]],
[-30,[[-72,-52],[18,28],[115,138],[140,151],[172,175]]],[-35,[[-73,-57],[140,150],[174,178]]],[-40,[[-74,-63],[145,148],[168,175]]],[-45,[[-75,-66]]],[-50,[[-74,-68]]],[-55,[]]];
{
 const NR=B.length,M=B.map(([,rs])=>Array.from({length:72},(_,c)=>{const lon=-180+c*5+2.5;return rs.some(([a,b])=>lon>=a&&lon<=b)?1:0}));
 const mv=(r,c)=>M[Math.max(0,Math.min(NR-1,r))][((c%72)+72)%72];
 const MW=360,MH=145,land=new Uint8Array(MW*MH);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const fx=x/5-.5+.1,fy=y/5-.5,c0=Math.floor(fx),r0=Math.floor(fy),u=fx-c0,v=fy-r0;
  const b=mv(r0,c0)*(1-u)*(1-v)+mv(r0,c0+1)*u*(1-v)+mv(r0+1,c0)*(1-u)*v+mv(r0+1,c0+1)*u*v;
  land[y*MW+x]=b+(vn(x,y,7)-.5)*.42+(vn(x+50,y,2.6)-.5)*.16>.5?1:0}
 const L_=(x,y)=>y>=0&&y<MH&&land[y*MW+((x+MW)%MW)];
 const dist=new Uint8Array(MW*MH).fill(9);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(!land[y*MW+x]){let d=9;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(L_(x+dx,y+dy)){const q=Math.max(Math.abs(dx),Math.abs(dy));if(q<d)d=q}dist[y*MW+x]=d}
 const mc=$('#map'),m=mc.getContext('2d'),im=m.createImageData(MW,MH),d=im.data;
 const OD={hi:rgb('#a3a862'),li:rgb('#848b4a'),md:rgb('#6b7236'),dk:rgb('#525828'),dp:rgb('#3a3f1b')};
 const SEA=[rgb('#4f9cc2'),rgb('#3a80ab'),rgb('#2d6a96'),rgb('#235a86'),rgb('#1b4a76'),rgb('#163f68')];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;let c;
  if(land[i]){const up=!L_(x,y-1)||!L_(x-1,y),dn=!L_(x,y+1)||!L_(x+1,y),n=vn(x,y,5)*.7+vn(x+9,y+3,2)*.3;
   c=up?OD.hi:dn?OD.dp:n>.62?OD.li:n<.34?OD.dk:OD.md;if(!up&&!dn&&n>.74&&(x+y)%2)c=OD.hi}
  else{const q=dist[i];if(q==1)c=SEA[0];else if(q==2)c=SEA[1];else if(q<=4)c=SEA[(x+y)%2?2:3];else{const n=vn(x,y,11);c=n>.55?SEA[(x+y)%2?3:4]:SEA[(x^y)&1?4:5]}
   if(q>2&&((y==Math.round(85)&&x%2==0)||(x%30==0&&y%3==0)||(y%30==25&&x%3==0)))c=y==85?rgb('#5d93bf'):rgb('#2f6894')}
  d[i*4]=c[0];d[i*4+1]=c[1];d[i*4+2]=c[2];d[i*4+3]=255}
 m.putImageData(im,0,0);
}
let site=null;
const nextL=()=>order.find(l=>l.t&&l.t>Date.now()-6e5);
const icon='<svg viewBox="0 0 9 18" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="0" width="1" height="1" fill="#f4f4f4"/><rect x="3" y="1" width="3" height="3" fill="#e8e8e8"/><rect x="3" y="4" width="3" height="8" fill="#e8e8e8"/><rect x="3" y="1" width="1" height="11" fill="#ffffff"/><rect x="5" y="2" width="1" height="10" fill="#a9adb9"/><rect x="4" y="6" width="1" height="2" fill="#3b7bd8"/><rect x="1" y="9" width="2" height="4" fill="#c0392b"/><rect x="6" y="9" width="2" height="4" fill="#8e2a20"/><rect x="3" y="12" width="3" height="1" fill="#55556a"/><rect x="3" y="13" width="3" height="2" fill="#ff7a1a"/><rect x="4" y="15" width="1" height="2" fill="#ffd23f"/></svg>';
function renderMarks(){const nx=nextL();
 $('#marks').innerHTML=Object.entries(SITES).map(([k,s])=>{const n=L.filter(l=>l.s==k).length;
 return `<button class="mk" data-s="${k}" aria-pressed="${k==site}" style="left:${(s.lon+180)/360*100}%;top:${(85-s.lat)/145*100}%" aria-label="${esc(s.n)}, ${n} launches">${nx&&nx.s==k?'<i class="ping"></i>':''}${icon}<b>${n}</b><span class="bev">${esc(s.n)}</span></button>`}).join('')}
$('#marks').addEventListener('click',e=>{const b=e.target.closest('.mk');if(!b)return;site=site==b.dataset.s?null:b.dataset.s;renderList()});
$('#clr').addEventListener('click',()=>{site=null;renderList()});
function renderList(){
 renderMarks();$('#clr').hidden=!site;$('#lt').textContent=site?`Launching from ${SITES[site].n}`:'All upcoming launches';
 const now=Date.now();
 $('#list').innerHTML=order.filter(l=>!site||l.s==site).map(l=>{const c=cd(l,now),S=SITES[l.s];
  return `<li><a class="bev" href="#launch-${l.id}"><span class="cd ${c.c}" data-cd="${l.id}">${c.txt}</span><span><b>${esc(l.m)}</b> · ${esc(R[l.r].n)}<small>${esc(l.p)} · ${esc(S.n)}${l.t?' · '+esc(fLoc(l.t)):''}</small></span><span class="pill ${l.st}">${l.st}</span></a></li>`}).join('');
}

/* ---------- lineup ---------- */
const rowS={};
$('#row').innerHTML=order.map(l=>{const w=SPR[l.r].W+16;return `<a class="card" href="#launch-${l.id}"><canvas width="${w}" height="150" style="--w:${w}" data-row="${l.id}" aria-hidden="true"></canvas><span class="gr"><span class="rn">${esc(R[l.r].n)}</span><span class="ms">${esc(l.m)}</span><span class="cd" data-cd="${l.id}"></span></span></a>`}).join('');
for(const cv of $$('[data-row]')){const l=byId[cv.dataset.row],s=mkScene(cv,l.r,'row');rowS[l.id]=s;if(l.t&&Date.now()>l.t){s.gone=true;s.ph='done';s.draw(0)}}
$('#all').addEventListener('click',()=>order.forEach((l,i)=>setTimeout(()=>rowS[l.id].launch(),i*160)));
$('#rst').addEventListener('click',()=>Object.values(rowS).forEach(s=>s.reset()));
const rowEl=$('#row'),stepW=()=>rowEl.querySelector('.card').offsetWidth*2;
$('#pv').addEventListener('click',()=>rowEl.scrollBy({left:-stepW(),behavior:'smooth'}));
$('#nx').addEventListener('click',()=>rowEl.scrollBy({left:stepW(),behavior:'smooth'}));
rowEl.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){rowEl.scrollBy({left:(e.key=='ArrowRight'?1:-1)*stepW(),behavior:'smooth'});e.preventDefault()}});

/* ---------- detail ---------- */
let cur=null,dS=null,timers=[],snd=false,AC=null;
const ov=$('#ov');
function audio(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){AC=null}}
function beep(f,d){if(!snd||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
function rumble(){if(!snd||!AC)return;try{const n=AC.sampleRate*3.5,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=380;g.gain.value=.3;s.connect(f).connect(g).connect(AC.destination);s.start()}catch(e){}}
$('#snd').addEventListener('click',e=>{snd=!snd;e.currentTarget.setAttribute('aria-pressed',snd);e.currentTarget.textContent='Sound: '+(snd?'on':'off');if(snd)audio()});
function clearT(){timers.forEach(clearTimeout);timers=[];ov.textContent=''}
function liftoffFX(){ov.textContent='LIFTOFF!';rumble();timers.push(setTimeout(()=>ov.textContent='',2400))}
$('#sim').addEventListener('click',()=>{
 if(!dS)return;if(snd)audio();
 if(dS.ph=='done'){dS.reset();$('#sim').textContent='▶ Simulate liftoff';return}
 clearT();$('#sim').disabled=true;
 [3,2,1].forEach((n,i)=>timers.push(setTimeout(()=>{ov.textContent=n;beep(440,.15)},i*900)));
 timers.push(setTimeout(()=>{beep(880,.45);liftoffFX();dS.launch()},2700));
 timers.push(setTimeout(()=>{$('#sim').disabled=false;$('#sim').textContent='↺ Reset pad'},6500));
});
function openDetail(l){
 cur=l;clearT();if(dS){dS.keep=false;active.delete(dS)}
 const r=R[l.r],S=SITES[l.s];
 $('#dp').textContent=l.p;$('#dm').textContent=`${r.n} · ${l.m}`;$('#df').textContent=r.fact;
 $('#dl').innerHTML=[['Launch site',`${S.n}, ${S.c}`],['Your time',l.t?fLoc(l.t):'NET '+l.net],['UTC',l.t?fUtc(l.t):'Time not set yet'],
  ['Status',{GO:'Go for launch',TBC:'Time to be confirmed',TBD:'Date to be determined'}[l.st]],['Height','≈ '+r.hm+' m']].map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');
 dS=mkScene($('#scene'),l.r,'pad');dS.keep=true;kick(dS);
 $('#sim').disabled=false;$('#sim').textContent='▶ Simulate liftoff';
 if(l.t&&Date.now()>l.t){dS.gone=true;dS.ph='done';$('#sim').textContent='↺ Reset pad'}
 tick();window.scrollTo(0,0);
}

/* ---------- router + ticker ---------- */
function route(){
 const h=location.hash.slice(1)||'map';let v='map';
 if(h=='lineup')v='lineup';else if(h.startsWith('launch-')&&Object.prototype.hasOwnProperty.call(byId,h.slice(7))){v='detail';openDetail(byId[h.slice(7)])}
 if(v!='detail'&&dS){dS.keep=false;active.delete(dS);clearT();cur=null}
 for(const s of $$('.view'))s.hidden=s.id!='v-'+v;
 for(const a of $$('.tabs a'))a.setAttribute('aria-current',a.hash=='#'+v||(v=='detail'&&a.hash=='#map')?'page':'false');
}
let prev=Date.now();
function tick(){
 const now=Date.now();let fired=false;
 for(const l of L)if(l.t&&prev<l.t&&now>=l.t){fired=true;rowS[l.id]&&rowS[l.id].launch();if(cur==l&&dS){liftoffFX();dS.launch()}}
 prev=now;if(fired)renderMarks();
 $('#utc').textContent=new Date(now).toISOString().slice(11,19);
 $('#loc').textContent=new Date(now).toLocaleTimeString([],{hour:'numeric',minute:'2-digit',second:'2-digit'});
 for(const el of $$('[data-cd]')){const c=cd(byId[el.dataset.cd],now);el.textContent=c.txt;el.className='cd '+c.c}
 const nx=nextL()||order[0],c=cd(nx,now);
 $('#hero').href='#launch-'+nx.id;$('#hcd').textContent=c.txt;$('#hm').textContent=`${nx.m} · ${R[nx.r].n} · ${SITES[nx.s].n}`;
 if(cur)$('#dcd').textContent=cd(cur,now).txt;
}
renderList();route();tick();setInterval(tick,250);
addEventListener('hashchange',route);
}
