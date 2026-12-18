// Terreno standard della Landa: https://map.riftkit.net/assets/normal-CfKk_pPX.jpg
function setupDraftMap(root,slots,lanes){
  const dialog=document.createElement('dialog');
  dialog.className='tactics';
  dialog.setAttribute('aria-labelledby','map-title');
  // Riot Data Dragon 16.24.1, oggetti 3340, 2055 e 3363.
  const wards={
    yellow:{label:'Ward gialla',color:'#ffda57',sight:900},
    pink:{label:'Pink',color:'#ff649c',sight:900},
    blue:{label:'Ward blu',color:'#58caff',sight:500}
  };
  let wardType='yellow';
  const tools={
    move:['Sposta','M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3'],
    pan:['Panoramica','M7 13V5a1.75 1.75 0 0 1 3.5 0v6-7.5a1.75 1.75 0 0 1 3.5 0V11 5a1.75 1.75 0 0 1 3.5 0v7-4a1.75 1.75 0 0 1 3.5 0v6a8 8 0 0 1-8 8c-3 0-5-1-7-4l-3.5-5a1.8 1.8 0 0 1 2.8-2.2Z'],
    pen:['Penna','M3 21l1-5L17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20Z M14 6l4 4'],
    text:['Testo','M4 8V4h16v4M12 4v16m-4 0h8'],
    erase:['Gomma','M7 21l-5-5L14 3l8 8-10 10H7Zm-1-9 8 7m-3 2h11'],
    arrow:['Freccia','M4 20 20 4M9 4h11v11'],
    line:['Linea','M4 20 20 4'],
    rectangle:['Rettangolo','M3 5h18v14H3Z'],
    ellipse:['Ellisse','M22 12a10 8 0 1 1-20 0 10 8 0 1 1 20 0Z'],

    fight:['Scontro','M15 15 3 3v5l9 9m1 2 6-6m-3 3 5 5m-2 1 3-3M15 9l6-6v5l-4 4M5 13l6 6m-3-3-5 5m-1-2 3 3']
  };
  const actions={
    undo:['Annulla','M9 5 3 11l6 6M3 11h12a6 6 0 0 1 6 6v2'],
    redo:['Ripeti','M15 5l6 6-6 6m6-6H9a6 6 0 0 0-6 6v2'],
    reset:['Reset mappa','M3 4v6h6M3 10a9 9 0 1 1 1 7'],
    export:['Scarica PNG','M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6']
  };
  const iconButtons=(group,items)=>Object.entries(items).map(([id,[label,path]])=>
    `<button data-${group}="${id}" aria-label="${label}" title="${label}">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
    </button>`).join('');
  const colors=['#c1f878','#76c8ff','#ff8492','#ffdf79','#ffffff','#bd80ff'];
  const names=['Lime','Blu','Rosso','Giallo','Bianco','Viola'];
  // Riot 26.1: tappe della Landa standard. Per le piante si usa il primo
  // istante possibile, senza simulare raccolte o respawn casuali.
  const stages=[
    [0,'Inizio'],[55,'Buff, lupi e lamabecchi'],[67,'Gromp e Krug'],
    [75,'Blast Cone interni'],[175,'Granchi'],[180,"Scryer's Bloom"],
    [300,'Drago'],[360,'Honeyfruit'],[480,'Larve del Vuoto'],
    [540,'Blast Cone esterni'],[900,'Messaggero e fioriture tardive'],[1200,'Barone Nashor']
  ];
  const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  dialog.innerHTML=`<div class="map-layout">
    <div class="map-head"><h2 id="map-title">Mappa</h2>
      <div class="map-stages" role="group" aria-label="Minuto di gioco">
        ${stages.map(([s,label])=>`<button data-stage="${s}" title="${label}" aria-label="${clock(s)} · ${label}" aria-pressed="${s===1200}">${clock(s)}</button>`).join('')}
      </div>
      <div class="map-window">
        <button data-action="fullscreen" title="Schermo intero" aria-label="Schermo intero">
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>
          </svg>
        </button>
        <button data-action="close" autofocus>Torna alla draft ×</button>
      </div>
    </div>
    <div class="map-controls">
      <div class="map-drawing">
        <div class="tool-heading"><h3>Strumenti</h3><span class="active-tool" aria-live="polite"></span></div>
        <div class="map-grid quick-row" role="group" aria-label="Navigazione"><h4>Navigazione</h4>${iconButtons("tool",{move:tools.move,pan:tools.pan})}<button data-action="out" aria-label="Riduci">−</button><button data-action="view" title="Ripristina vista">100%</button><button data-action="in" aria-label="Ingrandisci">+</button></div>
        <div class="map-grid map-tools" role="group" aria-label="Disegno"><h4>Disegno</h4>${iconButtons("tool",{pen:tools.pen,text:tools.text,fight:tools.fight,erase:tools.erase,arrow:tools.arrow,line:tools.line,rectangle:tools.rectangle,ellipse:tools.ellipse})}<div class="map-colors" role="group" aria-label="Colore dei disegni e del testo">${colors.map((color,i)=>`<button data-color="${color}" style="--paint:${color}" aria-label="${names[i]}"></button>`).join('')}</div></div>
        <div class="map-grid quick-row map-wards" role="group" aria-label="Ward"><h4>Ward</h4>${Object.entries(wards).map(([id,w],i)=>`<button data-ward="${id}" title="${w.label} (${i+1})" aria-label="${w.label}" aria-pressed="false" style="--ward:${w.color}"><img src="map-icons/ward-${id}.png" width="28" height="28" alt=""></button>`).join('')}</div>
        <div class="map-grid map-actions" role="group" aria-label="Azioni"><h4>Azioni</h4>${iconButtons("action",actions)}</div>
      </div>
      <small aria-live="polite"></small>
    </div>
    <div class="map-board">
      <canvas width="1536" height="1536" aria-label="Mappa tattica della Landa degli Evocatori"></canvas>
      <input class="map-label" hidden maxlength="80" autocomplete="off" enterkeyhint="done" aria-label="Testo sulla mappa" placeholder="Scrivi qui…">
    </div>
    <div class="map-sidebar">
      <div class="map-roster"></div>
      <fieldset class="map-layers">
        <legend>Scenario</legend>
        <label><input type="checkbox" name="jungle" checked> Campi</label>
        <label><input type="checkbox" name="objectives" checked> Obiettivi</label>
        <label title="Raggio di visione delle ward · Riot Map11, client 16.24"><input type="checkbox" name="vision" checked> Visione</label>
        <label title="Faelight attive - +25% di raggio e zona bonus per 45 s - Riot 26.1 e 26.3"><input type="checkbox" name="fae" checked> Faelight</label>
        <label class="map-pit">Landa<select name="rift">
          <option value="standard">Standard</option>
          <option value="infernal">Infernale</option>
          <option value="mountain">Montagna</option>
          <option value="ocean">Oceanica</option>
          <option value="cloud">Nuvole</option>
          <option value="hextech">Hextech</option>
          <option value="chemtech">Chemtech</option>
        </select></label>
        <label class="map-pit">Fossa superiore<select name="upper">
          <option value="grub">Larve del Vuoto</option>
          <option value="riftherald">Messaggero della Landa</option>
          <option value="baron" selected>Barone Nashor</option>
          <option value="">Fossa vuota</option>
        </select></label>
        <label class="map-pit">Fossa inferiore<select name="lower">
          <option value="dragon">Drago generico</option>
          <option value="dragon_infernal">Drago infernale</option>
          <option value="dragon_mountain">Drago della montagna</option>
          <option value="dragon_cloud">Drago delle nuvole</option>
          <option value="dragon_ocean">Drago oceanico</option>
          <option value="dragon_hextech">Drago hextech</option>
          <option value="dragon_chemtech">Drago chemtech</option>
          <option value="dragon_elder">Drago maggiore</option>
          <option value="">Fossa vuota</option>
        </select></label>
        <label class="map-pit" title="Simulazione per minuto. Le raccolte e le ricomparse possono variare in partita.">Piante<select name="plants">
          <option value="all">Tutte le piante</option>
          <option value="blast">Blast Cone</option>
          <option value="fruit">Honeyfruit</option>
          <option value="bloom">Scryer's Bloom</option>
          <option value="late">Solo fioriture tardive</option>
          <option value="off">Nascondi</option>
        </select></label>
        <small class="map-plant-note" hidden>Bordo tratteggiato · posizione stimata</small>
      </fieldset>

    </div>

  </div>`;
  root.append(dialog);
  const canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d');
  const editor=dialog.querySelector('.map-label');
  const wardButtons=dialog.querySelectorAll('[data-ward]');
  const rift=dialog.querySelector('[name=rift]');
  const plants=dialog.querySelector('[name=plants]');
  const plantNote=dialog.querySelector('.map-plant-note');
  function syncPlantControls(){
    const late=plants.querySelector('[value=late]');
    late.disabled=layers.seconds<900;
    if(late.disabled&&plants.value==='late')plants.value='all';
    plantNote.hidden=!plantLocations(state.rift,plants.value,layers.seconds).some(p=>p.estimated);
  }
  plants.onchange=syncPlantControls;
  const fae=dialog.querySelector('[name=fae]');
  let terrain,activeRift,timer;
  const vision=dialog.querySelector('[name=vision]');
  for(const button of wardButtons){
    const icon=button.querySelector('img');
    wards[button.dataset.ward].icon=icon;
    icon.onload=()=>{if(dialog.open)draw()};
  }
  const hint=dialog.querySelector('small[aria-live]');
  const action=id=>dialog.querySelector('[data-action="'+id+'"]');
  const map=new Image();
  // Vista ortografica delle geometrie Chemtech di Base_SRX, client 16.24.
  const chemtech=new Image();
  chemtech.onload=draw;
  chemtech.onerror=()=>{hint.textContent='Livello Chemtech non disponibile.';draw()};
  const layers=setupMapLayers(dialog,draw);
  // I pulsanti usano le stesse opzioni e gli stessi eventi della barra del tempo.
  const choiceGroups=[];
  const symbols={standard:'SR',all:'Tutte',late:'15+',off:'×','':'×'};
  for(const select of dialog.querySelectorAll('.map-pit select')){
    const label=select.parentElement;
    const caption=label.firstChild.textContent.trim();
    const group=document.createElement('div');
    group.className='map-options '+select.name;
    group.style.gridTemplateColumns='repeat('+select.options.length+',minmax(0,1fr))';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',caption);
    const heading=document.createElement('div');
    heading.className='choice-heading';
    heading.textContent=caption;
    const current=document.createElement('span');
    heading.append(current);
    group.append(heading);
    for(const option of select.options){
      const value=option.value;
      const btn=document.createElement('button');
      btn.dataset.choice=value;
      btn.title=option.text;
      btn.setAttribute('aria-label',option.text);
      if(Object.hasOwn(symbols,value))btn.textContent=symbols[value];
      else{
        const asset=select===rift?'dragon_'+value:select===plants?'plant-'+value:value;
        const img=new Image();
        img.src='map-icons/'+asset+'.png';img.alt='';
        btn.append(img);
      }
      btn.onclick=()=>{
        if(gesture)return;
        select.value=value;
        select.dispatchEvent(new Event('change',{bubbles:true}));
      };
      group.append(btn);
    }
    label.hidden=true;
    label.after(group);
    choiceGroups.push({select,current,buttons:group.querySelectorAll('button')});
  }
  function syncChoices(){
    for(const {select,current,buttons} of choiceGroups){
      current.textContent=select.disabled?'Nascosti':select.selectedOptions[0].text;
      buttons.forEach((btn,i)=>{
        btn.disabled=select.disabled||select.options[i].disabled;
        btn.setAttribute('aria-pressed',String(select.selectedIndex===i));
      });
    }
  }
  dialog.addEventListener('change',syncChoices);
  const keys={v:'move',h:'pan',p:'pen',t:'text',e:'erase',f:'arrow',l:'line',r:'rectangle',o:'ellipse',s:'fight'};
  for(const [key,id] of Object.entries(keys)){
    const btn=dialog.querySelector('[data-tool="'+id+'"]');
    btn.title+=' ('+key.toUpperCase()+')';
    btn.setAttribute('aria-keyshortcuts',key);
  }
  dialog.querySelector('[data-tool=erase]').title+=' · oppure clic destro sulla mappa';
  dialog.querySelector('[data-tool=pan]').title+=' · oppure trascina con il tasto centrale';
  action('undo').title+=' (Ctrl+Z)';
  action('redo').title+=' (Ctrl+Shift+Z)';
  for(const btn of wardButtons)btn.draggable=true;
  // Per entrambe le squadre: Top, Jungler, Mid, ADC, Support.
  const start=[
    [90,210],[228,509],[451,552],[785,909],[742,844],
    [210,90],[772,491],[549,448],[910,790],[844,742]
  ];
  const initial=()=>({rift:'standard',tokens:start.map(([x,y],i)=>({x,y,i})),lines:[],markers:[]});
  const past=[],future=[];
  let state=initial(),tool='move',color=colors[0],zoom=1,dx=0,dy=0,gesture=null,selected=null;
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const shapes=new Set(['arrow','line','rectangle','ellipse']);
  function annotationPath({kind,points}){
    const path=new Path2D();
    const a=points[0],b=points.at(-1),w=b.x-a.x,h=b.y-a.y;
    if(kind==='rectangle')path.rect(a.x,a.y,w,h);
    else if(kind==='ellipse')path.ellipse(a.x+w/2,a.y+h/2,Math.abs(w)/2,Math.abs(h)/2,0,0,2*Math.PI);
    else{
      path.moveTo(a.x,a.y);
      for(const p of points)path.lineTo(p.x,p.y);
      if(points.length===1)path.lineTo(a.x+.1,a.y);
      if(kind==='arrow'){
        const angle=Math.atan2(h,w),size=Math.min(36,distance(a,b)*.45);
        for(const side of [-.5,.5]){
          path.moveTo(b.x,b.y);
          path.lineTo(b.x-size*Math.cos(angle+side),b.y-size*Math.sin(angle+side));
        }
      }
    }
    return path;
  }
  function annotationAt(p,includeFill=false){
    ctx.save();
    ctx.resetTransform();
    ctx.lineWidth=36/zoom+7;
    const hit=state.lines.findLast(line=>{
      const path=annotationPath(line);
      if(ctx.isPointInStroke(path,p.x,p.y))return true;
      return includeFill&&(line.kind==='rectangle'||line.kind==='ellipse')&&ctx.isPointInPath(path,p.x,p.y);
    });
    ctx.restore();
    return hit;
  }
  const pictures=()=>slots.map(button=>button.querySelector('.slot-face img')||button.querySelector('.draft-role-icon'));
  function record(){
    past.push(structuredClone(state));
    if(past.length>60)past.shift();
    future.length=0;
  }
  function circle(x,y,r,fill,stroke){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
    ctx.fillStyle=fill;ctx.fill();
    ctx.strokeStyle=stroke;ctx.lineWidth=4;ctx.stroke();
  }
  function editLabel(p,label){
    editor.hidden=false;
    editor.value=label?.text||'';
    editor.style.color=label?.color||color;
    editor.style.left=clamp((p.x*zoom+dx)*canvas.clientWidth/1000-editor.offsetWidth/2,0,canvas.clientWidth-editor.offsetWidth)+'px';
    editor.style.top=clamp((p.y*zoom+dy)*canvas.clientHeight/1000-editor.offsetHeight/2,0,canvas.clientHeight-editor.offsetHeight)+'px';
    editor.onblur=()=>{
      editor.hidden=true;
      const text=editor.value.trim();
      if(!text||text===label?.text)return;
      record();
      ctx.save();ctx.font='bold 28px Arial';
      const rows=[''];
      for(const word of text.split(/\s+/)){
        const row=(rows.at(-1)+' '+word).trim();
        if(ctx.measureText(row).width<=360)rows[rows.length-1]=row;
        else{
          if(rows.at(-1))rows.push('');
          for(const char of word){
            if(ctx.measureText(rows.at(-1)+char).width>360)rows.push('');
            rows[rows.length-1]+=char;
          }
        }
      }
      const width=Math.max(...rows.map(row=>ctx.measureText(row).width))+24;
      ctx.restore();
      const item=label||{kind:'text',color};
      Object.assign(item,{text,rows,width,height:rows.length*33+12});
      place(item,label||p);
      if(!label)state.markers.push(item);
      draw();
    };
    editor.focus();editor.select();
  }
  editor.onkeydown=e=>{
    e.stopPropagation();
    if(e.isComposing||!['Enter','Escape'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Escape')editor.value='';
    editor.blur();
  };
  function syncRift(){
    if(activeRift===state.rift)return;
    activeRift=rift.value=state.rift;
    syncPlantControls();
    syncChoices();
    terrain=createWardVision(activeRift);
    if(activeRift==='chemtech'&&!chemtech.src)chemtech.src='rift-chemtech.png';
    map.src=riftBackgrounds[activeRift];
  }
  rift.onchange=()=>{
    record();
    state.rift=rift.value;
    syncRift();
    for(const ward of state.markers.filter(m=>m.kind==='ward')){
      const p=terrain.placeWard({x:ward.x,y:ward.y});
      ward.x=p.x;ward.y=p.y;
      if(!padActive(ward.pad))delete ward.pad;
    }
    draw();
  };
  const padActive=id=>riftPads[id]&&(!riftPads[id].late||state.rift!=='standard');
  function removeDuplicate(ward){
    if(ward?.pad!==undefined)state.markers=state.markers.filter(m=>m===ward||m.pad!==ward.pad);
  }
  function draw(){
    if(!dialog.open)return;
    syncRift();
    clearTimeout(timer);
    const now=Date.now();
    let timerPending=false;
    const scale=canvas.width/1000;
    ctx.setTransform(scale*zoom,0,0,scale*zoom,dx*scale,dy*scale);
    ctx.fillStyle='#14231e';ctx.fillRect(0,0,1000,1000);
    if(map.naturalWidth){
      const showChem=activeRift==='chemtech'&&chemtech.naturalWidth;
      ctx.drawImage(map,0,0,1000,1000);
      if(showChem)ctx.drawImage(chemtech,0,0,1000,1000);
      ctx.save();
      ctx.globalCompositeOperation='screen';
      ctx.globalAlpha=.33;
      if(showChem){
        ctx.resetTransform();
        ctx.drawImage(canvas,0,0);
      }else ctx.drawImage(map,0,0,1000,1000);
      ctx.restore();
    }
    drawRiftFeatures(ctx,state.rift);
    ctx.drawImage(layers.surface,0,0,1000,1000);
    if(plants.value!=='off')drawPlantLocations(ctx,plants.value,layers.icons,zoom,activeRift,layers.seconds);
    if(fae.checked)drawFaelights(ctx,state.markers,padActive,vision.checked,now);
    // Raggi base da https://wiki.leagueoflegends.com/en-us/Sight
    // Il terreno completo rappresenta circa 15.000 unità su 1.000 coordinate.
    if(vision.checked){
      ctx.save();
      for(const marker of state.markers){
        if(marker.kind!=='ward')continue;
        const {sight,color}=wards[marker.wardType];
        const path=terrain.area(marker,sight/15*(fae.checked&&padActive(marker.pad)?1.25:1));
        ctx.fillStyle=color+'30';ctx.fill(path);
        ctx.lineJoin='round';ctx.lineWidth=2.5;ctx.strokeStyle=color+'db';ctx.stroke(path);
      }
      ctx.restore();
    }
    ctx.lineCap='round';ctx.lineJoin='round';
    const lines=gesture?.preview?[...state.lines,gesture.preview]:state.lines;
    for(const line of lines){
      const path=annotationPath(line);
      if(line.kind==='rectangle'||line.kind==='ellipse'){
        ctx.fillStyle=line.color+'26';ctx.fill(path);
      }
      ctx.strokeStyle=line.color;ctx.lineWidth=7;ctx.stroke(path);
    }
    for(const m of state.markers){
      if(m.kind==='text'){
        ctx.save();
        ctx.fillStyle='#090e11df';
        ctx.fillRect(m.x-m.width/2,m.y-m.height/2,m.width,m.height);
        ctx.font='bold 28px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=m.color;
        m.rows.forEach((row,i)=>ctx.fillText(row,m.x,m.y+(i-(m.rows.length-1)/2)*33));
        ctx.restore();continue;
      }
      if(m.kind==='ward'){
        const {icon,color}=wards[m.wardType];
        circle(m.x,m.y,22,'#101412',color);
        ctx.save();ctx.clip();
        if(icon.naturalWidth)ctx.drawImage(icon,m.x-22,m.y-22,44,44);
        ctx.restore();
        if(padActive(m.pad)&&fae.checked&&m.until>now){
          ctx.beginPath();
          ctx.arc(m.x,m.y,27,-Math.PI/2,-Math.PI/2+2*Math.PI*(m.until-now)/45000);
          ctx.strokeStyle='#8fffea';ctx.lineWidth=4;ctx.stroke();
          timerPending=true;
        }
      }else{
        circle(m.x,m.y,20,'#101412','#ffba75');
        ctx.beginPath();
        for(const d of [-1,1]){
          ctx.moveTo(m.x-9,m.y+9*d);ctx.lineTo(m.x+9,m.y-9*d);
        }
        ctx.stroke();
      }
    }
    if(timerPending)timer=setTimeout(draw,500);
    const images=pictures();
    for(const {x,y,i} of state.tokens){
      const img=images[i],r=i===selected?31:24;
      circle(x,y,r,'#101412',i===selected?colors[0]:colors[i<5?1:2]);
      if(!img.naturalWidth)continue;
      ctx.save();ctx.clip();
      const size=img.classList.contains('portrait')?r-2:r*.72;
      ctx.drawImage(img,x-size,y-size,size*2,size*2);
      ctx.restore();
    }
    for(const btn of dialog.querySelectorAll('[data-token]')){
      const active=Number(btn.dataset.token)===selected;
      if(btn.getAttribute('aria-pressed')!==String(active))btn.setAttribute('aria-pressed',String(active));
    }
    action('undo').disabled=!past.length;
    action('redo').disabled=!future.length;
    action('view').textContent=Math.round(zoom*100)+'%';
    action('export').disabled=!map.naturalWidth||(activeRift==='chemtech'&&!chemtech.complete)||!layers.ready()||images.some(img=>!img.naturalWidth);
  }
  function view(z,x=500,y=500){
    z=clamp(z,1,4);
    dx=clamp(x-(x-dx)*z/zoom,1000*(1-z),0);
    dy=clamp(y-(y-dy)*z/zoom,1000*(1-z),0);
    zoom=z;draw();
  }
  function mode(id){
    selected=null;tool=id;
    dialog.querySelector('.active-tool').textContent=tool==='ward'?wards[wardType].label:tools[tool][0];
    for(const btn of wardButtons)btn.setAttribute('aria-pressed',String(tool==='ward'&&btn.dataset.ward===wardType));
    for(const btn of dialog.querySelectorAll('[data-tool]'))btn.setAttribute('aria-pressed',String(btn.dataset.tool===tool));
    for(const btn of dialog.querySelectorAll('[data-color]'))btn.setAttribute('aria-pressed',String(btn.dataset.color===color));
    canvas.style.cursor=tool==='pan'?'grab':tool==='move'?'move':'crosshair';
    hint.textContent='';
    draw();
  }
  function point(e){
    const box=canvas.getBoundingClientRect();
    return {x:((e.clientX-box.left)*1000/box.width-dx)/zoom,y:((e.clientY-box.top)*1000/box.height-dy)/zoom};
  }
  function place(obj,p){
    if(obj.kind==='text'){
      obj.x=clamp(p.x,obj.width/2,1000-obj.width/2);
      obj.y=clamp(p.y,obj.height/2,1000-obj.height/2);
      return;
    }
    if(obj.kind==='ward'){
      const pad=fae.checked?riftPads.findIndex((spot,i)=>padActive(i)&&distance(spot,p)<=16):-1;
      if(pad!==-1){
        obj.x=riftPads[pad].x;obj.y=riftPads[pad].y;
        if(obj.pad!==pad)obj.until=Date.now()+45000;
        obj.pad=pad;
        return;
      }
      delete obj.pad;
      Object.assign(obj,terrain.placeWard({x:clamp(p.x,22,978),y:clamp(p.y,22,978)}));
      return;
    }
    const margin=obj.i===undefined?22:34;
    obj.x=clamp(p.x,margin,1000-margin);obj.y=clamp(p.y,margin,1000-margin);
  }
  function moveDrawing(p){
    const {drawing,origin,start,bounds}=gesture;
    const x=clamp(p.x-start.x,-bounds.left,1000-bounds.right);
    const y=clamp(p.y-start.y,-bounds.top,1000-bounds.bottom);
    if(drawing.points===origin){
      if(!x&&!y)return;
      record();
    }
    drawing.points=origin.map(q=>({x:q.x+x,y:q.y+y}));
  }
  let dragged=null;
  function endDrag(){
    dragged=null;
    canvas.classList.remove('map-drop');
  }
  dialog.ondragstart=e=>{
    e.stopPropagation();
    const btn=e.target.closest('[data-ward],[data-token]');
    if(!btn||gesture){e.preventDefault();return}
    dragged=btn.dataset;
    e.dataTransfer.effectAllowed=dragged.ward?'copy':'move';
    e.dataTransfer.setData('text/plain',btn.title||btn.textContent.trim());
    const img=btn.querySelector('img');
    if(img)e.dataTransfer.setDragImage(img,img.width/2,img.height/2);
  };
  dialog.ondragend=endDrag;
  canvas.ondragover=e=>{
    if(!dragged)return;
    e.preventDefault();
    e.dataTransfer.dropEffect=dragged.ward?'copy':'move';
    canvas.classList.add('map-drop');
  };
  canvas.ondragleave=()=>canvas.classList.remove('map-drop');
  canvas.ondrop=e=>{
    if(!dragged)return;
    e.preventDefault();
    record();
    const p=point(e);
    if(dragged.ward){
      const ward={kind:'ward',wardType:dragged.ward};
      place(ward,p);state.markers.push(ward);removeDuplicate(ward);
    }else{
      place(state.tokens[Number(dragged.token)],p);
    }
    selected=null;
    endDrag();draw();
  };
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(gesture||e.button<0||e.button>2)return;
    if(!editor.hidden){editor.blur();return}
    const p=point(e);
    const marker=state.markers.findLast(m=>m.kind==='text'
      ?Math.abs(m.x-p.x)<=m.width/2&&Math.abs(m.y-p.y)<=m.height/2
      :distance(m,p)<27);
    if(e.button===2||tool==='erase'&&e.button===0){
      const list=marker?state.markers:state.lines;
      const item=marker||annotationAt(p);
      if(item){record();list.splice(list.indexOf(item),1);draw()}
      return;
    }
    if(e.button===1){
      e.preventDefault();canvas.setPointerCapture(e.pointerId);
      gesture={id:e.pointerId,start:p,pan:true};return;
    }
    if(tool==='text'){
      e.preventDefault();
      editLabel(p,marker?.kind==='text'?marker:null);
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    gesture={id:e.pointerId,start:p};
    if(tool==='move'){
      const target=selected!==null?state.tokens.find(t=>t.i===selected):
        state.tokens.findLast(t=>distance(t,p)<37)||marker;
      if(target){
        record();gesture.target=target;
        if(target.kind==='text')gesture.offset={x:target.x-p.x,y:target.y-p.y};
        if(selected!==null)place(target,p);
        selected=null;
      }else{
        const drawing=annotationAt(p,true);
        if(drawing){
          gesture.drawing=drawing;
          gesture.origin=drawing.points;
          const bounds=gesture.bounds={left:1000,right:0,top:1000,bottom:0};
          for(const {x,y} of drawing.points){
            bounds.left=Math.min(bounds.left,x);bounds.right=Math.max(bounds.right,x);
            bounds.top=Math.min(bounds.top,y);bounds.bottom=Math.max(bounds.bottom,y);
          }
        }else if(zoom>1)gesture.pan=true;
      }
    }else if(tool==='pen'){
      record();state.lines.push({color,points:[p]});
    }else if(shapes.has(tool)){
      gesture.preview={kind:tool,color,points:[p,p]};
    }else if(tool!=='pan'){
      record();
      const item=tool==='ward'?{kind:tool,wardType}:{kind:tool};
      place(item,p);state.markers.push(item);removeDuplicate(item);
    }
    draw();
  };
  canvas.onpointermove=e=>{
    if(gesture?.id!==e.pointerId)return;
    const p=point(e);
    if(gesture.offset)place(gesture.target,{x:p.x+gesture.offset.x,y:p.y+gesture.offset.y});
    else if(gesture.target)place(gesture.target,p);
    else if(gesture.drawing)moveDrawing(p);
    else if(gesture.preview)gesture.preview.points[1]=p;
    else if(tool==='pan'||gesture.pan){
      dx+=(p.x-gesture.start.x)*zoom;dy+=(p.y-gesture.start.y)*zoom;view(zoom);return;
    }else if(tool==='pen'){
      const points=state.lines.at(-1).points;
      const last=points.at(-1),steps=Math.ceil(distance(last,p)/10);
      for(let i=1;i<=steps;i++)points.push({x:last.x+(p.x-last.x)*i/steps,y:last.y+(p.y-last.y)*i/steps});
    }
    draw();
  };
  canvas.onpointerup=e=>{
    if(gesture?.id!==e.pointerId)return;
    removeDuplicate(gesture.target);
    if(gesture.drawing){
      moveDrawing(point(e));
      gesture=null;draw();return;
    }
    if(!gesture.preview)return;
    const end=point(e);
    if(distance(gesture.start,end)*zoom>=6){
      record();
      gesture.preview.points[1]=end;
      state.lines.push(gesture.preview);
    }
    gesture=null;draw();
  };
  canvas.onlostpointercapture=e=>{
    if(gesture?.id!==e.pointerId)return;
    gesture=null;draw();
  };
  canvas.onwheel=e=>{
    if(!editor.hidden)editor.blur();
    e.preventDefault();
    const p=point(e);
    view(zoom*(e.deltaY>0 ? .85 : 1.18),p.x*zoom+dx,p.y*zoom+dy);
  };
  const expand=action('fullscreen');
  let ownsFullscreen=false;
  function setExpanded(active){
    dialog.classList.toggle('map-expanded',active);
    expand.title=active?'Esci da schermo intero':'Schermo intero';
    expand.setAttribute('aria-label',expand.title);
    expand.querySelector('path').setAttribute('d',active
      ?'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6'
      :'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  }
  function restoreMap(){
    document.removeEventListener('fullscreenchange',syncFullscreen);
    if(ownsFullscreen&&document.fullscreenElement===document.documentElement){
      document.exitFullscreen().catch(()=>{});
    }
    ownsFullscreen=false;
    setExpanded(false);
  }
  function syncFullscreen(){
    if(document.fullscreenElement!==document.documentElement)restoreMap();
  }
  async function toggleFullscreen(){
    if(dialog.classList.contains('map-expanded'))return restoreMap();
    setExpanded(true);
    if(!document.fullscreenEnabled||document.fullscreenElement)return;
    // A modal dialog cannot itself be the fullscreen target.
    expand.disabled=true;
    try{
      await document.documentElement.requestFullscreen();
      ownsFullscreen=true;
      if(!dialog.open||!dialog.classList.contains('map-expanded'))return restoreMap();
      document.addEventListener('fullscreenchange',syncFullscreen);
    }catch{
      // Keep the viewport-sized layout when native fullscreen is blocked.
    }finally{expand.disabled=false}
  }
  dialog.oncancel=e=>{
    if(dialog.classList.contains('map-expanded')){
      e.preventDefault();
      restoreMap();
    }
  };
  function run(id){
    if(gesture)return;
    if(id==='fullscreen'){toggleFullscreen();return}
    if(id==='close'){dialog.close();return}
    if(id==='view')view(1);
    if(id==='in'||id==='out')view(zoom*(id==='in'?1.25:.8));
    if(id==='reset'){record();state=initial();mode('move');view(1)}
    if(id==='undo'&&past.length){future.push(state);state=past.pop()}
    if(id==='redo'&&future.length){past.push(state);state=future.pop()}
    if(id==='export'){
      draw();
      const link=document.createElement('a');
      link.download='Cataclysm-mappa.png';
      try {link.href=canvas.toDataURL('image/png');link.click()}
      catch {hint.textContent='Esportazione non disponibile. Apri il sito tramite HTTP o HTTPS.'}
    }
    draw();
  }
  dialog.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn||gesture)return;
    const data=btn.dataset;

    if(data.stage!==undefined){
      for(const step of dialog.querySelectorAll('[data-stage]'))step.setAttribute('aria-pressed',String(step===btn));
      layers.setTime(Number(data.stage));
      syncPlantControls();
      syncChoices();
      draw();
      return;
    }
    if(data.ward){
      wardType=data.ward;
      mode('ward');return;
    }
    if(data.action)run(data.action);
    if(data.tool)mode(data.tool);
    if(data.color){color=data.color;mode(tool==='text'||shapes.has(tool)?tool:'pen')}
    if(data.token!==undefined){
      const next=Number(data.token),cancel=selected===next;
      mode('move');selected=cancel?null:next;draw();
      if(!cancel&&matchMedia('(max-width:950px)').matches)canvas.scrollIntoView({block:'center'});
    }
  };
  dialog.onkeydown=e=>{
    if(gesture||e.altKey||e.target.matches('input,select,textarea'))return;
    const key=e.key.toLowerCase();
    if(!e.ctrlKey&&!e.metaKey){
      if(keys[key]){e.preventDefault();mode(keys[key]);return}
      if(['1','2','3'].includes(key)){e.preventDefault();wardButtons[Number(key)-1].click();return}
    }
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
      e.preventDefault();run(e.shiftKey?'redo':'undo');
    }
  };
  dialog.onclose=()=>{restoreMap();gesture=null;endDrag();clearTimeout(timer)};
  map.onload=draw;
  map.onerror=()=>{hint.textContent='Impossibile caricare la mappa.'};
  root.querySelector('.map-open').onclick=()=>{
    syncRift();
    layers.load();
    const images=pictures();
    dialog.querySelector('.map-roster').innerHTML=['Blu','Rossa'].map((side,n)=>
      `<section><h3>Squadra ${side}</h3>${lanes.map((lane,i)=>{
        const j=n*5+i,img=images[j];
        if(!img.complete)img.addEventListener('load',draw,{once:true});
        return `<button draggable="true" data-token="${j}" class="champ-mention"><img draggable="false" src="${img.getAttribute('src')}" alt=""></button>`;
      }).join('')}</section>`).join('');
    for(const btn of dialog.querySelectorAll('[data-token]')){
      const i=Number(btn.dataset.token);
      const name=draftNames[slots[i].dataset.current];
      btn.classList.toggle("role-only",!name);
      btn.title=[i<5?'Squadra Blu':'Squadra Rossa',lanes[i%5],name].filter(Boolean).join(' · ');
      btn.setAttribute('aria-label',btn.title);
    }
    decorateGameMentions(dialog.querySelector('.map-roster'));
    dialog.showModal();mode('move');
  };
}
