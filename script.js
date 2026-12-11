{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U=(m,d,h,mi)=>Date.UTC(2026,m-1,d,h,mi);

const KNOWN_SITES={
 vsfb:{n:'Vandenberg SFB',c:'California, USA',cc:'US',lat:34.7,lon:-120.6},
 cape:{n:'Cape Canaveral / KSC',c:'Florida, USA',cc:'US',lat:28.5,lon:-80.6},
 wal:{n:'Wallops Flight Facility',c:'Virginia, USA',cc:'US',lat:37.9,lon:-75.5},
 kou:{n:'Guiana Space Centre',c:'Kourou, French Guiana',cc:'FR',lat:5.2,lon:-52.8},
 and:{n:'Andøya Spaceport',c:'Norway',cc:'NO',lat:69.3,lon:16},
 hai:{n:'Haiyang Oriental Spaceport',c:'Shandong, China',cc:'CN',lat:36.7,lon:121.2},
 jiu:{n:'Jiuquan',c:'Gansu / Inner Mongolia, China',cc:'CN',lat:40.96,lon:100.3},
 wen:{n:'Wenchang',c:'Hainan, China',cc:'CN',lat:19.6,lon:110.95},
 shar:{n:'Satish Dhawan Space Centre',c:'Sriharikota, India',cc:'IN',lat:13.7,lon:80.2},
 mah:{n:'Rocket Lab LC-1',c:'Mahia, New Zealand',cc:'NZ',lat:-39.26,lon:177.86},
 etl:{n:'Etlaq Spaceport',c:'Duqm, Oman',cc:'OM',lat:19.6,lon:57.7}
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
 ss:{n:'Starship',hm:124,cw:13,draw:()=>buildSS(13),fact:'Super Heavy booster (33 Raptor engines) plus the Starship upper stage: the tallest, most powerful rocket ever flown, built to be fully reusable.'},
 zep:{n:'Zéphyr',hm:19,cw:7,st:[[16,'#2c3d6e'],[2,'#ffffff'],[6,'#2c3d6e']],fa:{h:6,w:7,c:'#ffffff'},fact:'Small French launcher from Latitude, on its first flight.'}
};
/* Built-in snapshot (Nov 29, 2026): shown until live data arrives, and whenever the live feed can't be reached. */
const FALLBACK=[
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

/* ---------- schedule state ---------- */
let SITES={...KNOWN_SITES},L=[],byId={},order=[];
function setData(list,sites){
 SITES=sites;L=list;byId=Object.fromEntries(L.map(l=>[l.id,l]));
 order=[...L].sort((a,b)=>(a.t||9e15)-(b.t||9e15));
}

/* ---------- live data: Launch Library 2 (The Space Devs), free tier, no key ----------
   Everything from the API is treated as untrusted: text is cleaned and length-capped,
   ids/keys are reduced to [a-z0-9-], numbers are range-checked, statuses come from a
   fixed list, and no API-provided URLs or images are ever used. All text still goes
   through esc() or textContent when rendered. */
const API='https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=25&mode=normal';
const CACHE_KEY='plc-ll2-v1',TTL=15*60e3,FAIL_WAIT=5*60e3,SNAP=Date.UTC(2026,10,29);
const BAD_CH=c=>c<32||(c>=0x7f&&c<=0x9f)||(c>=0x200b&&c<=0x200f)||(c>=0x2028&&c<=0x202e)||(c>=0x2066&&c<=0x2069)||c==0xfeff; // control, zero-width and text-direction characters
const clean=(s,n=90)=>typeof s=='string'?[...s].filter(ch=>!BAD_CH(ch.codePointAt(0))).join('').replace(/\s+/g,' ').trim().slice(0,n):'';
const norm=s=>clean(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const num=(v,lo,hi)=>{v=typeof v=='number'?v:parseFloat(v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:null};
const store={
 get(){try{const v=JSON.parse(localStorage.getItem(CACHE_KEY));return v&&typeof v=='object'?v:null}catch(e){return null}},
 set(v){try{localStorage.setItem(CACHE_KEY,JSON.stringify(v))}catch(e){}}
};
/* Keep only the fields we use, so the cache stays small. */
const compact=x=>({id:x.id,slug:x.slug,name:x.name,net:x.net,np:x.net_precision&&x.net_precision.name,st:x.status&&x.status.abbrev,
 lsp:x.launch_service_provider&&x.launch_service_provider.name,rn:x.rocket&&x.rocket.configuration&&x.rocket.configuration.name,
 rf:x.rocket&&x.rocket.configuration&&x.rocket.configuration.full_name,mn:x.mission&&x.mission.name,
 loc:x.pad&&x.pad.location&&x.pad.location.name,cty:x.pad&&x.pad.country&&x.pad.country.name,cc:x.pad&&x.pad.country&&x.pad.country.alpha_2_code,
 lat:x.pad&&x.pad.latitude,lon:x.pad&&x.pad.longitude});

const SITE_ALIAS={vsfb:['Vandenberg'],cape:['Cape Canaveral','Kennedy Space Center'],wal:['Wallops'],kou:['Guiana','Kourou'],and:['Andøya','Andoya'],
 hai:['Haiyang'],jiu:['Jiuquan'],wen:['Wenchang'],shar:['Satish Dhawan','Sriharikota'],mah:['Mahia','Onenui'],etl:['Etlaq','Duqm']};
const ROCKET_ALIAS={f9:['Falcon 9'],fh:['Falcon Heavy'],kin:['Kinetica 1','Kinetica-1'],kz11:['Kuaizhou 11','Kuaizhou-11'],lm12:['Long March 12'],
 a62:['Ariane 62'],vegc:['Vega C','Vega-C'],el:['Electron'],spec:['Spectrum'],vik:['Vikram-1','Vikram 1','Vikram-I'],ss:['Starship'],sslv:['SSLV'],zep:['Zephyr','Zéphyr']};
/* Approximate heights (m) for rockets that have no hand-drawn sprite yet. */
const HEIGHTS=[['starship',121],['newglenn',98],['soyuz',46],['vulcan',62],['atlasv',58],['h3',57],['h2a',53],['pslv',44],['lvm3',43],['gslv',50],
 ['longmarch',50],['zhuque',49],['tianlong',52],['ceres',20],['kuaizhou',20],['jielong',23],['gravity',30],['neutron',43],['antares',42],['minotaur',24],
 ['pegasus',17],['alpha',29],['angara',55],['proton',58],['epsilon',26],['nuri',47],['eris',23],['terran',33]];
const BANDS=['#2a5bd7','#d23b3b','#3b3f48','#ff7a1a','#6f82a3','#2c3d6e'];
const STATUS={Go:'GO',TBC:'TBC',TBD:'TBD',Hold:'HOLD','In Flight':'FLY',Success:'DONE',Failure:'FAIL','Partial Failure':'FAIL'};
const STATUS_TXT={GO:'Go for launch',TBC:'Time to be confirmed',TBD:'Date to be determined',HOLD:'On hold',FLY:'In flight',DONE:'Launched successfully',FAIL:'Launch failure'};
const findAlias=(table,test)=>Object.keys(table).find(k=>table[k].some(a=>test(norm(a))));

function rocketKey(c){
 const n=norm(c.rn),f=norm(c.rf);
 const k=findAlias(ROCKET_ALIAS,a=>a==n||a==f||f.startsWith(a+'block'));
 if(k)return k;
 const label=clean(c.rf||c.rn,40)||'Unknown rocket',id='x'+(f||n).slice(0,24);
 if(!R[id]){
  const hit=HEIGHTS.find(([p])=>f.includes(p)||n.includes(p)),hm=hit?hit[1]:40;
  const px=Math.round(Math.min(hm,75)*1.85),fh=Math.max(6,Math.round(px*.18)),body=px-fh,low=Math.max(4,Math.round(body*.62));
  const band=BANDS[[...id].reduce((a,ch)=>a+ch.charCodeAt(0),0)%BANDS.length],cw=hm>55?13:hm<22?7:9;
  R[id]={n:label,hm,cw,st:[[low,'#ececec'],[3,band],[Math.max(2,body-low-3),'#ececec']],fa:{h:fh,w:cw,c:'#f4f4f4'},
   fact:'Live listing from Launch Library 2. This rocket has no hand-drawn sprite yet, so it gets a generic one; height is approximate.'};
 }
 return id;
}
function siteKey(c,sites){
 const loc=norm(c.loc),k=loc&&findAlias(SITE_ALIAS,a=>loc.includes(a));
 if(k)return k;
 const id='p'+(loc.slice(0,24)||'unknown');
 if(!sites[id]){
  const parts=clean(c.loc,80).split(',').map(s=>s.trim()).filter(Boolean),lat=num(c.lat,-90,90),lon=num(c.lon,-180,180);
  sites[id]={n:parts[0]||'Unknown site',c:parts.slice(1).join(', ')||clean(c.cty,40)||'—',cc:ccKey(c.cc),lat,lon,nomap:lat==null||lon==null};
 }
 return id;
}
function netLabel(ms,prec){
 const d=new Date(ms),M=d.toLocaleString('en-US',{month:'short',timeZone:'UTC'}),Y=d.getUTCFullYear(),p=norm(prec),q=p.match(/\d/);
 if(p=='day')return `${M} ${d.getUTCDate()}, ${Y}`;
 if(p=='month')return `${M} ${Y}`;
 if(p.startsWith('quarter')&&q)return `Q${q[0]} ${Y}`;
 if(p.startsWith('half')&&q)return `H${q[0]} ${Y}`;
 return String(Y);
}
function mapLaunches(raw){
 const sites={...KNOWN_SITES},out=[],seen=new Set();
 if(!Array.isArray(raw))return null;
 raw.slice(0,40).forEach((c,i)=>{
  if(!c||typeof c!='object')return;
  const ms=Date.parse(c.net);if(!Number.isFinite(ms))return;
  let id=String(c.slug||c.id||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,80)||'launch-'+i;
  while(seen.has(id))id+='-'+i;seen.add(id);
  const exact=['second','minute','hour',''].includes(norm(c.np));
  const name=clean(c.name,160),afterBar=name.includes('|')?name.split('|').slice(1).join('|').trim():'';
  const l={id,m:clean(c.mn)||afterBar||'Unknown payload',r:rocketKey(c),p:clean(c.lsp,60)||'Unknown provider',s:siteKey(c,sites),st:Object.prototype.hasOwnProperty.call(STATUS,c.st)?STATUS[c.st]:'TBD'};
  if(exact)l.t=ms;else l.net=netLabel(ms,c.np);
  out.push(l);
 });
 if(!out.length)return null;
 for(const k of Object.keys(sites))if(!out.some(l=>l.s==k)&&!KNOWN_SITES[k])delete sites[k];
 return{list:out,sites};
}

/* ---------- pixel flags: 16x11, drawn once per country, then reused as data: URLs (allowed by the CSP) ---------- */
const FW=16,FH=11,WH='#f4f4f4';
const tri=(f,a,b,c)=>{f(0,0,FW,4,a);f(0,4,FW,3,b);f(0,7,FW,4,c)};            // three horizontal bands
const vtri=(f,a,b,c)=>{f(0,0,5,FH,a);f(5,0,6,FH,b);f(11,0,5,FH,c)};          // three vertical bands
const disc=(f,c)=>{f(6,3,4,5,c);f(5,4,6,3,c)};                              // centred round emblem
const star=(f,x,y,c,o)=>{f(x-1,y,3,1,o);f(x,y-1,1,3,o);f(x,y,1,1,c)};
const ujack=f=>{f(0,0,7,5,'#012169');f(2,0,3,5,WH);f(0,1,7,3,WH);f(3,0,1,5,'#c8102e');f(0,2,7,1,'#c8102e')};
const FLAGS={
 US:{n:'USA',d:f=>{for(let y=0;y<FH;y++)f(0,y,FW,1,y%2?WH:'#c8102e');f(0,0,7,6,'#3c3b6e');for(let y=1;y<5;y++)for(let x=1;x<6;x++)if((x+y)%2==0)f(x,y,1,1,WH)}},
 CN:{n:'China',d:f=>{const y='#ffde00';f(0,0,FW,FH,'#de2910');f(3,1,1,1,y);f(1,2,5,1,y);f(2,3,3,1,y);f(2,4,1,1,y);f(4,4,1,1,y);[[7,1],[8,2],[8,4],[7,5]].forEach(([a,b])=>f(a,b,1,1,y))}},
 IN:{n:'India',d:f=>{tri(f,'#ff9933',WH,'#138808');f(6,4,4,3,'#000080');f(7,5,2,1,WH)}},
 NZ:{n:'New Zealand',d:f=>{f(0,0,FW,FH,'#012169');ujack(f);[[12,2],[10,5],[14,5],[12,8]].forEach(([a,b])=>star(f,a,b,'#c8102e',WH))}},
 AU:{n:'Australia',d:f=>{f(0,0,FW,FH,'#012169');ujack(f);star(f,4,8,WH,WH);[[12,2],[10,5],[14,5],[12,9]].forEach(([a,b])=>star(f,a,b,WH,WH))}},
 GB:{n:'UK',d:f=>{f(0,0,FW,FH,'#012169');for(let x=0;x<FW;x++){const y=Math.round(x*(FH-1)/(FW-1));f(x,y,1,1,WH);f(x,FH-1-y,1,1,WH)}
  f(6,0,4,FH,WH);f(0,4,FW,3,WH);f(7,0,2,FH,'#c8102e');f(0,5,FW,1,'#c8102e')}},
 FR:{n:'France',d:f=>vtri(f,'#0055a4',WH,'#ef4135')},
 IT:{n:'Italy',d:f=>vtri(f,'#009246',WH,'#ce2b37')},
 DE:{n:'Germany',d:f=>tri(f,'#1d1d22','#dd0000','#ffce00')},
 ES:{n:'Spain',d:f=>{f(0,0,FW,FH,'#c60b1e');f(0,3,FW,5,'#ffc400')}},
 NO:{n:'Norway',d:f=>{f(0,0,FW,FH,'#ba0c2f');f(4,0,4,FH,WH);f(0,3,FW,4,WH);f(5,0,2,FH,'#00205b');f(0,4,FW,2,'#00205b')}},
 SE:{n:'Sweden',d:f=>{f(0,0,FW,FH,'#006aa7');f(4,0,3,FH,'#fecc02');f(0,4,FW,3,'#fecc02')}},
 RU:{n:'Russia',d:f=>tri(f,WH,'#0039a6','#d52b1e')},
 KZ:{n:'Kazakhstan',d:f=>{const y='#fec50c';f(0,0,FW,FH,'#00afca');f(8,3,2,4,y);f(7,4,4,2,y);f(8,1,2,1,y);f(5,4,1,2,y);f(12,4,1,2,y);f(6,2,1,1,y);f(11,2,1,1,y);f(7,8,4,1,y);for(let r=0;r<FH;r+=2)f(1,r,1,1,y)}},
 JP:{n:'Japan',d:f=>{f(0,0,FW,FH,WH);disc(f,'#bc002d')}},
 KR:{n:'South Korea',d:f=>{f(0,0,FW,FH,WH);f(6,3,4,2,'#cd2e3a');f(5,4,6,1,'#cd2e3a');f(5,5,6,2,'#0047a0');f(6,7,4,1,'#0047a0');[[1,1],[13,1],[1,7],[13,7]].forEach(([a,b])=>{f(a,b,2,1,'#1d1d22');f(a,b+2,2,1,'#1d1d22')})}},
 KP:{n:'North Korea',d:f=>{f(0,0,FW,FH,'#024fa2');f(0,2,FW,7,WH);f(0,3,FW,5,'#ed1c27');f(3,4,3,3,WH);f(4,5,1,1,'#ed1c27')}},
 IR:{n:'Iran',d:f=>{tri(f,'#239f40',WH,'#da0000');f(7,5,2,1,'#da0000')}},
 IL:{n:'Israel',d:f=>{const b='#0038b8';f(0,0,FW,FH,WH);f(0,1,FW,2,b);f(0,8,FW,2,b);f(7,4,2,1,b);f(6,5,1,1,b);f(9,5,1,1,b);f(7,6,2,1,b)}},
 BR:{n:'Brazil',d:f=>{f(0,0,FW,FH,'#009c3b');for(let y=1;y<10;y++){const h=Math.round(7-Math.abs(y-5)*1.4);f(8-h,y,h*2,1,'#ffdf00')}disc(f,'#002776')}},
 OM:{n:'Oman',d:f=>{tri(f,WH,'#db161b','#008000');f(0,0,5,FH,'#db161b');f(1,1,2,1,WH)}},
 UA:{n:'Ukraine',d:f=>{f(0,0,FW,6,'#0057b7');f(0,6,FW,5,'#ffd700')}}
};
const hasFlag=cc=>typeof cc=='string'&&Object.prototype.hasOwnProperty.call(FLAGS,cc);
/* API country codes are untrusted: only codes we have a flag for survive. French Guiana flies the French flag. */
const ccKey=v=>{v=typeof v=='string'?v.trim().toUpperCase():'';if(v=='GF')v='FR';return hasFlag(v)?v:''};
const FLG={};
function flagURL(cc){
 if(FLG[cc])return FLG[cc];
 const c=document.createElement('canvas');c.width=FW;c.height=FH;const x=c.getContext('2d'),f=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
 FLAGS[cc].d(f);
 x.fillStyle='rgba(255,255,255,.14)';x.fillRect(2,0,3,FH);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(10,0,3,FH);   // cloth ripple
 return FLG[cc]=c.toDataURL();
}
const flag=(cc,cls='')=>hasFlag(cc)?`<img class="flag${cls?' '+cls:''}" src="${flagURL(cc)}" width="${FW}" height="${FH}" alt="${esc(FLAGS[cc].n)}" title="${esc(FLAGS[cc].n)}">`:'';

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
 return finish(g,W,H,cx,engs,x0);
}
function finish(g,W,H,cx,eng,bodyL){
 const out=g.map(r=>r.slice());
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!g[j][i]&&((g[j-1]||[])[i]||(g[j+1]||[])[i]||g[j][i-1]||g[j][i+1]))out[j][i]='#0a0a0f';
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 out.forEach((r,j)=>r.forEach((col,i)=>{if(col){c.fillStyle=col;c.fillRect(i,j,1,1)}}));
 return{W,H,cx,img:cv,eng,bodyL};
}
/* Starship has its own drawing: stainless body, black heat-shield tiles on the ship's windward
   side, vented hot-staging ring, grid fins on the booster, and two pairs of flaps on the ship. */
function buildSS(cw){
 const W=cw+12,H=143,cx=(W-1)/2,x0=cx-(cw-1)/2,x1=cx+(cw-1)/2,g=Array.from({length:H},()=>Array(W).fill(null));
 const ST='#c4c8d0',TL='#26272e',put=(x,y,c)=>{if(y>=0&&y<H&&x>=0&&x<W)g[y][x]=c};
 // one body row of width w; tiles covers the left share of it (ship only)
 const row=(y,w,{tiles=0,seam=false,soot=0,chine=false}={})=>{const l=cx-(w-1)/2;
  for(let i=0;i<w;i++){const a=shadeAt(i,w);let c=ST;
   if(i<Math.round(w*tiles))c=(i+(y>>1))%2?TL:'#2c2d34';
   else{if(seam)c=sh(c,-.07);if(soot)c=sh(c,-soot);if(chine&&i==2)c='#8d929c'}
   put(l+i,y,a&&c==ST?sh(c,a):a?sh(c,a*.5):c)}};
 let y=H-2;
 // engine bells peeking out under the skirt
 for(const[w,c]of[[cw-4,'#3d3d48'],[cw-4,'#7b7b8c'],[cw-2,'#2e2e36']]){const l=cx-(w-1)/2;for(let i=0;i<w;i++)put(l+i,y,c);y--}
 // Super Heavy booster: 78 rows, sooty at the bottom, seams every 5 rows, a raceway down one side
 const BH=78;for(let i=0;i<BH;i++)row(y-i,cw,{seam:i%5==4,soot:i<6?.32-i*.05:0,chine:true});
 const bTop=y-BH+1;y-=BH;
 // grid fins: chunky lattices sticking out both sides just under the ring
 for(let r=0;r<6;r++)for(const sg of[-1,1])for(let k=1;k<=3;k++)put(sg<0?x0-k:x1+k,bTop+2+r,(r+k)%2?'#4a4a55':'#9a9eae');
 // hot-staging ring: dark band with silver vent ribs
 for(let r=0;r<4;r++){const yy=y-r;for(let i=x0;i<=x1;i++)put(i,yy,r==0||r==3?'#3a3c45':(i%2?'#16161b':'#8a8f99'))}
 y-=4;
 // Starship upper stage: 38 rows of barrel, then an 18-row ogive nose
 const SB=38,NH=18,TF=.38;
 for(let i=0;i<SB;i++)row(y-i,cw,{tiles:TF,seam:i%5==4});
 const sBot=y;y-=SB;
 for(let i=0;i<NH;i++){const t=(i+1)/NH,w=Math.max(3,2*Math.round((cw*Math.pow(Math.sin(t*Math.PI/2),.75)-1)/2)+1);row(y-(NH-1-i),w,{tiles:TF})}
 const nTop=y-NH+1;
 // aft flaps: big, dark, flared at the bottom of the ship
 for(let r=0;r<12;r++){const out=r<3?1:r<8?3:2;for(const sg of[-1,1])for(let k=1;k<=out;k++)put(sg<0?x0-k:x1+k,sBot-1-r,k==out?'#3a3c45':'#1d1e24')}
 // forward flaps: smaller, up on the nose
 for(let r=0;r<8;r++){const yy=nTop+8+r,edge=g[yy].findIndex(v=>v),redge=W-1-[...g[yy]].reverse().findIndex(v=>v),out=r<2?1:2;
  for(const sg of[-1,1])for(let k=1;k<=out;k++)put(sg<0?edge-k:redge+k,yy,k==out?'#3a3c45':'#1d1e24')}
 return finish(g,W,H,cx,[[0,cw-2]],x0);
}
const SPR={};const sprite=k=>SPR[k]||(SPR[k]=R[k].draw?R[k].draw():build(R[k]));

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
 const sp=sprite(key),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,pad=mode=='pad';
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

/* ---------- 16-bit map ---------- */
let drawNight=()=>{};
/* The map is computed with 1 px = 1 degree from 180W, then drawn rotated SHIFT degrees east, so the view runs
   160W to 200E (= 160W): pads near the date line (Mahia, NZ) sit clear of the edge and the Aleutians wrap round. */
const SHIFT=20,mapX=lon=>(((lon+180-SHIFT)%360+360)%360)/360*100;
const putWrapped=(ctx,img)=>{ctx.putImageData(img,-SHIFT,0,SHIFT,0,360-SHIFT,145);ctx.putImageData(img,360-SHIFT,0,0,0,SHIFT,145)};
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
 /* Climate biomes: 5-tone palettes (lit edge, light, mid, dark, shadow edge), chosen per pixel by latitude/longitude.
    Boxes are rough, cartridge-style regions (1 px = 1 degree); noise wobbles and dithers the borders. */
 const P=(...h)=>{const[hi,li,md,dk,dp]=h.map(rgb);return{hi,li,md,dk,dp}};
 const BIO={
  temp:P('#a3a862','#848b4a','#6b7236','#525828','#3a3f1b'),  // temperate olive (the original land colours)
  ice:P('#eef3f7','#d6dfe8','#bfcbd8','#a3b2c2','#8392a6'),   // snow and ice, cool off-white so pins stay visible
  tun:P('#aeb08f','#929578','#7a7e63','#62664f','#4a4d3b'),   // tundra
  tai:P('#6a9563','#527d4e','#41693f','#325532','#243f25'),   // boreal forest (taiga)
  jun:P('#64b34c','#4a983c','#387e30','#2a6626','#1d4e1b'),   // tropical rainforest
  sav:P('#b9b45c','#9d9847','#837f39','#6a672e','#514f23'),   // savanna and dry grassland
  des:P('#d4ad6a','#bf9657','#a88148','#8d6b3b','#70542e'),   // sand desert, deeper tan
  out:P('#d9965a','#c27f46','#a86b39','#8d582e','#6e4424'),   // Australian outback red-tan
  mtn:P('#c4bcae','#a39a89','#857b6b','#695f52','#4f473c')    // high mountains (snow caps are added with noise)
 };
 const coast=new Uint8Array(MW*MH);   // land pixels within 2 px of the sea
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(land[y*MW+x]){for(let dy=-2;dy<=2&&!coast[y*MW+x];dy++)for(let dx=-2;dx<=2;dx++)if(y+dy>=0&&y+dy<MH&&!L_(x+dx,y+dy)){coast[y*MW+x]=1;break}}
 const box=(o,a,o1,o2,a1,a2)=>o>=o1&&o<=o2&&a>=a1&&a<=a2,bio=new Array(MW*MH);
 function biome(x,y){
  const lon=x-179.5+(vn(x+77,y+31,9)-.5)*7+(hash(x,y)-.5)*1.6,lat=85-y+(vn(x,y,9)-.5)*7+(hash(y,x)-.5)*1.6,sn=vn(x+5,y+9,3);
  if(lat>69||box(lon,lat,-75,-12,59,90))return 'ice';                                   // Arctic, Greenland
  if(lat>61)return lon>25&&lon<180&&sn>.62?'ice':'tun';                                 // tundra, snowy in Siberia
  if(box(lon,lat,78,102,28,38)||box(lon,lat,-120,-106,38,55)||box(lon,lat,-76,-66,-38,-3))return sn>.64?'ice':'mtn'; // Tibet, Rockies, Andes
  if(box(lon,lat,-17,33,16,31)||box(lon,lat,34,58,13,31)||box(lon,lat,57,73,24,36)||box(lon,lat,76,90,36,42)||box(lon,lat,92,114,38,46)
   ||box(lon,lat,-117,-103,24,37)||box(lon,lat,12,25,-28,-18)||box(lon,lat,-71,-68,-27,-17))return 'des';          // Sahara, Arabia, Iran/Thar, Taklamakan, Gobi, SW USA, Kalahari, Atacama
  if(box(lon,lat,112,155,-40,-10)){                                                     // Australia: outback interior, greener coasts
   if(lat>-18)return 'sav';
   return coast[y*MW+x]?(lon>146?'temp':'sav'):'out';
  }
  if(lat>50||box(lon,lat,-170,-55,47,61)||box(lon,lat,40,180,47,61))return sn>.72&&lon>30?'ice':'tai';  // boreal belt, a little Russian snow
  if(box(lon,lat,-80,-44,-16,7)||box(lon,lat,8,31,-6,5)||box(lon,lat,94,155,-10,20)||box(lon,lat,-92,-76,6,18))return 'jun'; // Amazon, Congo, SE Asia, Central America
  if(box(lon,lat,-18,52,-35,17)||box(lon,lat,68,92,7,28)||box(lon,lat,-62,-38,-25,-14)||box(lon,lat,-110,-90,15,26)||box(lon,lat,-74,-62,-56,-38))return 'sav'; // Africa, India, Brazil cerrado, Mexico, Patagonia
  return 'temp';
 }
 const SEA=[rgb('#4f9cc2'),rgb('#3a80ab'),rgb('#2d6a96'),rgb('#235a86'),rgb('#1b4a76'),rgb('#163f68')];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x;let c;
  if(land[i]){const OD=BIO[bio[i]=biome(x,y)],up=!L_(x,y-1)||!L_(x-1,y),dn=!L_(x,y+1)||!L_(x+1,y),n=vn(x,y,5)*.7+vn(x+9,y+3,2)*.3;
   c=up?OD.hi:dn?OD.dp:n>.62?OD.li:n<.34?OD.dk:OD.md;if(!up&&!dn&&n>.74&&(x+y)%2)c=OD.hi}
  else{const q=dist[i];if(q==1)c=SEA[0];else if(q==2)c=SEA[1];else if(q<=4)c=SEA[(x+y)%2?2:3];else{const n=vn(x,y,11);c=n>.55?SEA[(x+y)%2?3:4]:SEA[(x^y)&1?4:5]}
   if(q>2&&((y==Math.round(85)&&x%2==0)||(x%30==0&&y%3==0)||(y%30==25&&x%3==0)))c=y==85?rgb('#5d93bf'):rgb('#2f6894')}
  d[i*4]=c[0];d[i*4+1]=c[1];d[i*4+2]=c[2];d[i*4+3]=255}
 putWrapped(m,im);

 /* Day / night: a separate transparent layer (#night) over the map, under the pins. The sun's position comes from
    the standard low-precision solar formulas (about 1 degree accurate), redrawn once a minute. Night is a blue tint
    capped at ~42% so the map stays readable; twilight is 4 dithered steps; city lights show only in full night. */
 const DENSE=[[-10,40,36,60],[-95,-70,25,47],[68,90,8,30],[100,123,20,41],[128,142,31,42],[-50,-35,-25,-15],[-10,15,4,14],[-123,-117,32,49]]; // Europe, E USA, India, E China, Japan, SE Brazil, W Africa, US West Coast
 const LIGHTS=[];
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,b=bio[i];if(!land[i]||b=='ice'||b=='tun'||b=='des'||b=='out'||b=='mtn')continue;
  const lon=x-179.5,lat=85-y,dense=DENSE.some(([o1,o2,a1,a2])=>lon>=o1&&lon<=o2&&lat>=a1&&lat<=a2);
  if(hash(x*3+1,y*7+2)>(dense?.9:.985))LIGHTS.push([x,y,hash(y,x*5)>.5])}
 const RAD=Math.PI/180,nc=$('#night'),nx=nc.getContext('2d'),nim=nx.createImageData(MW,MH),nd=nim.data,dark=new Float32Array(MW*MH),MAXA=Math.round(.42*255);
 const sun=ms=>{const n=ms/864e5-10957.5,g=(357.529+.98560028*n)*RAD,q=280.459+.98564736*n,   // n = days since J2000
  L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*RAD,e=(23.439-3.6e-7*n)*RAD,
  ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/RAD,gmst=280.46061837+360.98564736629*n;
  return{dec:Math.asin(Math.sin(e)*Math.sin(L)),lon:((ra-gmst)%360+540)%360-180}};          // sub-solar point
 drawNight=(ms=Date.now())=>{
  const s=sun(ms),sd=Math.sin(s.dec),cs=Math.cos(s.dec);
  for(let y=0;y<MH;y++){const la=(85-y)*RAD,sl=Math.sin(la),cl=Math.cos(la);
   for(let x=0;x<MW;x++){const i=y*MW+x,h=Math.asin(sl*sd+cl*cs*Math.cos((x-179.5-s.lon)*RAD))/RAD;   // sun elevation, degrees
    const lv=Math.max(0,Math.min(1,(-.8-h)/11))*3,b=Math.floor(lv),st=Math.min(3,b+(lv-b>(BAY[y&3][x&3]+.5)/16?1:0))/3;
    dark[i]=st;nd[i*4]=8;nd[i*4+1]=12;nd[i*4+2]=40;nd[i*4+3]=Math.round(st*MAXA)}}
  for(const[x,y,warm]of LIGHTS){const i=(y*MW+x)*4,k=dark[y*MW+x];if(k<.99)continue;
   nd[i]=255;nd[i+1]=warm?214:240;nd[i+2]=warm?110:190;nd[i+3]=warm?230:190}
  putWrapped(nx,nim);
 };
 drawNight();
}
let site=null;
const nextL=()=>order.find(l=>l.t&&l.t>Date.now()-6e5);
const icon='<svg viewBox="0 0 9 18" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="0" width="1" height="1" fill="#f4f4f4"/><rect x="3" y="1" width="3" height="3" fill="#e8e8e8"/><rect x="3" y="4" width="3" height="8" fill="#e8e8e8"/><rect x="3" y="1" width="1" height="11" fill="#ffffff"/><rect x="5" y="2" width="1" height="10" fill="#a9adb9"/><rect x="4" y="6" width="1" height="2" fill="#3b7bd8"/><rect x="1" y="9" width="2" height="4" fill="#c0392b"/><rect x="6" y="9" width="2" height="4" fill="#8e2a20"/><rect x="3" y="12" width="3" height="1" fill="#55556a"/><rect x="3" y="13" width="3" height="2" fill="#ff7a1a"/><rect x="4" y="15" width="1" height="2" fill="#ffd23f"/></svg>';
function renderMarks(){const nx=nextL();
 if(site&&!SITES[site])site=null;
 $('#marks').innerHTML=Object.entries(SITES).map(([k,s])=>{const n=L.filter(l=>l.s==k).length;if(!n||s.nomap)return '';
 const lat=Math.max(-58,Math.min(83,s.lat));
 return `<button class="mk" data-s="${k}" aria-pressed="${k==site}" style="left:${mapX(s.lon)}%;top:${(85-lat)/145*100}%" aria-label="${esc(s.n)}, ${n} launches">${nx&&nx.s==k?'<i class="ping"></i>':''}${icon}${flag(s.cc,'pin')}<b>${n}</b><span class="bev">${esc(s.n)}</span></button>`}).join('');spreadMarks()}
/* Nearby pads (e.g. Andøya and Esrange) would draw their pins on top of each other, so pins that overlap on screen
   are pushed apart sideways, each pair by half the overlap, a few rounds until nothing overlaps, and kept inside the map frame. */
function spreadMarks(){
 const MW=$('#marks').clientWidth;if(!MW)return;   // map hidden: sizes are 0, try again when it is shown
 const P=$$('#marks .mk').map(b=>(b.style.marginLeft='',{b})).map(o=>({...o,x:o.b.offsetLeft,y:o.b.offsetTop,w:o.b.offsetWidth+8,h:o.b.offsetHeight}));
 P.forEach(p=>p.nx=p.x);
 for(let k=0,moved=true;moved&&k<40;k++){moved=false;
  P.sort((p,q)=>p.nx-q.nx);
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const p=P[i],q=P[j],o=(p.w+q.w)/2-(q.nx-p.nx);
   if(o>.5&&Math.abs(p.y-q.y)<Math.max(p.h,q.h)){p.nx-=o/2;q.nx+=o/2;moved=true}}
  for(const p of P)p.nx=Math.max(p.w/2,Math.min(MW-p.w/2,p.nx))}
 for(const p of P){const d=Math.round(p.nx-p.x);if(d)p.b.style.marginLeft=d+'px'}
}
let spreadT=0;addEventListener('resize',()=>{cancelAnimationFrame(spreadT);spreadT=requestAnimationFrame(spreadMarks)});
$('#marks').addEventListener('click',e=>{const b=e.target.closest('.mk');if(!b)return;site=site==b.dataset.s?null:b.dataset.s;renderList()});
$('#clr').addEventListener('click',()=>{site=null;renderList()});
function renderList(){
 renderMarks();$('#clr').hidden=!site;$('#lt').textContent=site?`Launching from ${SITES[site].n}`:'All upcoming launches';
 const now=Date.now();
 $('#list').innerHTML=order.filter(l=>!site||l.s==site).map(l=>{const c=cd(l,now),S=SITES[l.s];
  return `<li><a class="bev" href="#launch-${l.id}"><span class="cd ${c.c}" data-cd="${l.id}">${c.txt}</span><span><b>${esc(l.m)}</b> · ${esc(R[l.r].n)}<small>${esc(l.p)} · ${flag(S.cc)}${esc(S.n)}${l.t?' · '+esc(fLoc(l.t)):''}</small></span><span class="pill ${l.st}" title="${esc(STATUS_TXT[l.st]||l.st)}">${l.st}</span></a></li>`}).join('');
}

/* ---------- lineup ---------- */
let rowS={};
function renderRow(){
 for(const s of Object.values(rowS))active.delete(s);rowS={};
 $('#row').innerHTML=order.map(l=>{const w=sprite(l.r).W+16,S=SITES[l.s];return `<a class="card" href="#launch-${l.id}"><canvas width="${w}" height="150" style="--w:${w}" data-row="${l.id}" aria-hidden="true"></canvas><span class="gr"><span class="rn">${esc(R[l.r].n)}</span><span class="ms">${esc(l.m)}</span><span class="cd" data-cd="${l.id}"></span>${hasFlag(S.cc)?`<span class="ctry">${flag(S.cc)}${esc(FLAGS[S.cc].n)}</span>`:''}</span></a>`}).join('');
 for(const cv of $$('[data-row]')){const l=byId[cv.dataset.row],s=mkScene(cv,l.r,'row');rowS[l.id]=s;if(l.t&&Date.now()>l.t){s.gone=true;s.ph='done';s.draw(0)}}
}
$('#all').addEventListener('click',()=>order.forEach((l,i)=>setTimeout(()=>rowS[l.id]&&rowS[l.id].launch(),i*160)));
$('#rst').addEventListener('click',()=>Object.values(rowS).forEach(s=>s.reset()));
const rowEl=$('#row'),stepW=()=>{const c=rowEl.querySelector('.card');return c?c.offsetWidth*2:200};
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
/* Watch links: a fixed list of official pages we chose and checked by hand. URLs from the
   API are never used (see the security notes at the top); anything else gets a YouTube
   search, where only the search words come from launch data, URL-encoded. */
const WATCH=[[/spacex/i,'SpaceX.com','https://www.spacex.com/launches/'],[/rocket lab/i,'Rocket Lab','https://rocketlabcorp.com/'],
 [/united launch alliance/i,'ULA on YouTube','https://www.youtube.com/unitedlaunchalliance'],[/arianespace/i,'Arianespace on YouTube','https://www.youtube.com/arianespace'],
 [/indian space research|\bisro\b/i,'ISRO on YouTube','https://www.youtube.com/@isroofficial5866'],[/\bnasa\b|national aeronautics/i,'NASA+','https://plus.nasa.gov/'],
 [/blue origin/i,'Blue Origin on YouTube','https://www.youtube.com/@blueorigin'],[/firefly/i,'Firefly on YouTube','https://www.youtube.com/@FireflySpace'],
 [/japan aerospace|\bjaxa\b|mitsubishi heavy/i,'JAXA on YouTube','https://www.youtube.com/user/jaxachannel']];
function watchLink(l){
 const w=WATCH.find(([re])=>re.test(l.p));
 if(w)return{href:w[2],txt:'▶ Watch live: '+w[1],note:'Official stream page. Opens in a new tab.'};
 return{href:'https://www.youtube.com/results?search_query='+encodeURIComponent(`${R[l.r].n} ${l.m} launch live`),txt:'▶ Find a stream on YouTube',
  note:'No official stream page on file for '+l.p+', so this searches YouTube. Streams may be unofficial.'};
}
function fillInfo(l){
 const r=R[l.r],S=SITES[l.s];
 $('#dp').textContent=l.p;$('#dm').textContent=`${r.n} · ${l.m}`;$('#df').textContent=r.fact;
 $('#dl').innerHTML=[['Launch site',`${S.n}, ${S.c}`,flag(S.cc)],['Your time',l.t?fLoc(l.t):'NET '+l.net],['UTC',l.t?fUtc(l.t):'Time not set yet'],
  ['Status',STATUS_TXT[l.st]||l.st],['Height','≈ '+r.hm+' m']].map(([a,b,pre=''])=>`<dt>${a}</dt><dd>${pre}${esc(b)}</dd>`).join('');
 const w=watchLink(l),wa=$('#watch');wa.href=w.href;wa.textContent=w.txt;$('#wnote').textContent=w.note;
}
function openDetail(l){
 cur=l;clearT();if(dS){dS.keep=false;active.delete(dS)}
 fillInfo(l);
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
 if(v=='map')spreadMarks();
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

/* ---------- holiday decorations: only from Dec 1 to Jan 6 (visitor's local date), so nothing needs removing after the season ---------- */
{
 const d=new Date();
 if(d.getMonth()==11||(d.getMonth()==0&&d.getDate()<=6)){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // C9 bulbs on a loosely draped wire around the map frame, drawn as pixel art (2 screen px per pixel) on one canvas.
  // Clip points, sag depth, bulb spacing and tilt all vary a little (seeded, so the string hangs the same way every visit).
  // Bulbs stand upright along the top and hang down along the sides and bottom. They glow steadily: no blinking.
  const wrap=$('.mapwrap'),lc=document.createElement('canvas'),PX=2,M=24;
  lc.className='xlights';lc.setAttribute('aria-hidden','true');$('#marks').before(lc);wrap.classList.add('xmas');
  const COL=[['#ff4a3d','#ffb3a8','#b3241c'],['#ffb52e','#ffe6a0','#c27a10'],['#3fe06a','#b8ffc8','#1f9a3e'],['#4a8cff','#b9d4ff','#2552b8'],['#ff7a2e','#ffc9a0','#b84a12']];
  const SPR=COL.map(([B,H,S])=>{const k=document.createElement('canvas');k.width=5;k.height=9;const g=k.getContext('2d'),C={B,H,S,k:'#2a5a32',K:'#1b3d22'};
   ['..B..','.HBB.','.HBS.','HHBBS','HBBBS','BBBSS','.BSS.','.kkk.','.KKK.'].forEach((r,y)=>[...r].forEach((ch,x)=>{if(C[ch]){g.fillStyle=C[ch];g.fillRect(x,y,1,1)}}));return k});
  const drawLights=()=>{
   const W=Math.ceil((wrap.offsetWidth+2*M)/PX),H=Math.ceil((wrap.offsetHeight+2*M)/PX);if(!wrap.offsetWidth)return;
   lc.width=W;lc.height=H;lc.style.width=W*PX+'px';lc.style.height=H*PX+'px';
   const g=lc.getContext('2d'),e=M/PX+1,bulbs=[];g.imageSmoothingEnabled=false;
   // sides: start, end, sag direction, sag depth, bulb "up" angle (0 = upright)
   const SIDES=[[[e,e],[W-1-e,e],[0,1],1.5,0],[[W-1-e,e],[W-1-e,H-1-e],[1,0],2.5,Math.PI],[[W-1-e,H-1-e],[e,H-1-e],[0,1],5,Math.PI],[[e,H-1-e],[e,e],[-1,0],2.5,Math.PI]];
   let n0=0;
   SIDES.forEach(([[x0,y0],[x1,y1],[sx,sy],D,up],si)=>{
    const len=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(len/17)),T=[0];
    for(let k=1;k<n;k++)T.push((k+(hash(k,si+9)-.5)*.5)/n);T.push(1);
    for(let k=0;k<n;k++){const t0=T[k],t1=T[k+1],d=D*(.6+.8*hash(k,si+3)),steps=Math.ceil((t1-t0)*len);
     const at=f=>{const t=t0+(t1-t0)*f,o=d*Math.sin(Math.PI*f);return[x0+(x1-x0)*t+sx*o,y0+(y1-y0)*t+sy*o]};
     g.fillStyle='#1f4226';for(let j=0;j<=steps;j++){const[x,y]=at(j/steps);g.fillRect(Math.round(x),Math.round(y),1,1)}   // wire
     const[bx,by]=at(.5+(hash(k,si+17)-.5)*.3);bulbs.push([Math.round(bx),Math.round(by),up+(hash(k,si+29)-.5)*.6,(n0+k)%COL.length])}
    n0+=n});
   for(const[x,y,an,ci]of bulbs){const cx=x+Math.round(-Math.sin(an)*5),cy=y+Math.round(-Math.cos(an)*5);   // soft glow around the glass
    for(const[r,al]of[[6,.1],[4,.16]]){g.fillStyle=COL[ci][0];g.globalAlpha=al;for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(r*r-dy*dy));g.fillRect(cx-w,cy+dy,w*2+1,1)}}}
   g.globalAlpha=1;
   for(const[x,y,an,ci]of bulbs){g.save();g.translate(x+.5,y+.5);g.rotate(-an);g.drawImage(SPR[ci],-2.5,-9);g.restore()}
  };
  if(window.ResizeObserver)new ResizeObserver(drawLights).observe(wrap);else{drawLights();addEventListener('resize',drawLights)}
  // a pixel Santa hat on the P of the title; its tip flops to the left so the rest of the word stays clear
  const hat=document.createElement('canvas'),hg=hat.getContext('2d'),HC={R:'#d42a2a',L:'#ff5a4a',D:'#9e1b1b',W:'#ffffff',G:'#cfd9e3'};
  hat.width=16;hat.height=12;hat.className='hat';hat.setAttribute('aria-hidden','true');
  ['.....RRRRR......','...RRLLRRRD.....','..RRLRRRRRRD....','.RRD.RRRRRRDD...','.RD..RLRRRRRD...','WW...RLRRRRRDD..',
   'WWW.RLRRRRRRRD..','GWW.RLRRRRRRRDD.','.G..RRRRRRRRRRD.','..WWWWWWWWWWWWWW','..WWWWWWWWWWWWWG','..GGGGGGGGGGGGGG']
   .forEach((r,y)=>[...r].forEach((ch,x)=>{if(HC[ch]){hg.fillStyle=HC[ch];hg.fillRect(x,y,1,1)}}));
  $('h1').prepend(hat);
  // a pixel snowdrift under the title, and gentle snowfall behind the header (3 screen px per snow pixel)
  const top=$('.top'),h1=$('h1'),dr=document.createElement('canvas'),dx=dr.getContext('2d'),sc=document.createElement('canvas'),sx=sc.getContext('2d');
  dr.className='drift';sc.className='snow';dr.setAttribute('aria-hidden','true');sc.setAttribute('aria-hidden','true');h1.after(dr);top.prepend(sc);
  let F=[],W=0,H=0;
  const drift=()=>{const w=dr.width=Math.max(8,Math.round(h1.offsetWidth/3));dr.height=6;dr.style.width=w*3+'px';
   for(let x=0;x<w;x++){const h=Math.max(0,Math.min(6,Math.round((3.4+Math.sin(x*.09)*1.4+Math.sin(x*.031+2)*.9)*Math.min(1,x/6,(w-1-x)/6))));   // soft rolling mound, tapered ends
    if(!h)continue;dx.fillStyle='#e4edf5';dx.fillRect(x,6-h,1,h);dx.fillStyle='#b9c9da';dx.fillRect(x,5,1,1);dx.fillStyle='#ffffff';dx.fillRect(x,6-h,1,1)}};
  const draw=()=>{sx.clearRect(0,0,W,H);for(const f of F){sx.fillStyle=f.b?'#ffffff':'rgba(214,228,242,.75)';sx.fillRect(Math.round(f.x+Math.sin(f.p)*1.2),Math.round(f.y),f.b?2:1,f.b?2:1)}};
  const size=()=>{W=sc.width=Math.ceil(top.clientWidth/3);H=sc.height=Math.ceil(top.clientHeight/3);
   F=Array.from({length:Math.min(70,Math.round(W*H/100))},()=>({x:Math.random()*W,y:Math.random()*H,v:.06+Math.random()*.16,p:Math.random()*6,b:Math.random()<.25}));
   drift();draw()};
  const fall=()=>{for(const f of F){f.y+=f.v;f.p+=.03;if(f.y>H+2){f.y=-2;f.x=Math.random()*W}}draw();requestAnimationFrame(fall)};
  size();if(!still)requestAnimationFrame(fall);
  let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(size)});
 }
}

/* ---------- data feed: cache, rate limits, fallback ---------- */
let feed={mode:'fallback',at:SNAP,note:''},loading=false,refreshT=0;
const fStamp=t=>{const d=new Date(t),same=d.toDateString()==new Date().toDateString();
 return same?d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):d.toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})};
function showFeed(){
 const el=$('#feed');if(!el)return;
 const txt={live:`Live data · updated ${fStamp(feed.at)}`,cache:`Saved live data · updated ${fStamp(feed.at)}`,
  fallback:'Offline schedule · snapshot from Nov 29, 2026'}[feed.mode]+(feed.note?` · ${feed.note}`:'');
 el.className='feed '+feed.mode;el.querySelector('span').textContent=txt;
 el.title=feed.mode=='fallback'?'Live launch data could not be loaded, so a built-in schedule is shown.':'Launch data from Launch Library 2 by The Space Devs. Refreshes every 15 minutes.';
}
function renderAll(){
 renderList();renderRow();
 if(cur){const n=byId[cur.id];if(!n)route();else if(n.r!=cur.r)openDetail(n);else{cur=n;fillInfo(n)}}
 else route();
 tick();showFeed();
}
function useData(raw,mode,at,note){
 const m=mapLaunches(raw);if(!m)return false;
 setData(m.list,m.sites);feed={mode,at,note:note||''};return true;
}
function useFallback(note){setData(FALLBACK,{...KNOWN_SITES});feed={mode:'fallback',at:SNAP,note:note||''}}
async function fetchLL2(){
 const ac=new AbortController(),to=setTimeout(()=>ac.abort(),12e3);
 try{
  const r=await fetch(API,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',headers:{Accept:'application/json'}});
  if(r.status==429){
   let s=num(r.headers.get('Retry-After'),1,86400);
   if(!s){try{const j=await r.json(),mt=/(\d+)\s*second/i.exec(String(j&&j.detail));s=mt?num(mt[1],1,86400):null}catch(e){}}
   return{limited:Math.max((s||0)*1e3,TTL)};
  }
  if(!r.ok)return{error:'HTTP '+r.status};
  if(!/json/i.test(r.headers.get('Content-Type')||''))return{error:'unexpected response'};
  const j=await r.json();
  if(!j||!Array.isArray(j.results))return{error:'unexpected response'};
  return{data:j.results.slice(0,40).map(compact)};
 }catch(e){return{error:e&&e.name=='AbortError'?'timed out':'unreachable'}}
 finally{clearTimeout(to)}
}
let nextAt=0;
/* Delay is clamped to 30 s..1 h: browsers fire timers over ~24.8 days immediately, so an unclamped value could spin. */
function schedule(at){nextAt=at;clearTimeout(refreshT);refreshT=setTimeout(load,Math.min(36e5,Math.max(30e3,at-Date.now())))}
/* Cached data from an earlier visit (any age), or null. Re-validated by mapLaunches like live data. */
function readCache(){const c=store.get()||{},at=num(c.at,0,Date.now()+6e4);return{at,data:at&&Array.isArray(c.data)?c.data:null,until:Math.min(num(c.until,0,9e15)||0,Date.now()+864e5)}}
/* Show saved data if we have it, otherwise the built-in snapshot. */
const useSaved=(c,note)=>{if(!(c.data&&useData(c.data,'cache',c.at,note)))useFallback(note)};
async function load(){
 if(loading)return;loading=true;
 try{
  const c=readCache(),now=Date.now();
  if(c.data&&now-c.at<TTL){ // fresh enough: no request (another tab may have just fetched it)
   if(feed.at!==c.at){useSaved(c);renderAll()}
   return schedule(c.at+TTL);
  }
  if(c.until>now){ // still backing off after a rate limit or failure
   useSaved(c,'live feed paused until '+fStamp(c.until));renderAll();
   return schedule(c.until);
  }
  const res=await fetchLL2(),t=Date.now();
  if(res.data&&useData(res.data,'live',t)){store.set({at:t,data:res.data});renderAll();return schedule(t+TTL)}
  const until=t+(res.limited||FAIL_WAIT);
  store.set({at:c.at,data:c.data,until});
  useSaved(c,(res.limited?'rate limited':'live feed unavailable'+(res.error?` (${res.error})`:''))+', retrying '+fStamp(until));
  renderAll();schedule(until);
 }finally{loading=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()>=nextAt-1000)load()});

/* First paint: saved data if there is any, otherwise the built-in snapshot; then go live. */
useSaved(readCache());
renderAll();setInterval(tick,250);setInterval(()=>drawNight(),6e4);
addEventListener('hashchange',route);
load();
}
