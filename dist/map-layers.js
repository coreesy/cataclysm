// Riot Map11. Icone da CommunityDragon, game/assets/ux/minimap/icons/.
// Coordinate in pixel sul terreno originale RiftKit (1380 x 1380).
function setupMapLayers(dialog,redraw){
  const surface=document.createElement('canvas');
  surface.width=surface.height=1536;
  const c=surface.getContext('2d');
  const controls=dialog.querySelector('.map-layers');
  const icons={};
  const upper=controls.querySelector('[name=upper]');
  const lower=controls.querySelector('[name=lower]');
  let seconds=1200,dragon=lower.value;
  function setTime(next){
    seconds=next;
    upper.value=seconds>=1200?'baron':seconds>=900?'riftherald':seconds>=480?'grub':'';
    lower.value=seconds>=300?dragon:'';
    rebuild();
  }
  // Ritratti Riot da game/assets/characters/sru_<nome>/hud/ (CommunityDragon).
  const camps={
    gromp:[[215,597],[1164,793]],
    murkwolf:[[349,781],[1021,740]],
    razorbeak:[[649,878],[732,498]],
    krug:[[798,1123],[596,251]],
    crab:[[403,487],[980,899]],
    blue:[[357,648],[1019,617]],
    red:[[711,1013],[667,378]]
  };
  // Riot Map11 16.24, SRU_Plant_{Satchel,Health,Vision}, ritratti circle.
  const names=['plant-blast','plant-fruit','plant-bloom',...Object.keys(camps),
    ...[...upper.options,...lower.options].map(o=>o.value).filter(Boolean)];
  let started=false;
  function load(){
    if(started)return;
    started=true;
    for(const name of names){
      const img=icons[name]=new Image();
      img.onload=rebuild;
      img.onerror=()=>{controls.querySelector('small:last-child').textContent='Alcune icone non sono disponibili.'};
      img.src='map-icons/'+name+'.png';
    }
  }
  function stamp(name,x,y,size){
    const img=icons[name];
    if(img?.naturalWidth)c.drawImage(img,x-size/2,y-size/2,size,size);
  }
  function jungle(){
    for(const [name,positions] of Object.entries(camps)){
      const first=name==='crab'?175:name==='gromp'||name==='krug'?67:55;
      if(seconds<first)continue;
      const size=name==='red'||name==='blue'?62:52;
      for(const [x,y] of positions){
        c.beginPath();c.arc(x,y,size/2+3,0,Math.PI*2);
        c.fillStyle='#080e12';c.fill();
        stamp(name,x,y,size);
      }
    }
  }
  function rebuild(){
    const scale=surface.width/1380;
    c.setTransform(scale,0,0,scale,0,0);
    c.clearRect(0,0,1380,1380);
    const enabled=name=>controls.querySelector('[name="'+name+'"]').checked;
    if(enabled('jungle'))jungle();
    if(enabled('objectives')){
      stamp(upper.value,464,418,84);
      stamp(lower.value,914,975,84);
    }
    redraw();
  }
  controls.onchange=e=>{
    if(e.target===lower&&lower.value)dragon=lower.value;
    upper.disabled=lower.disabled=!controls.querySelector('[name=objectives]').checked;
    rebuild();
  };
  return {load,surface,icons,setTime,get seconds(){return seconds},ready:()=>names.every(name=>icons[name]?.naturalWidth)};
}
