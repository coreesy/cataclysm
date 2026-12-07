const roles = [
 ['coach','Coach','Staff tecnico','Draft, piano partita e review di squadra.','M4 6h16v11H4z M8 21l4-4 4 4 M7 13l4-4 3 3 3-3',['Concorda una condizione di vittoria e un obiettivo di allenamento prima dello scrim.','In review, scegli una decisione da rivedere con la squadra e una correzione da provare nella partita successiva.']],
 ['top','Top','Corsia superiore','Matchup, gestione delle wave e sidelane.','M3 20V3h17l-5 5H8v7z M12 17l5-5v5z',['Definisci con il jungler dove vuoi tenere la wave nei primi minuti.','Prima di andare in sidelane, comunica la disponibilità del Teletrasporto e il prossimo obiettivo.']],
 ['mid','Mid','Corsia centrale','Priorità centrale, rotazioni e controllo mappa.','M3 16L16 3h5v5L8 21H3z M4 9V4h5 M15 20h5v-5',['Avvisa il team quando il mid avversario lascia la corsia e indica il lato verso cui si muove.','Alla caduta della torre bot, concorda lo scambio di corsia con l’ADC.']],
 ['adc','ADC','Botlane','Meta, obiettivi di ruolo e sinergie botlane.','M3 21h18V3l-5 5v8H8z M4 4h8l-8 8z',[]],
 ['support','Support','Botlane','Visione, ingaggi e coordinazione con l’ADC.','M2 6l8 3 2 5-7-3z M22 6l-8 3-2 5 7-3z M9 15l3 6 3-6 M10 4l2-2 2 2-2 3z',['Concorda con l’ADC se la coppia punta a pressione, ingaggio o protezione.','Prima di lasciare la corsia per piazzare visione, avvisa l’ADC e valuta la posizione della wave.']],
 ['jungler','Jungler','Giungla','Percorsi, pressione in corsia e obiettivi.','M12 21Q3 17 3 5l7 8Q8 7 10 2q4 5 4 12l6-9q1 10-8 16z',['Comunica il lato della mappa su cui terminerai il primo percorso.','Prima di chiamare un obiettivo, verifica la priorità delle corsie vicine e concorda chi controlla gli ingressi.']]
];
const main=document.querySelector('main');
function icon(path,cls='icon'){return '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'}
const teamCovers = {
  top: ['Riven','Riven'],
  adc: ['Kai’Sa','Kaisa'],
  coach: ['Masked Shaco','Masked-Shaco'],
  mid: ['Briar','Briar'],
  support: ['Thresh','Thresh'],
  jungler: ['Kha’Zix','Khazix']
};
function rosterPanel([id,name,,,path]) {
  const cover = teamCovers[id];
  const art = cover ? `<img src="champions/${cover[1]}-banner.webp" alt="">` : icon(path,'roster-placeholder');
  return `<figure data-role="${id}" class="roster-panel">${art}<figcaption><b>${name}</b><span>${cover ? cover[0] : 'Da definire'}</span></figcaption></figure>`;
}
const teamRecordings = [
  ['Semifinale · RYNeSports','CATACLYSM vs BBR',[['Game 1','ggad5QK_OxE'],['Game 2','wxdpP9ONpbY']]],
  ['Torneo · RYNeSports','CATACLYSM vs Obsydian',[['Game 1','NfvgrMoskQM'],['Game 2','n1EVrk6fvhU']]],
  ['Torneo · RYNeSports','CATACLYSM vs Elysium',[['Game 1','RyX0v0ujzyk'],['Game 2','MExv2fzIuo0']]],
  ['Scrim','CATACLYSM vs Bikini Bottom',[['Game 1','U3gCp5Bqnj0'],['Game 2','5G3G4npfZnA'],['Game 3','tDmikeDz8Oc']]],
  ['Allenamento','Preparazione al torneo',[['Day 1 · Game 1','1CcXTRPk7dc'],['Day 1 · Game 2','kEzqP5latZA'],['Day 2','-KJ_sajHQZY']]]
];
function replaySection() {
  const channel='https://www.youtube.com/@scude98LoL';
  const watch='https://www.youtube.com/watch?v=';
  const cards=teamRecordings.map(([kind,title,games])=>{
    const [label,id]=games[0];
    const links=games.map(([game,video])=>`<a href="${watch}${video}" aria-label="${title} · ${game}">${game}</a>`).join('');
    return `<article class="replay-card"><a class="replay-thumb" href="${watch}${id}" aria-label="Guarda ${title} · ${label}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span aria-hidden="true">▶</span></a><div class="replay-info"><span class="meta">${kind}</span><h3>${title}</h3><div class="replay-games">${links}</div></div></article>`;
  });
  return `<section class="replays" aria-labelledby="replay-title"><div class="section-title"><h2 id="replay-title">Partite del team</h2><a class="textlink" href="${channel}">Canale YouTube di Scude98LoL</a></div><div class="replay-grid">${cards.join('')}</div></section>`;
}
function home(){return '<section class="hero"><div class="hero-copy"><div class="label">Bacheca di squadra</div><h1>CATACLYSM</h1><p>Il campo di allenamento del team.<br>Strategie, ruoli e materiali del coach.</p></div><div class="roster">'+roles.map(rosterPanel).join('')+'</div></section>'+replaySection()+'<div class="section-title"><h2>Aree di ruolo</h2></div><div class="grid">'+roles.map(([id,name,tag,desc,path])=>'<a data-role="'+id+'" class="card '+(id==='adc'?'active':'')+'" href="#'+id+'"><div class="card-head">'+icon(path)+'<span class="meta">'+(id==='adc'?'Manuale disponibile':tag)+'</span></div><h3>'+name+'</h3><p>'+desc+'</p></a>').join('')+'</div>'}
function rolePage([id,name,lane,description,path,notes],topic) {
  const adc = id === 'adc';
  const isBotlane = adc || id === 'support';
  const action = isBotlane
    ? '<a class="btn" target="_blank" rel="noopener" href="manuale-adc.pdf">consulta documento originale</a>'
    : id === 'coach' ? '<a class="btn" href="#adc">Consulta il manuale ADC</a>' : '';
  const manual = isBotlane ? manualPage(id,topic) : null;
  const content = manual ? manual.content : `<section class="workspace"><div class="section-title"><h2>Preparazione allo scrim</h2></div>
    <div class="prep-grid">${notes.map(text=>`<p class="prep-card">${text}</p>`).join('')}</div></section>`;
  return `<div class="detail"><section class="role-banner banner-${id}"><div>
    <div class="label">${isBotlane?'Botlane · Patch 26.23':lane}</div>
    <h1>${name}</h1><p class="intro">${description}</p>${action}</div>
    ${icon(path,'role-emblem')}</section><div id="role-content" tabindex="-1">${manual ? manual.nav : ''}${content}</div></div>`;
}
function render() {
  const [roleId,topic] = location.hash.slice(1).split('/');
  const role = roles.find(r => r[0] === roleId);
  document.body.dataset.role = role?.[0] || 'home';
  main.innerHTML = role ? rolePage(role,topic) : home();
  document.title = (role ? role[1] : 'Bacheca') + ' · CATACLYSM';
  const active = role ? '#' + role[0] : '#home';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}
document.querySelector('.skip').addEventListener('click', e => {e.preventDefault();main.focus()});
const header = document.querySelector('header');
function measureHeader() {
  document.documentElement.style.setProperty('--header-height', header.getBoundingClientRect().height + 'px');
}
measureHeader();
new ResizeObserver(measureHeader).observe(header);
main.addEventListener('click',event=>{
  const link=event.target.closest('.topic-nav a');
  if(link && link.hash===location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey){
    event.preventDefault();
    openRoleContent();
  }
});
function openRoleContent() {
  const content = document.getElementById('role-content');
  if (!content) return;
  content.focus({preventScroll:true});
  content.scrollIntoView({block:'start'});
}

function showRoute() {
  render();
  if (location.hash.includes('/') && document.getElementById('role-content')) {
    openRoleContent();
  } else {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
window.addEventListener('hashchange',showRoute);
render();
if (location.hash.includes('/')) openRoleContent();


