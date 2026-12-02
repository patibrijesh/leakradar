// @ts-nocheck -- verbatim port of the prototype's lr-data.js network generator; the public shape is typed in ./types.
// Kennington, London. Streets/buildings: OpenStreetMap via OpenFreeMap. Pipes, DMAs, loggers, leads: simulated on the real street network.
// The simulated network is generated at runtime from the real OSM street geometry in the OpenFreeMap tiles,
// so `LRData.ready` must resolve before pipes/loggers/assets/isolation plans are populated.
import maplibregl from 'maplibre-gl';
import type { LRDataset } from './types';

function makeData(): LRDataset {

  const O=[-0.1090,51.4855], K=111320*Math.cos(O[1]*Math.PI/180);
  const ll=(x,y)=>[O[0]+x/K,O[1]+y/111320];
  const toM=([lng,lat])=>[(lng-O[0])*K,(lat-O[1])*111320];
  const X0=-1000,X1=1000,Y0=-760,Y1=760,S=12,GW=Math.ceil((X1-X0)/S),GH=Math.ceil((Y1-Y0)/S);
  let s=11; const rnd=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
  const STYLE='https://tiles.openfreemap.org/styles/positron';
  const DMAS=[{id:'DMA-04',name:'Kennington',seed:[-480,330]},{id:'DMA-07',name:'Walworth',seed:[480,330]},{id:'DMA-11',name:'Camberwell',seed:[480,-360]},{id:'DMA-12',name:'Oval',seed:[-480,-360]}];
  const L=[
    {id:'LR-2417',score:87,d:0,src:['ACO','DMA','SAT'],reason:'Acoustic leak noise and a pressure drop on the same 150 mm main, inside a satellite area flag.',pipe:'150 mm cast iron · 1934',logger:'AL-0318 · 84 m along pipe',ev:[['ACO','Leak noise 3 nights running, 412 Hz, AL-0318',34],['DMA','Pressure down 0.42 m at PL-0322 since 28 Nov',27],['NET','Cast iron, 1934, two repairs within 120 m',14],['SAT','Sentinel-1 area flag, 30 m, overlaps pipe',12]],sim:[0.65,0.50,0.36,0.42],fit:'Consistent',burst:'High'},
    {id:'LR-2409',score:81,d:2,src:['ACO','DMA'],reason:'Two loggers 140 m apart both hear the leak; night flow up 2.1 l/s.',pipe:'125 mm ductile iron · 1968',logger:'AL-0341 · 62 m along pipe',ev:[['ACO','Correlated noise between AL-0341 and AL-0344',36],['DMA','Night flow +2.1 l/s above 30-day baseline',29],['NET','Upstream of pressure-reducing valve PRV-07',16]],sim:[0.58,0.44,0.31,0.40],fit:'Consistent',burst:'Medium'},
    {id:'LR-2421',score:74,d:1,src:['DMA','CUST','MTR'],reason:'Pressure drop at PL-0356 and two low-pressure contacts on the same street.',pipe:'100 mm PVC · 1987',logger:'PL-0356 · 40 m along pipe',ev:[['DMA','Pressure down 0.31 m at PL-0356',30],['CUST','2 low-pressure contacts, 1 Dec',22],['MTR','6 smart meters on the street show no continuous night use',12],['NET','Shallow main under bus route',22]],sim:[0.41,0.33,0.27,0.31],fit:'Partly',burst:'Medium'},
    {id:'LR-2398',score:69,d:3,src:['ACO'],reason:'Persistent noise at AL-0309. No pressure evidence yet.',pipe:'150 mm cast iron · 1951',logger:'AL-0309 · 18 m along pipe',ev:[['ACO','Leak noise 5 of last 7 nights, AL-0309',41],['NET','Three bursts on this main since 2019',28]],sim:[0.48,0.37,0.30,0.29],fit:'Not tested',burst:'High'},
    {id:'LR-2425',score:63,d:0,src:['SAT','CUST','MTR'],reason:'Satellite area flag with a customer report of water in the road.',pipe:'100 mm PE · 2004',logger:'AL-0302 · 210 m along pipe',ev:[['CUST','Water running in road, reported 07:52',27],['SAT','Sentinel-1 area flag, 30 m',18],['NET','Service connections cluster, 14 properties',18],['MTR','2 smart meters on the cluster flat overnight',9]],sim:[0.30,0.24,0.21,0.0],fit:'No sensor',burst:'Low'},
    {id:'LR-2402',score:58,d:2,src:['DMA'],reason:'Night-flow rise in the DMA without a located signal.',pipe:'180 mm PE · 2011',logger:'PL-0362 · 150 m along pipe',ev:[['DMA','Night flow +1.4 l/s, no located signal',33],['NET','DMA boundary valve recently operated',25]],sim:[0.35,0.29,0.25,0.22],fit:'Partly',burst:'Low'},
    {id:'LR-2430',score:51,d:1,src:['SAT'],reason:'Satellite-only flag after 11 mm rainfall. Drainage is a likely cause.',pipe:'125 mm asbestos cement · 1962',logger:'AL-0371 · 260 m along pipe',ev:[['SAT','Sentinel-1 change, 11 mm rain in prior 48 h',22],['NET','Asbestos cement, 1962',29]],sim:[0.38,0.30,0.26,0.0],fit:'No sensor',burst:'Medium'},
    {id:'LR-2391',score:47,d:3,src:['CUST','MTR'],reason:'Customer contact plus continuous night use at one smart meter. Likely a customer-side supply pipe leak.',pipe:'100 mm PVC · 1979',logger:'PL-0327 · 95 m along pipe',ev:[['MTR','Smart meter: 0.4 l/h continuous night use since 27 Nov',24],['CUST','1 low-pressure contact, 30 Nov',21],['NET','Private supply pipe likely, shared service',26]],sim:[0.22,0.18,0.16,0.05],fit:'Unlikely',burst:'Low'},
    {id:'LR-2433',score:42,d:2,src:['SAT'],reason:'Satellite-only flag over a construction site.',pipe:'150 mm ductile iron · 1974',logger:'AL-0352 · 120 m along pipe',ev:[['SAT','Sentinel-1 change over active works',17],['NET','Ductile iron, no repair history',25]],sim:[0.40,0.31,0.27,0.0],fit:'No sensor',burst:'Low'},
    {id:'LR-2415',score:38,d:3,src:['ACO'],reason:'Intermittent noise that follows the traffic pattern.',pipe:'125 mm PE · 1998',logger:'AL-0306 · 30 m along pipe',ev:[['ACO','Noise 06:00–19:00 only, matches traffic',20],['NET','PE main, low burst history',18]],sim:[0.33,0.27,0.24,0.03],fit:'Unlikely',burst:'Low'}
  ];
  L.forEach((l,i)=>{const sd=DMAS[l.d].seed;l.xy=[sd[0]+(rnd()-.5)*300,sd[1]+(rnd()-.5)*260];l.c=ll(...l.xy);l.dma=DMAS[l.d].name;l.street='';});
  const fc=a=>({type:'FeatureCollection',features:a});
  const empty=fc([]);
  const D={center:ll(0,0),ll,toM,style:STYLE,synthetic:false,streets:empty,leads:L,dmaList:DMAS.map(d=>({name:d.name,cx:d.seed[0],cy:d.seed[1]})),
    pipes:empty,pipePolys:empty,dmas:empty,dmaEdges:empty,loggers:empty,assets:empty,services:empty,taps:empty,pma:empty,critical:empty,
    area:fc([{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[[ll(X0,Y0),ll(X1,Y0),ll(X1,Y1),ll(X0,Y1),ll(X0,Y0)]]}}])};

  function circle(xy,r,n=36){const c=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;c.push(ll(xy[0]+r*Math.cos(a),xy[1]+r*Math.sin(a)));}return [c];}
  function hex(x,y,r){const c=[];for(let i=0;i<=6;i++){const a=Math.PI/6+i*Math.PI/3;c.push(ll(x+r*Math.cos(a),y+r*Math.sin(a)));}return [c];}
  D.circle=circle;
  D.pressureCells=l=>{const f=[],[cx,cy]=l.xy,R=380,r=15,dx=r*Math.sqrt(3)*1.04,dy=r*1.5*1.04,amp=l.sim[0]-l.sim[2];
    for(let row=-Math.ceil(R/dy);row<=Math.ceil(R/dy);row++)for(let col=-Math.ceil(R/dx)-1;col<=Math.ceil(R/dx)+1;col++){
      const x=col*dx+(row&1?dx/2:0),y=row*dy,d=Math.hypot(x,y);if(d>R)continue;
      const v=l.sim[2]*(1-d/R*.35)+amp*Math.exp(-d/110);
      f.push({type:'Feature',properties:{v:+v.toFixed(3)},geometry:{type:'Polygon',coordinates:hex(cx+x,cy+y,r*.9)}});}
    return fc(f);};
  D.leadPts=()=>fc(L.map(l=>({type:'Feature',properties:{id:l.id,score:l.score},geometry:{type:'Point',coordinates:l.c}})));
  D.leadCols=()=>fc(L.map(l=>({type:'Feature',properties:{id:l.id,score:l.score},geometry:{type:'Polygon',coordinates:circle(l.xy,7,16)}})));
  D.satFlags=()=>fc(L.filter(l=>l.src.includes('SAT')).map(l=>({type:'Feature',properties:{id:l.id},geometry:{type:'Polygon',coordinates:circle([l.xy[0]+8,l.xy[1]-6],30)}})));

  function build(roads,names){
    const inB=([x,y])=>x>=X0&&x<=X1&&y>=Y0&&y<=Y1;
    const lines=[];
    roads.forEach(f=>{const cl=f.properties.class;if(!/^(trunk|primary|secondary|tertiary|minor|rail)$/.test(cl))return;
      const g=f.geometry,parts=g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[];
      parts.forEach(p=>{let cur=[];p.map(toM).forEach(q=>{if(inB(q))cur.push(q);else{if(cur.length>1)lines.push({cl,pts:cur});cur=[];}});if(cur.length>1)lines.push({cl,pts:cur});});});
    const seen=new Set(),uniq=lines.filter(l=>{const k=l.cl+l.pts.map(p=>p[0].toFixed(0)+','+p[1].toFixed(0)).join(';');if(seen.has(k))return false;seen.add(k);return true;});
    const isBar=cl=>/^(trunk|primary|secondary|rail)$/.test(cl), isMain=cl=>/^(trunk|primary|secondary)$/.test(cl);
    const grid=new Int16Array(GW*GH).fill(-1), BAR=-2;
    const gi=(x,y)=>{const i=Math.floor((x-X0)/S),j=Math.floor((y-Y0)/S);return i<0||j<0||i>=GW||j>=GH?-1:j*GW+i;};
    const walk=(pts,step,fn)=>{for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let t=0;t<n;t++)fn(a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n,b[0]-a[0],b[1]-a[1]);}};
    uniq.filter(l=>isBar(l.cl)).forEach(l=>walk(l.pts,3,(x,y)=>{const i=gi(x,y);if(i>=0)grid[i]=BAR;}));
    // pockets bounded by main roads and railways
    const comp=new Int32Array(GW*GH).fill(-1),pockets=[];
    for(let st=0;st<GW*GH;st++){if(grid[st]===BAR||comp[st]>=0)continue;const id=pockets.length,q=[st];comp[st]=id;let n=0,sx=0,sy=0,edge=false;
      while(q.length){const c=q.pop(),i=c%GW,j=(c/GW)|0;n++;sx+=i;sy+=j;if(i===0||j===0||i===GW-1||j===GH-1)edge=true;
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=GW||jj>=GH)return;const k=jj*GW+ii;if(grid[k]!==BAR&&comp[k]<0){comp[k]=id;q.push(k);}});}
      pockets.push({n,cx:X0+(sx/n+.5)*S,cy:Y0+(sy/n+.5)*S,edge});}
    const inner=pockets.reduce((a,p)=>a+(p.edge?0:p.n),0), useEdge=inner<GW*GH*.35;
    const plab=pockets.map(p=>{if((p.edge&&!useEdge)||p.n<12)return -1;let best=0,bd=1e12;DMAS.forEach((d,k)=>{const dd=(p.cx-d.seed[0])**2+(p.cy-d.seed[1])**2;if(dd<bd){bd=dd;best=k;}});return best;});
    const lab=new Int8Array(GW*GH);for(let k=0;k<GW*GH;k++)lab[k]=grid[k]===BAR?-2:(comp[k]>=0?plab[comp[k]]:-1);
    for(let pass=0;pass<3;pass++){const nx=lab.slice();for(let k=0;k<GW*GH;k++){if(lab[k]!==-2)continue;const i=k%GW,j=(k/GW)|0,cnt=[0,0,0,0];
        for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=GW||jj>=GH)continue;const v=lab[jj*GW+ii];if(v>=0)cnt[v]++;}
        const m=Math.max(...cnt);if(m>0)nx[k]=cnt.indexOf(m);}lab.set(nx);}
    for(let k=0;k<GW*GH;k++)if(lab[k]===-2)lab[k]=-1;
    const labAt=(x,y)=>{const i=gi(x,y);return i<0?-1:lab[i];};
    // fills as row runs
    const fills=[];
    for(let j=0;j<GH;j++){let i=0;while(i<GW){const v=lab[j*GW+i];let e=i;while(e+1<GW&&lab[j*GW+e+1]===v)e++;
      if(v>=0){const x0=X0+i*S,x1=X0+(e+1)*S,y0=Y0+j*S,y1=y0+S;fills.push({type:'Feature',properties:{id:DMAS[v].id,name:DMAS[v].name},geometry:{type:'Polygon',coordinates:[[ll(x0,y0),ll(x1,y0),ll(x1,y1+.4),ll(x0,y1+.4),ll(x0,y0)]]}});}i=e+1;}}
    // boundaries along the real barrier roads
    const edges=[];
    uniq.filter(l=>isBar(l.cl)).forEach(l=>{let cur=[];walk(l.pts,6,(x,y,dx,dy)=>{const L_=Math.hypot(dx,dy)||1,nx=-dy/L_*20,ny=dx/L_*20,a=labAt(x+nx,y+ny),b=labAt(x-nx,y-ny);
        if(a!==b)cur.push(ll(x,y));else{if(cur.length>1)edges.push(cur);cur=[];}});if(cur.length>1)edges.push(cur);});
    // pipes
    const mats=['Cast iron','Ductile iron','PE','PVC','Asbestos cement'];let pid=1;const pipes=[],polys=[],samples=[];
    uniq.filter(l=>l.cl!=='rail').forEach(l=>{const main=isMain(l.cl)?1:0,len=l.pts.reduce((a,p,k)=>k?a+Math.hypot(p[0]-l.pts[k-1][0],p[1]-l.pts[k-1][1]):0,0);
      const props={id:'P-'+String(pid++).padStart(4,'0'),dia:main?450:[100,125,150,180][Math.floor(rnd()*4)],mat:main?'Cast iron':mats[Math.floor(rnd()*5)],yr:main?1931:1925+Math.floor(rnd()*90),main,len:Math.round(len)};
      pipes.push({type:'Feature',properties:props,geometry:{type:'LineString',coordinates:l.pts.map(p=>ll(...p))}});
      const w=main?3:1.6,A=[],B=[];l.pts.forEach((p,k)=>{const q=l.pts[Math.min(k+1,l.pts.length-1)],r=l.pts[Math.max(k-1,0)],dx=q[0]-r[0],dy=q[1]-r[1],n=Math.hypot(dx,dy)||1;A.push(ll(p[0]-dy/n*w,p[1]+dx/n*w));B.push(ll(p[0]+dy/n*w,p[1]-dx/n*w));});
      polys.push({type:'Feature',properties:props,geometry:{type:'Polygon',coordinates:[[...A,...B.reverse(),A[0]]]}});
      if(!main)walk(l.pts,6,(x,y)=>samples.push([x,y]));});
    // loggers every ~120 m of minor main inside a DMA
    const loggers=[];let lid=301,acc=0;
    samples.forEach(([x,y])=>{acc+=6;if(acc<230)return;const v=labAt(x,y);if(v<0)return;acc=rnd()*30;const t=rnd()<.7?'Acoustic':'Pressure';
      loggers.push({type:'Feature',properties:{id:(t==='Acoustic'?'AL-':'PL-')+String(lid++).padStart(4,'0'),t},geometry:{type:'Point',coordinates:ll(x,y)}});});
    // snap leads onto real streets inside their DMA
    const used=[];
    L.forEach(l=>{let best=null,bd=1e12;samples.forEach(p=>{if(labAt(p[0],p[1])!==l.d)return;if(used.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1])<90))return;
      const dd=(p[0]-l.xy[0])**2+(p[1]-l.xy[1])**2;if(dd<bd){bd=dd;best=p;}});
      if(best){l.xy=[best[0],best[1]];l.c=ll(...l.xy);used.push(best);}
      const v=labAt(...l.xy);if(v>=0){l.d=v;l.dma=DMAS[v].name;}});
    // nearest real street names
    const nm=[];names.forEach(f=>{const n=f.properties.name;if(!n)return;const g=f.geometry,parts=g.type==='LineString'?[g.coordinates]:g.type==='MultiLineString'?g.coordinates:[];parts.forEach(p=>p.forEach(c=>nm.push([toM(c),n])));});
    L.forEach(l=>{let bd=1e12,b='';nm.forEach(([p,n])=>{const dd=(p[0]-l.xy[0])**2+(p[1]-l.xy[1])**2;if(dd<bd){bd=dd;b=n;}});l.street=bd<150*150?b:'Service road';});
    // DMA label anchors
    D.dmaList=DMAS.map((d,k)=>{let n=0,sx=0,sy=0;for(let q=0;q<GW*GH;q++)if(lab[q]===k){n++;sx+=q%GW;sy+=(q/GW)|0;}
      return {name:d.name,cx:n?X0+(sx/n+.5)*S:d.seed[0],cy:n?Y0+(sy/n+.5)*S:d.seed[1]};});
    // network assets (simulated, placed on the real street/boundary geometry)
    const assets=[],near=(arr,t)=>{let b=null,bd=1e12;arr.forEach(p=>{const d=(p[0]-t[0])**2+(p[1]-t[1])**2;if(d<bd){bd=d;b=p;}});return b;};
    const A=(t,id,label,xy,info)=>{if(xy)assets.push({type:'Feature',properties:{t,id,label,info},geometry:{type:'Point',coordinates:ll(...xy)}});};
    const ePts=[];edges.forEach(e=>e.forEach(c=>ePts.push(toM(c))));
    const mPts=[];pipes.forEach(f=>{if(f.properties.main)f.geometry.coordinates.forEach(c=>mPts.push(toM(c)));});
    const usedA=[];
    D.dmaList.forEach((d,k)=>{const e=near(ePts.filter(p=>!usedA.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1])<250)),[d.cx,d.cy]);if(!e)return;usedA.push(e);
      const n=String(k+1).padStart(2,'0'),dx=d.cx-e[0],dy=d.cy-e[1],L_=Math.hypot(dx,dy)||1;
      A('prv','PRV-'+n,'PRV-'+n,e,'Pressure-reducing valve · DMA '+d.name+' inlet');
      A('meter','DM-'+n,'',[e[0]+dx/L_*28,e[1]+dy/L_*28],'District meter · DMA '+d.name);});
    let bv=1;ePts.forEach((p,i)=>{if(i%55!==20)return;if(usedA.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1])<120))return;A('valve','BV-'+String(bv++).padStart(3,'0'),'',p,'Boundary valve · closed');});
    A('ps','PS-01','Booster PS-01',near(mPts,[-750,520]),'Booster pumping station · 2 duty, 1 standby');
    A('ps','PS-02','Booster PS-02',near(mPts,[760,-480]),'Booster pumping station · 1 duty, 1 standby');
    const sr=near(mPts,[880,620]);if(sr)A('sr','SR-01','Service reservoir SR-01',[sr[0]-40,sr[1]-30],'Service reservoir · 18 Ml');
    let hy=1;samples.forEach((p,i)=>{if(i%34!==7||labAt(p[0],p[1])<0)return;A('hyd','H-'+String(hy++).padStart(4,'0'),'',p,'Fire hydrant');});
    // line (sluice) valves, air valves, washouts
    let sv=1,av=1,wo=1;const svPts=[];
    uniq.filter(l=>l.cl!=='rail').forEach(l=>{let acc=120;walk(l.pts,6,(x,y)=>{acc+=6;if(acc<170)return;if(svPts.some(p=>Math.hypot(p[0]-x,p[1]-y)<70))return;acc=0;svPts.push([x,y]);
      A('sv','SV-'+String(sv++).padStart(4,'0'),'',[x,y],'Sluice valve · normally open');});});
    uniq.filter(l=>isMain(l.cl)).forEach(l=>{let acc=200;walk(l.pts,6,(x,y)=>{acc+=6;if(acc<420)return;acc=0;A('air','AV-'+String(av++).padStart(3,'0'),'',[x,y],'Air valve · double orifice');});});
    uniq.filter(l=>!isMain(l.cl)&&l.cl!=='rail').forEach((l,i)=>{if(i%3)return;const p=l.pts[l.pts.length-1];if(labAt(p[0],p[1])<0)return;A('wo','WO-'+String(wo++).padStart(3,'0'),'',p,'Washout · flush point');});
    // service connections, stop taps, customer meters
    const svc=[],taps=[];let k2=0;
    uniq.filter(l=>!isMain(l.cl)&&l.cl!=='rail').forEach(l=>walk(l.pts,6,(x,y,dx,dy)=>{if((k2++)%4)return;if(labAt(x,y)<0)return;
      const n=Math.hypot(dx,dy)||1,sd=(k2>>2)%2?1:-1,ex=x-dy/n*sd*11,ey=y+dx/n*sd*11,no=String(taps.length+1).padStart(5,'0');
      svc.push({type:'Feature',properties:{id:'SC-'+no},geometry:{type:'LineString',coordinates:[ll(x,y),ll(ex,ey)]}});
      taps.push({xy:[ex,ey],p:{id:'ST-'+no,smart:rnd()<.42?1:0,nf:0}});}));
    const l91=L.find(l=>l.id==='LR-2391');if(l91&&taps.length){let b=taps[0],bd=1e12;taps.forEach(t=>{const dd=(t.xy[0]-l91.xy[0])**2+(t.xy[1]-l91.xy[1])**2;if(dd<bd){bd=dd;b=t;}});b.p.smart=1;b.p.nf=1;}
    // pressure-managed area: Kennington + Oval DMAs fed through one PRV
    const P=new Set([0,3]),pmaE=[];
    uniq.filter(l=>isBar(l.cl)).forEach(l=>{let cur=[];walk(l.pts,6,(x,y,dx,dy)=>{const L_=Math.hypot(dx,dy)||1,nx=-dy/L_*20,ny=dx/L_*20,a=labAt(x+nx,y+ny),b=labAt(x-nx,y-ny);
      if(a>=0&&b>=0&&P.has(a)!==P.has(b))cur.push(ll(x,y));else{if(cur.length>1)pmaE.push(cur);cur=[];}});if(cur.length>1)pmaE.push(cur);});
    // critical customers (simulated)
    const CC=[['D','Dialysis patient','LR-2417',[34,22]],['H','Hospital outpatients','LR-2409',[55,-30]],['C','Care home','LR-2398',[-40,30]],['S','Primary school','LR-2421',[45,35]],['D','Dialysis patient','LR-2402',[-30,-28]],['C','Care home','LR-2430',[40,-40]]];
    const crit=[];CC.forEach(([t,label,lid,o],i)=>{const l=L.find(x=>x.id===lid);if(!l)return;const xy=[l.xy[0]+o[0],l.xy[1]+o[1]];crit.push({t,label,xy,id:'CC-'+String(i+1).padStart(2,'0')});});
    // isolation plan per lead
    const svList=assets.filter(f=>f.properties.t==='sv').map(f=>({id:f.properties.id,xy:toM(f.geometry.coordinates),c:f.geometry.coordinates}));
    L.forEach(l=>{const q=[null,null,null,null];svList.forEach(v=>{const dx=v.xy[0]-l.xy[0],dy=v.xy[1]-l.xy[1],dd=Math.hypot(dx,dy);if(dd<20||dd>320)return;const k=(dx>=0?0:1)+(dy>=0?0:2);if(!q[k]||dd<q[k].d)q[k]={...v,d:dd};});
      const vs=q.filter(Boolean).sort((a,b)=>a.d-b.d),r=Math.min(Math.max((vs.length?vs[vs.length-1].d:150)*.75,90),220);
      const inR=xy=>Math.hypot(xy[0]-l.xy[0],xy[1]-l.xy[1])<=r,tp=taps.filter(t=>inR(t.xy));
      l.iso={r:Math.round(r),valves:vs.map(v=>({id:v.id,d:Math.round(v.d),c:v.c})),props:tp.length,smart:tp.filter(t=>t.p.smart).length,critical:crit.filter(c=>inR(c.xy)).map(c=>({t:c.t,label:c.label,id:c.id})),
        zone:fc([{type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:circle(l.xy,r,48)}}]),
        pts:fc(vs.map(v=>({type:'Feature',properties:{id:v.id},geometry:{type:'Point',coordinates:v.c}})))};});
    Object.assign(D,{services:fc(svc),taps:fc(taps.map(t=>({type:'Feature',properties:t.p,geometry:{type:'Point',coordinates:ll(...t.xy)}}))),
      pma:fc(pmaE.map(e=>({type:'Feature',properties:{name:'PMA-01 · Kennington & Oval'},geometry:{type:'LineString',coordinates:e}}))),
      critical:fc(crit.map(c=>({type:'Feature',properties:{t:c.t,label:c.label,id:c.id},geometry:{type:'Point',coordinates:ll(...c.xy)}})))});
    D.assets=fc(assets);
    Object.assign(D,{pipes:fc(pipes),pipePolys:fc(polys),dmas:fc(fills),dmaEdges:fc(edges.map(e=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:e}}))),loggers:fc(loggers)});
  }

  // ── OFFLINE FALLBACK (synthetic streets) ─────────────────────────────────────────────────────
  // Used ONLY when the OSM tiles yield no streets (tiles blocked / offline demo). Builds a deterministic,
  // irregular street grid around Kennington: two crossing main roads that split the four DMAs, two
  // through roads and a skewed grid of minor streets per quadrant, named after real local streets.
  // When real tiles load, the OSM-derived network is used unchanged and this function never runs.
  function syntheticStreets(){
    let z=20251202;const r=()=>{z=(z*48271)%2147483647;return (z-1)/2147483646;};
    const roads=[],names=[];
    const add=(cl,name,pts)=>{if(pts.length<2)return;const g={type:'LineString',coordinates:pts.map(p=>ll(p[0],p[1]))};
      roads.push({type:'Feature',properties:{class:cl},geometry:g});if(name)names.push({type:'Feature',properties:{name},geometry:g});};
    const ax=y=>15+38*Math.sin(y/410+.6), by=x=>-25+32*Math.sin(x/360+1.1);
    const A=[],B=[];for(let y=Y0-20;y<=Y1+20;y+=20)A.push([ax(y),y]);for(let x=X0-20;x<=X1+20;x+=20)B.push([x,by(x)]);
    add('primary','Kennington Park Road',A.filter(p=>p[1]>=0));add('primary','Camberwell New Road',A.filter(p=>p[1]<=0));
    add('primary','Kennington Lane',B.filter(p=>p[0]<=0));add('primary','Walworth Road',B.filter(p=>p[0]>=0));
    const quad=(x,y)=>(x>=ax(y)?1:0)+(y>=by(x)?0:2); // 0 NW,1 NE,2 SW,3 SE
    const N=['Cleaver Square','Penton Place','Manor Place','Wyndham Road','Braganza Street','Methley Street','Ravensdon Street','Bowden Street','Radcot Street','Opal Street','Doddington Grove','Delverton Road','Hillingdon Street','Fentiman Road','Meadow Road','Ashmole Street','Bolton Crescent','Comber Grove','Lorrimore Road','Sutherland Walk','Penrose Street','Westcott Road','Faunce Street','Aldred Road','Kennings Way','Crampton Street','Chapter Road','Liverpool Grove','Carter Street','Councillor Street','Vassall Road','Foxley Road','Brixton Road','Clapham Road','Harleyford Road','Durham Street','Glasshouse Walk','Black Prince Road','Cottington Street','Wansey Street'];
    let ni=0;const nm=()=>N[(ni++)%N.length];
    const Q=[{q:0,th:.21,cx:-500,cy:380},{q:1,th:-.14,cx:500,cy:380},{q:2,th:-.26,cx:-500,cy:-390},{q:3,th:.33,cx:500,cy:-390}];
    const clipAdd=(cl,pts,q)=>{let cur=[];const flush=()=>{if(cur.length>2)add(cl,nm(),cur);cur=[];};
      pts.forEach(([x,y])=>{if(x<X0-10||x>X1+10||y<Y0-10||y>Y1+10||quad(x,y)!==q)flush();else cur.push([x,y]);});flush();};
    Q.forEach(({q,th,cx,cy})=>{
      // long streets (family 1), each with its own slight angle and wobble
      const ux=Math.cos(th),uy=Math.sin(th),nx=-uy,ny=ux,lines=[];
      for(let off=-700+r()*40;off<=700;off+=85+r()*70){const da=(r()-.5)*.09,c=Math.cos(th+da),sn=Math.sin(th+da),ph=r()*6,amp=4+r()*10;
        lines.push(t=>[cx+nx*off+c*t+nx*Math.sin(t/230+ph)*amp,cy+ny*off+sn*t+ny*Math.sin(t/230+ph)*amp]);}
      lines.forEach(f=>{const pts=[];const t0=r()<.2?-200-r()*500:-1300,t1=r()<.2?200+r()*500:1300;for(let t=t0;t<=t1;t+=10)pts.push(f(t));clipAdd(r()<.1?'tertiary':'minor',pts,q);});
      // staggered cross streets between neighbouring long streets (T-junctions, uneven blocks)
      for(let k=0;k<lines.length-1;k++){const f=lines[k],g=lines[k+1];
        for(let t=-1300+r()*120;t<=1300;t+=75+r()*110){if(r()<.18)continue;const sk=(r()-.5)*40,a=f(t),bq=g(t+sk),pts=[];
          for(let i=0;i<=8;i++){const w=i/8;pts.push([a[0]+(bq[0]-a[0])*w,a[1]+(bq[1]-a[1])*w]);}clipAdd('minor',pts,q);}}
    });
    return {roads,names};
  }

  D.ready=new Promise(res=>{
    const go=()=>{
      const el=document.createElement('div');el.style.cssText='position:fixed;left:-3000px;top:0;width:900px;height:700px;pointer-events:none;visibility:hidden';document.body.appendChild(el);
      let done=false;const fin=m=>{if(done)return;done=true;try{
          let roads=[],names=[];
          try{if(m){roads=m.querySourceFeatures('openmaptiles',{sourceLayer:'transportation'});names=m.querySourceFeatures('openmaptiles',{sourceLayer:'transportation_name'});}}catch(e){roads=[];}
          if(!roads.some(f=>/^(trunk|primary|secondary|tertiary|minor)$/.test(f.properties&&f.properties.class))){
            const syn=syntheticStreets();roads=syn.roads;names=syn.names;D.synthetic=true;D.streets=fc(syn.roads);
            console.info('[LRData] OSM street tiles unavailable: using the synthetic offline street grid.');}
          build(roads,names);}catch(e){console.warn('network build failed',e);}
        try{m&&m.remove();}catch(e){}el.remove();res(D);};
      try{const m=new maplibregl.Map({container:el,style:STYLE,bounds:[ll(X0,Y0),ll(X1,Y1)],attributionControl:false,interactive:false});
        m.once('idle',()=>fin(m));setTimeout(()=>fin(m),15000);}catch(e){fin(null);}};
    go();});
  

  return D;
}

export const LRData: LRDataset = makeData();
