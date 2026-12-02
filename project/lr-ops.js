// Simulated operations data for Leak Radar demo screens (outcomes, review, crews, loggers, pipe history).
(function(){
  const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
  const rnd=seed=>{let x=seed||1;return()=>((x=Math.imul(x^x>>>15,2246822507)^Math.imul(x^x>>>13,3266489909),(x^=x>>>16)>>>0)/4294967296);};
  const firstSeenH={'LR-2417':6,'LR-2409':20,'LR-2421':31,'LR-2398':52,'LR-2425':12,'LR-2402':74,'LR-2430':98,'LR-2391':121,'LR-2433':140,'LR-2415':160};
  const MAT={'cast iron':'Cast iron','ductile iron':'Ductile iron','PVC':'PVC','PE':'PE','asbestos cement':'Asbestos cement'};
  function pipeHistory(lead){
    const r=rnd(hash(lead.id)), m=(lead.pipe||'').match(/(\d+) mm (.+) · (\d{4})/)||[];
    const yr=+m[3]||1960, age=2026-yr, n=Math.min(5,Math.round(age/22+r()*2));
    const types=['Circumferential crack','Joint failure','Ferrule leak','Corrosion pit','Longitudinal split'],fix=['Repair clamp','Joint replaced','Ferrule replaced','Section cut out, 1.2 m','Collar repair'];
    const ev=[];for(let i=0;i<n;i++){const y=2025-Math.floor(r()*Math.max(4,age/2)),mo=1+Math.floor(r()*12),k=Math.floor(r()*types.length);ev.push({date:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][mo-1]+' '+y,y:y*12+mo,type:types[k],fix:fix[k]});}
    ev.sort((a,b)=>b.y-a.y);
    const rate=+(n/Math.max(1,(lead.len||420)/1000)/Math.max(1,age/10)).toFixed(2);
    return {dia:m[1]||'—',mat:MAT[m[2]]||m[2]||'—',year:yr,age,length:Math.round(240+r()*520),bursts:ev,rate,trend:[...Array(10)].map((_,i)=>+(0.15+i*0.02*(age/40)+r()*0.12).toFixed(2))};
  }
  const weeks=[{w:'W44',from:'27 Oct',det:31,sent:14,conf:10,fa:4,saved:0.42},{w:'W45',from:'3 Nov',det:28,sent:13,conf:9,fa:4,saved:0.38},{w:'W46',from:'10 Nov',det:35,sent:17,conf:13,fa:4,saved:0.61},
    {w:'W47',from:'17 Nov',det:33,sent:15,conf:12,fa:3,saved:0.55},{w:'W48',from:'24 Nov',det:38,sent:19,conf:16,fa:3,saved:0.74},{w:'W49',from:'1 Dec',det:10,sent:4,conf:2,fa:0,saved:0.09,partial:true}];
  const bySource=[{k:'ACO',label:'Acoustic',sent:41,conf:31},{k:'DMA',label:'Flow & pressure',sent:36,conf:21},{k:'SAT',label:'Satellite',sent:18,conf:7},{k:'CUST',label:'Customer',sent:22,conf:15},{k:'MTR',label:'Smart meter',sent:12,conf:10}];
  const byDma=[{name:'Kennington',sent:24,conf:19,saved:0.81},{name:'Walworth',sent:21,conf:15,saved:0.62},{name:'Camberwell',sent:18,conf:12,saved:0.47},{name:'Oval',sent:15,conf:10,saved:0.39}];
  const outcomes=[
    {id:'LR-2388',date:'1 Dec',dma:'Kennington',street:'Cleaver Square',crew:'Crew 2',found:'Leak confirmed',type:'Joint failure',asset:'Main',flow:0.21,score:83},
    {id:'LR-2385',date:'1 Dec',dma:'Oval',street:'Harleyford Road',crew:'Crew 4',found:'Leak confirmed',type:'Ferrule leak',asset:'Service',flow:0.06,score:72},
    {id:'LR-2381',date:'28 Nov',dma:'Walworth',street:'Penton Place',crew:'Crew 1',found:'No leak found',type:'—',asset:'—',flow:0,score:57},
    {id:'LR-2379',date:'28 Nov',dma:'Camberwell',street:'Camberwell New Road',crew:'Crew 3',found:'Leak confirmed',type:'Circumferential crack',asset:'Main',flow:0.34,score:91},
    {id:'LR-2374',date:'27 Nov',dma:'Kennington',street:'Kennington Road',crew:'Crew 2',found:'Customer-side',type:'Supply pipe leak',asset:'Customer',flow:0.03,score:49},
    {id:'LR-2370',date:'27 Nov',dma:'Oval',street:'Clapham Road',crew:'Crew 5',found:'Leak confirmed',type:'Corrosion pit',asset:'Main',flow:0.12,score:78},
    {id:'LR-2366',date:'26 Nov',dma:'Walworth',street:'Manor Place',crew:'Crew 1',found:'Leak confirmed',type:'Stop tap leak',asset:'Fitting',flow:0.04,score:64},
    {id:'LR-2361',date:'25 Nov',dma:'Camberwell',street:'Wyndham Road',crew:'Crew 3',found:'No leak found',type:'—',asset:'—',flow:0,score:52}];
  const crews=[
    {id:'Crew 1',lead:'M. Patel',size:3,van:'LV-31',status:'On site',job:'LR-2366 follow-up',street:'Manor Place',eta:'—',permit:'Granted',skills:['Excavation','Mains']},
    {id:'Crew 2',lead:'S. Hughes',size:2,van:'LV-18',status:'Travelling',job:'LR-2417',street:'Kennington Lane',eta:'09:42',permit:'Pending',skills:['Leak location','Acoustic']},
    {id:'Crew 3',lead:'R. Adeyemi',size:3,van:'LV-07',status:'Available',job:'—',street:'Depot · Camberwell',eta:'—',permit:'—',skills:['Excavation','Mains','Traffic mgmt']},
    {id:'Crew 4',lead:'L. Brennan',size:2,van:'LV-22',status:'On site',job:'LR-2385 reinstatement',street:'Harleyford Road',eta:'—',permit:'Granted',skills:['Services','Meters']},
    {id:'Crew 5',lead:'K. Nowak',size:2,van:'LV-14',status:'Available',job:'—',street:'Oval',eta:'—',permit:'—',skills:['Leak location','Correlator']}];
  function loggers(){
    const r=rnd(77),out=[];const ST=['Healthy','Healthy','Healthy','Healthy','Healthy','Low battery','Stale data','Offline'];
    for(let i=0;i<28;i++){const t=i%3===2?'Pressure':'Acoustic',id=(t==='Acoustic'?'AL-0':'PL-0')+(300+i*2+Math.floor(r()*2)),st=ST[Math.floor(r()*ST.length)];
      const bat=st==='Low battery'?Math.round(6+r()*10):Math.round(38+r()*60),last=st==='Offline'?Math.round(30+r()*40)+' h':st==='Stale data'?Math.round(6+r()*14)+' h':Math.round(2+r()*13)+' min';
      out.push({id,t,dma:['Kennington','Walworth','Camberwell','Oval'][i%4],st,bat,last,fixed:r()>.4,sig:st==='Offline'?0:Math.round(1+r()*3)});}
    return out;
  }
  const phone=i=>'020 7946 0'+String(120+i*37).slice(-3);
  window.LROps={firstSeenH,pipeHistory,weeks,bySource,byDma,outcomes,crews,loggers:loggers(),phone};
})();
