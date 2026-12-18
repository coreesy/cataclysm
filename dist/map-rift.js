// Sfondi di https://map.riftkit.net/assets/ sulla stessa proiezione della Landa standard.
const riftBackgrounds={
  standard:'rift-terrain.jpg',chemtech:'rift-terrain.jpg',
  cloud:'rift-cloud-Cb0xA7Id.jpg',hextech:'rift-hextech-DH_HMKnQ.jpg',
  infernal:'rift-fire-XluJ3EIa.jpg',mountain:'rift-mountain-zZ_PDQ6k.jpg',
  ocean:'rift-ocean-2vCIdm3l.jpg'
};

// Indicatori tattici delle correnti, dei portali e delle piante potenziate.
// I punti delle piante sono posizioni potenziali, non uno stato di spawn.
function drawRiftFeatures(ctx,type){
  if(type==='standard')return;
  const colors={cloud:'#cbf6ff',hextech:'#48dfff',chemtech:'#c2ff5a',
    ocean:'#53edc4',mountain:'#ffc789',infernal:'#ff6334'};
  const tint=colors[type];
  ctx.save();
  const glow=(x,y,r,alpha)=>{
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,tint+alpha);g.addColorStop(1,tint+'00');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  };
  glow(663,706,92,'65');
  ctx.lineWidth=2;ctx.strokeStyle=tint;ctx.lineJoin='round';
  if(type==='cloud'){
    for(const [x,y] of [[261,468],[514,736],[740,448],[479,271],[663,706]]){
      glow(x,y,83,'55');
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3;
        ctx.beginPath();ctx.arc(x,y,59,a,a+1.43);ctx.stroke();
        ctx.beginPath();ctx.arc(x,y,53,a+.5,a+1.36);ctx.stroke();
      }
    }
  }
  if(type==='hextech'){
    for(const [x,y,u,v,twoWay] of hexRoutes){
      ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();ctx.setLineDash([]);
      for(const [a,b] of [[x,y],[u,v]]){
        glow(a,b,27,'90');
        ctx.save();ctx.translate(a,b);
        ctx.fillStyle='#0b2638';ctx.beginPath();
        if(!twoWay&&a===u){
          ctx.rotate(Math.atan2(v-y,u-x));
          ctx.moveTo(11,0);ctx.lineTo(-8,8);ctx.lineTo(-4,0);ctx.lineTo(-8,-8);
          ctx.closePath();ctx.fill();ctx.stroke();
        }else{
          for(let j=0;j<6;j++)ctx.lineTo(12*Math.sin(j*Math.PI/3),12*Math.cos(j*Math.PI/3));
          ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,0,5,0,Math.PI*2);ctx.stroke();
        }
        ctx.restore();
      }
    }
  }
  ctx.restore();
}

// PlantLoc (Map11 16.24) elenca i punti, senza un tipo esplicito salvo LateBloom.
// Associazione per posizione: rampe, fiume e salti sui muri della giungla.
// https://wiki.leagueoflegends.com/en-us/Jungle_plants
function plantKind(id){
  if(id.startsWith('LateBloom')||Number(id)<8)return 'bloom';
  return Number(id)<56?'fruit':'blast';
}

// Punti elementali stimati sulla griglia percorribile, separati dai PlantLoc del client.
// https://wiki.leagueoflegends.com/en-us/Jungle_plants
// Riot 26.1 e 26.3: LateBloom condivisi, rimosse le fioriture esterne ai cancelli.
const sideBlooms=[['bloom',145,358],['bloom',845,638]];
const elementPlants={
  cloud:sideBlooms,
  infernal:[
    ['blast',175,628],['blast',365,825],['blast',825,368],['blast',638,175],
    ['blast',115,442],['blast',855,565],['blast',252,595],['blast',748,405],
    ['blast',95,85],['blast',905,912]
  ],
  ocean:[['fruit',475,705],['fruit',518,308],['fruit',358,528],['fruit',645,475]],
  chemtech:[
    ...sideBlooms,['bloom',222,568],['bloom',778,432],['bloom',542,775],['bloom',458,222],
    ['fruit',155,722],['fruit',262,845],['fruit',845,278],['fruit',722,152],
    ['fruit',442,575],['fruit',558,425],['fruit',298,522],['fruit',762,475]
  ]
};
// Una sola configurazione per tappa. Le raccolte reali non sono note:
// si ipotizza che i frutti siano raccolti fra due ondate successive.
// Le coppie seguono il fiume dalle fosse verso le corsie laterali.
function plantWave(seconds){
  const fruit=seconds<360?[]:seconds<720?['8','32']:seconds<1080?['20','46']:['29','53'];
  const bloom=seconds<180?[]:seconds>=540&&seconds<900?['0','2','4','6']:['1','2','5','6'];
  return new Set([...fruit,...bloom]);
}
function plantLocations(type,filter,seconds){
  const points=[];
  const wave=plantWave(seconds);
  for(const [id,x,y] of riftPlants){
    const late=id.startsWith('LateBloom'),kind=plantKind(id);
    if(late){
      if(seconds<900)continue;
    }else if(kind==='blast'){
      if(seconds<(Number(id)>=60?75:540))continue;
    }else if(!wave.has(id))continue;
    if(filter==='late'?!late:filter!=='all'&&filter!==kind)continue;
    points.push({kind,x,y,late});
  }
  // 15:00 è la prima tappa della barra successiva al secondo drago possibile.
  if(seconds<900)return points;
  for(const [kind,x,y] of elementPlants[type]||[]){
    if(filter==='all'||filter===kind)points.push({kind,x,y,estimated:true});
  }
  return points;
}
function drawPlantLocations(ctx,filter,icons,zoom,type,seconds){
  ctx.save();
  for(const {kind,x,y,late,estimated} of plantLocations(type,filter,seconds)){
    const img=icons['plant-'+kind];
    if(!img?.naturalWidth)continue;
    const r=14/zoom;
    ctx.beginPath();ctx.arc(x,y,r+1/zoom,0,Math.PI*2);
    ctx.fillStyle='#07120f';ctx.fill();
    if(late){ctx.strokeStyle='#89eaff';ctx.lineWidth=1.6/zoom;ctx.stroke()}
    ctx.drawImage(img,x-r,y-r,2*r,2*r);
    if(type==='chemtech'||estimated){
      ctx.beginPath();ctx.arc(x,y,r+2/zoom,0,2*Math.PI);
      ctx.strokeStyle=type==='chemtech'?'#c2ff5a':'#ffdf79';ctx.lineWidth=1.5/zoom;
      if(estimated)ctx.setLineDash([4/zoom,3/zoom]);
      ctx.stroke();ctx.setLineDash([]);
    }
  }
  ctx.restore();
}

// Riot 26.1 e 26.3: il raggio della ward e la zona temporanea sono distinti.
function drawFaelights(ctx,markers,active,vision,now){
  ctx.save();
  riftPads.forEach(({x,y,shape},i)=>{
    if(!active(i))return;
    const ward=markers.find(m=>m.pad===i);
    if(ward){
      if(!vision||ward.until<=now)return;
      ctx.beginPath();
      for(const [u,v] of shape)ctx.lineTo(u,v);
      ctx.closePath();ctx.fillStyle='#65ffde42';ctx.fill();
      ctx.strokeStyle='#9cffe9';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);
      return;
    }
    ctx.save();ctx.translate(x,y);
    ctx.beginPath();ctx.arc(0,0,12,0,Math.PI*2);
    ctx.fillStyle='#081f22de';ctx.fill();ctx.strokeStyle='#78f7dc';ctx.lineWidth=2;ctx.stroke();
    ctx.beginPath();
    for(let n=0;n<8;n++){
      const r=n%2?3:8;
      ctx.lineTo(Math.sin(n*Math.PI/4)*r,Math.cos(n*Math.PI/4)*r);
    }
    ctx.closePath();ctx.fillStyle='#c1fff3';ctx.fill();ctx.restore();
  });
  ctx.restore();
}
