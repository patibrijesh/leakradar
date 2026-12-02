// @ts-nocheck -- verbatim port of the prototype's lr-map.js map/twin controller; the public API is typed in ./types.
// Map/twin controller for Leak Radar. Base map: OpenStreetMap via OpenFreeMap (positron).
import maplibregl from 'maplibre-gl';
import { LRData } from './lrData';
import type { MapController, MapOptions } from './types';

  const COL={main:'#1d4ed8',pipe:'#3b82f6',hi:'#dc2626',med:'#f59e0b',lo:'#94a3b8',sat:'#7c3aed',ink:'#0f172a'};
  const scoreColor=['step',['get','score'],COL.lo,55,COL.med,75,COL.hi];
  const GROUPS={pipes:['pipes'],loggers:['loggers'],dma:['dma-fill','dma-line'],sat:['sat-fill','sat-line'],sim:['pressure'],buildings:['buildings'],assets:['assets-minor','assets-major'],valves:['assets-valves'],services:['services','meters'],pma:['pma-line','pma-label'],critical:['critical'],iso:['iso-fill','iso-line','iso-valves','iso-labels']};
  function icon(t){const s=40,c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.lineJoin='round';
    const txt=(ch,col)=>{g.fillStyle=col;g.font='700 17px IBM Plex Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,s/2,s/2+1);};
    if(t==='ps'){g.fillStyle='#1e3a8a';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.roundRect(4,4,32,32,6);g.fill();g.stroke();txt('P','#fff');}
    else if(t==='sr'){g.fillStyle='#0369a1';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(20,20,16,0,7);g.fill();g.stroke();txt('R','#fff');}
    else if(t==='prv'){g.fillStyle='#0f172a';g.strokeStyle='#fff';g.lineWidth=3.5;g.beginPath();g.moveTo(20,3);g.lineTo(37,20);g.lineTo(20,37);g.lineTo(3,20);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(20,20,4.5,0,7);g.fill();}
    else if(t==='meter'){g.fillStyle='#fff';g.strokeStyle='#1e3a8a';g.lineWidth=3.5;g.beginPath();g.arc(20,20,13,0,7);g.fill();g.stroke();txt('M','#1e3a8a');}
    else if(t==='valve'){g.fillStyle='#1e3a8a';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(6,10);g.lineTo(20,20);g.lineTo(6,30);g.closePath();g.moveTo(34,10);g.lineTo(20,20);g.lineTo(34,30);g.closePath();g.stroke();g.fill();}
    else if(t==='sv'){g.fillStyle='#fff';g.strokeStyle='#1e3a8a';g.lineWidth=4;g.beginPath();g.arc(20,20,12,0,7);g.fill();g.stroke();g.fillStyle='#1e3a8a';g.fillRect(17.5,9,5,22);}
    else if(t==='air'){g.fillStyle='#0284c7';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(20,20,15,0,7);g.fill();g.stroke();txt('A','#fff');}
    else if(t==='wo'){g.fillStyle='#0f766e';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(20,20,15,0,7);g.fill();g.stroke();txt('W','#fff');}
    else if(t.startsWith('cc-')){g.fillStyle='#b91c1c';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.roundRect(4,4,32,32,7);g.fill();g.stroke();txt(t.slice(3),'#fff');}
    else {g.fillStyle='#fff';g.strokeStyle='#0891b2';g.lineWidth=4;g.beginPath();g.arc(20,20,9,0,7);g.fill();g.stroke();}
    return g.getImageData(0,0,s,s);}
  export function createMap(el: HTMLElement, opts: MapOptions): MapController {
    const D=LRData;
    const map=new maplibregl.Map({container:el,center:D.center,zoom:15.4,pitch:52,bearing:-24,antialias:true,attributionControl:false,maxPitch:75,
      style:D.style});
    const EMPTY={type:'FeatureCollection',features:[]};
    const st={view:'3d',sel:null,layers:{pipes:true,loggers:true,dma:true,sat:true,sim:false,buildings:true,assets:true,valves:true,services:true,pma:true,critical:true,iso:!!opts.iso},ready:false,marker:null};
    map.on('load',()=>{
      const add=(id,data)=>map.addSource(id,{type:'geojson',data});
      ['label_other','label_village','label_town','label_city','label_city_capital','label_state','airport'].forEach(id=>map.getLayer(id)&&map.setLayoutProperty(id,'visibility','none'));
      add('dma',D.dmas);add('dmaEdge',D.dmaEdges);add('area',D.area);add('pipes',D.pipes);add('pipePolys',D.pipePolys);
      add('loggers',D.loggers);add('leads',D.leadPts());add('leadCols',D.leadCols());add('sat',D.satFlags());
      add('pressure',{type:'FeatureCollection',features:[]});add('assets',D.assets||EMPTY);
      add('services',D.services||EMPTY);add('taps',D.taps||EMPTY);add('pma',D.pma||EMPTY);add('critical',D.critical||EMPTY);add('isoZone',EMPTY);add('isoValves',EMPTY);
      ['ps','sr','prv','meter','valve','hyd','sv','air','wo','cc-H','cc-D','cc-C','cc-S'].forEach(t=>!map.hasImage('a-'+t)&&map.addImage('a-'+t,icon(t),{pixelRatio:2}));
      const under=map.getLayer('building')?'building':undefined;
      map.addLayer({id:'dma-fill',type:'fill',source:'dma',paint:{'fill-antialias':false,'fill-opacity':.55,'fill-color':['match',['get','id'],'DMA-04','#dbe6f5','DMA-07','#e6eaf3','DMA-11','#dbe6f5','#e6eaf3']}},under);
      // Offline fallback only: draw the synthetic street grid (real OSM roads come from the base style).
      if(D.synthetic&&D.streets&&D.streets.features.length){add('synStreets',D.streets);const mj=['match',['get','class'],['primary','secondary','trunk'],1,0];
        map.addLayer({id:'syn-streets-case',type:'line',source:'synStreets',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#d3d9e1','line-width':['interpolate',['exponential',1.6],['zoom'],13,['case',['==',mj,1],4.5,2.2],18,['case',['==',mj,1],40,22]]}});
        map.addLayer({id:'syn-streets',type:'line',source:'synStreets',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':['case',['==',mj,1],'#fdfdfb','#ffffff'],'line-width':['interpolate',['exponential',1.6],['zoom'],13,['case',['==',mj,1],3,1.2],18,['case',['==',mj,1],36,19]]}});}
      map.addLayer({id:'dma-line',type:'line',source:'dmaEdge',layout:{'line-join':'round'},paint:{'line-color':'#1e3a8a','line-opacity':.55,'line-width':2,'line-dasharray':[3,2]}});
      map.addLayer({id:'pipes',type:'line',source:'pipes',paint:{'line-color':['case',['==',['get','main'],1],COL.main,COL.pipe],'line-width':['interpolate',['linear'],['zoom'],14,['case',['==',['get','main'],1],2.5,1],18,['case',['==',['get','main'],1],7,3]],'line-opacity':.9}});
      map.addLayer({id:'pma-line',type:'line',source:'pma',layout:{'line-join':'round'},paint:{'line-color':'#15803d','line-width':2.5,'line-opacity':.85}});
      map.addLayer({id:'pma-label',type:'symbol',source:'pma',layout:{'symbol-placement':'line','text-field':['get','name'],'text-font':['Noto Sans Regular'],'text-size':11,'symbol-spacing':420,'text-offset':[0,-.9]},paint:{'text-color':'#166534','text-halo-color':'#ffffff','text-halo-width':1.6}});
      map.addLayer({id:'services',type:'line',source:'services',minzoom:15.8,paint:{'line-color':'#60a5fa','line-width':1,'line-opacity':.8}});
      map.addLayer({id:'meters',type:'circle',source:'taps',minzoom:15.8,paint:{'circle-radius':['interpolate',['linear'],['zoom'],15.8,1.6,18,3.6],'circle-color':['case',['==',['get','nf'],1],'#dc2626',['==',['get','smart'],1],'#0d9488','#ffffff'],'circle-stroke-color':['case',['==',['get','nf'],1],'#ffffff','#64748b'],'circle-stroke-width':['case',['==',['get','smart'],1],.6,1]}});
      map.addLayer({id:'pipes-3d',type:'fill-extrusion',source:'pipePolys',layout:{visibility:'none'},paint:{'fill-extrusion-color':['case',['==',['get','main'],1],COL.main,COL.pipe],'fill-extrusion-base':2,'fill-extrusion-height':['case',['==',['get','main'],1],6,4]}});
      map.addLayer({id:'slab',type:'fill-extrusion',source:'area',layout:{visibility:'none'},paint:{'fill-extrusion-color':'#cbd5e1','fill-extrusion-base':11,'fill-extrusion-height':12,'fill-extrusion-opacity':.28}});
      map.addLayer({id:'sat-fill',type:'fill',source:'sat',paint:{'fill-color':COL.sat,'fill-opacity':.12}});
      map.addLayer({id:'sat-line',type:'line',source:'sat',paint:{'line-color':COL.sat,'line-width':1.5,'line-dasharray':[2,2]}});
      map.addLayer({id:'iso-fill',type:'fill',source:'isoZone',layout:{visibility:'none'},paint:{'fill-color':'#dc2626','fill-opacity':.07}});
      map.addLayer({id:'iso-line',type:'line',source:'isoZone',layout:{visibility:'none'},paint:{'line-color':'#dc2626','line-width':1.8,'line-dasharray':[3,2]}});
      map.addLayer({id:'buildings',type:'fill-extrusion',source:'openmaptiles','source-layer':'building',minzoom:14,paint:{'fill-extrusion-color':'#dbe1e9','fill-extrusion-height':['coalesce',['get','render_height'],8],'fill-extrusion-base':0,'fill-extrusion-opacity':.92,'fill-extrusion-vertical-gradient':true}});
      map.addLayer({id:'pressure',type:'fill-extrusion',source:'pressure',paint:{'fill-extrusion-height':['*',['get','v'],260],'fill-extrusion-base':0,'fill-extrusion-opacity':.8,'fill-extrusion-color':['interpolate',['linear'],['get','v'],.15,'#dbeafe',.3,'#93c5fd',.42,'#60a5fa',.5,'#f59e0b',.62,'#dc2626']}});
      map.addLayer({id:'lead-cols',type:'fill-extrusion',source:'leadCols',paint:{'fill-extrusion-color':scoreColor,'fill-extrusion-height':['*',['get','score'],1.1],'fill-extrusion-opacity':.95}});
      map.addLayer({id:'loggers',type:'circle',source:'loggers',paint:{'circle-radius':['interpolate',['linear'],['zoom'],14,2.5,18,6],'circle-color':['case',['==',['get','t'],'Acoustic'],COL.ink,'#ffffff'],'circle-stroke-color':COL.ink,'circle-stroke-width':1.5}});
      map.addLayer({id:'assets-minor',type:'symbol',source:'assets',minzoom:14.6,filter:['in',['get','t'],['literal',['valve','hyd']]],layout:{'icon-image':['concat','a-',['get','t']],'icon-size':['interpolate',['linear'],['zoom'],14.6,.55,18,1],'icon-allow-overlap':true}});
      map.addLayer({id:'assets-major',type:'symbol',source:'assets',filter:['in',['get','t'],['literal',['ps','sr','prv','meter']]],layout:{'icon-image':['concat','a-',['get','t']],'icon-size':['interpolate',['linear'],['zoom'],13,.8,17,1.15],'icon-allow-overlap':true,'text-field':['get','label'],'text-font':['Noto Sans Regular'],'text-size':11,'text-offset':[0,1.25],'text-anchor':'top','text-optional':true},paint:{'text-color':'#0f172a','text-halo-color':'#ffffff','text-halo-width':1.6}});
      map.addLayer({id:'assets-valves',type:'symbol',source:'assets',minzoom:15.2,filter:['in',['get','t'],['literal',['sv','air','wo']]],layout:{'icon-image':['concat','a-',['get','t']],'icon-size':['interpolate',['linear'],['zoom'],15.2,.42,18,.85],'icon-allow-overlap':true}});
      map.addLayer({id:'critical',type:'symbol',source:'critical',layout:{'icon-image':['concat','a-cc-',['get','t']],'icon-size':['interpolate',['linear'],['zoom'],13,.75,17,1.05],'icon-allow-overlap':true,'text-field':['get','label'],'text-font':['Noto Sans Regular'],'text-size':11,'text-offset':[0,1.3],'text-anchor':'top','text-optional':true},paint:{'text-color':'#991b1b','text-halo-color':'#ffffff','text-halo-width':1.6}});
      map.addLayer({id:'iso-valves',type:'circle',source:'isoValves',layout:{visibility:'none'},paint:{'circle-radius':13,'circle-color':'rgba(220,38,38,0.14)','circle-stroke-color':'#dc2626','circle-stroke-width':2.5}});
      map.addLayer({id:'iso-labels',type:'symbol',source:'isoValves',layout:{visibility:'none','text-field':['concat','Shut ',['get','id']],'text-font':['Noto Sans Regular'],'text-size':11,'text-offset':[0,-1.7],'text-allow-overlap':true},paint:{'text-color':'#b91c1c','text-halo-color':'#ffffff','text-halo-width':1.8}});
      map.on('click','assets-major',e=>opts.onAsset&&opts.onAsset(e.features[0].properties));
      map.addLayer({id:'lead-sel',type:'circle',source:'leads',filter:['==',['get','id'],''],paint:{'circle-radius':16,'circle-color':'rgba(37,99,235,0.12)','circle-stroke-color':'#2563eb','circle-stroke-width':2.5}});
      map.addLayer({id:'leads',type:'circle',source:'leads',paint:{'circle-radius':['interpolate',['linear'],['zoom'],14,5,18,9],'circle-color':scoreColor,'circle-stroke-color':'#ffffff','circle-stroke-width':2}});
      ['leads','lead-cols'].forEach(l=>{map.on('click',l,e=>opts.onSelect&&opts.onSelect(e.features[0].properties.id));});
      ['leads','lead-cols','loggers','pipes','pipes-3d','assets-major'].forEach(l=>{map.on('mouseenter',l,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',l,()=>map.getCanvas().style.cursor='');});
      ['pipes','pipes-3d'].forEach(l=>map.on('click',l,e=>opts.onPipe&&opts.onPipe(e.features[0].properties)));
      map.on('click','loggers',e=>opts.onLogger&&opts.onLogger(e.features[0].properties));
      st.ready=true;applyLayers();applyView(false);if(st.sel)select(st.sel,false);
      opts.onReady&&opts.onReady();
    });
    const vis=(id,on)=>map.getLayer(id)&&map.setLayoutProperty(id,'visibility',on?'visible':'none');
    function applyLayers(){if(!st.ready)return;const cut=st.view==='cutaway';
      Object.entries(GROUPS).forEach(([k,ids])=>ids.forEach(id=>vis(id,st.layers[k])));
      vis('pipes',st.layers.pipes&&!cut);vis('pipes-3d',st.layers.pipes&&cut);vis('slab',cut);
      vis('pressure',st.layers.sim||cut);vis('lead-cols',st.view!=='map');
      vis('sat-fill',st.layers.sat&&!cut);vis('sat-line',st.layers.sat&&!cut);
      map.setPaintProperty('buildings','fill-extrusion-base',cut?12:0);
      map.setPaintProperty('buildings','fill-extrusion-height',cut?['+',['coalesce',['get','render_height'],8],12]:['coalesce',['get','render_height'],8]);
      map.setPaintProperty('buildings','fill-extrusion-opacity',cut?.14:st.view==='map'?1:.92);
      map.setPaintProperty('buildings','fill-extrusion-color',cut?'#94a3b8':'#dbe1e9');
      
      map.setPaintProperty('lead-cols','fill-extrusion-height',cut?['case',['==',['get','id'],st.sel||''],40,0]:['*',['get','score'],1.1]);
    }
    function applyView(anim=true){if(!st.ready)return;const l=st.sel&&D.leads.find(x=>x.id===st.sel);
      const v=st.view, o={duration:anim?1100:0};
      if(v==='map')map.easeTo({...o,pitch:0,bearing:0});
      else if(v==='3d')map.easeTo({...o,pitch:55,bearing:-24});
      else map.easeTo({...o,pitch:64,bearing:-32,zoom:17.2,center:l?l.c:map.getCenter()});
      applyLayers();}
    function select(id,fly=true){st.sel=id;if(!st.ready)return;const l=D.leads.find(x=>x.id===id);
      map.setFilter('lead-sel',['==',['get','id'],id]);
      map.getSource('pressure').setData(l?D.pressureCells(l):EMPTY);
      map.getSource('isoZone').setData(l&&l.iso?l.iso.zone:EMPTY);map.getSource('isoValves').setData(l&&l.iso?l.iso.pts:EMPTY);
      if(st.marker)st.marker.remove();
      if(l){const m=document.createElement('div');
        m.style.cssText='transform:translateY(-30px);background:#fff;border:1px solid #cbd5e1;border-radius:6px;box-shadow:0 4px 12px rgba(15,23,42,.14);padding:4px 8px;font:600 12px/1.3 "IBM Plex Sans",sans-serif;color:#0f172a;white-space:nowrap;pointer-events:none';
        m.innerHTML=l.id+' <span style="color:#64748b;font-weight:500">· '+l.score+'</span>';
        st.marker=new maplibregl.Marker({element:m,anchor:'bottom'}).setLngLat(l.c).addTo(map);
        if(fly)map.easeTo({center:l.c,zoom:st.view==='cutaway'?17.2:Math.max(map.getZoom(),16),duration:900});}
      applyLayers();}
    return {map,select,
      setView(v){st.view=v;applyView(true);},
      setLayer(k,on){st.layers[k]=on;applyLayers();},
      setIsolation(on){st.layers.iso=on;applyLayers();const l=on&&st.sel&&D.leads.find(x=>x.id===st.sel);if(st.ready&&l)map.easeTo({center:l.c,zoom:Math.max(map.getZoom(),16.4),duration:800});},
      zoom(d){map.easeTo({zoom:map.getZoom()+d,duration:300});},
      resetNorth(){map.easeTo({bearing:0,duration:500});},
      resize(){map.resize();},destroy(){map.remove();}};
  }
  
