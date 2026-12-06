const roles = [
 ['coach','Coach','Staff tecnico','Draft, piano partita e review di squadra.','M4 6h16v11H4z M8 21l4-4 4 4 M7 13l4-4 3 3 3-3',['Concorda una condizione di vittoria e un obiettivo di allenamento prima dello scrim.','In review, scegli una decisione da rivedere con la squadra e una correzione da provare nella partita successiva.']],
 ['top','Top','Corsia superiore','Matchup, gestione delle wave e sidelane.','M3 20V3h17l-5 5H8v7z M12 17l5-5v5z',['Definisci con il jungler dove vuoi tenere la wave nei primi minuti.','Prima di andare in sidelane, comunica la disponibilità del Teletrasporto e il prossimo obiettivo.']],
 ['mid','Mid','Corsia centrale','Priorità centrale, rotazioni e controllo mappa.','M3 16L16 3h5v5L8 21H3z M4 9V4h5 M15 20h5v-5',['Avvisa il team quando il mid avversario lascia la corsia e indica il lato verso cui si muove.','Alla caduta della torre bot, concorda lo scambio di corsia con l’ADC.']],
 ['adc','ADC','Botlane','Meta, obiettivi di ruolo e sinergie botlane.','M3 21h18V3l-5 5v8H8z M4 4h8l-8 8z',[]],
 ['support','Support','Botlane','Visione, ingaggi e coordinazione con l’ADC.','M2 6l8 3 2 5-7-3z M22 6l-8 3-2 5 7-3z M9 15l3 6 3-6 M10 4l2-2 2 2-2 3z',['Concorda con l’ADC se la coppia punta a pressione, ingaggio o protezione.','Prima di lasciare la corsia per piazzare visione, avvisa l’ADC e valuta la posizione della wave.']],
 ['jungler','Jungler','Giungla','Percorsi, pressione in corsia e obiettivi.','M12 21Q3 17 3 5l7 8Q8 7 10 2q4 5 4 12l6-9q1 10-8 16z',['Comunica il lato della mappa su cui terminerai il primo percorso.','Prima di chiamare un obiettivo, verifica la priorità delle corsie vicine e concorda chi controlla gli ingressi.']]
];
const book='M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2z M12 6v15';
const chapters=[
 ['Meta e statistiche',1,'Pagine 1–2','Confronta win rate in Emerald+ e Master+, frequenza di pick e ban e archetipo. Usa i valori della patch 26.23 insieme al contesto della partita.'],
 ['Scelte in draft e Solo Queue',2,'Pagine 2–5','Per un blind pick la guida indica Xayah, Jhin o Ashe. Per pressione iniziale e obiettivi propone Kalista, Varus o Draven. Per un teamfight front-to-back considera Zeri, Jinx, Aphelios o Kog’Maw.'],
 ['Obiettivi operativi',5,'Pagine 5–7','Punta ad almeno 8 CS al minuto e a un massimo di 5 morti a partita. Comunica focus e picchi di potenza. Prima del Baron, spingi la wave centrale e coordina la visione con la squadra.'],
 ['Sinergie con Smesh',7,'Pagine 7–10','Con Milio o Lulu prepara uno scaling protetto. Con Rakan coordina il follow-up, con Thresh la posizione della Lanterna. Con Blitzcrank cerca il pick e con Karma sfrutta la pressione di corsia. La tabella degli abbinamenti è a pagina 8.']
];
const main=document.querySelector('main');
function icon(path,cls='icon'){return '<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'}
function home(){return '<section class="hero"><div class="hero-copy"><div class="label">Bacheca di squadra</div><h1>CATACLYSM</h1><p>Il campo di allenamento del team.<br>Strategie, ruoli e materiali del coach.</p><a class="btn" href="#adc">'+icon(book,'small-icon')+' Studia il manuale ADC</a></div><img src="rift.svg" alt="Mappa tattica isometrica delle tre corsie"></section><div class="section-title"><h2>Aree di ruolo</h2></div><div class="grid">'+roles.map(([id,name,tag,desc,path])=>'<a class="card '+(id==='adc'?'active':'')+'" href="#'+id+'"><div class="card-head">'+icon(path)+'<span class="meta">'+(id==='adc'?'Manuale disponibile':tag)+'</span></div><h3>'+name+'</h3><p>'+desc+'</p></a>').join('')+'</div>'}
function read(i){try{return localStorage.getItem('ctl-adc-26.23-'+i)==='1'}catch{return false}}
function guide() {
  const cards = chapters.map(([title,page,range,desc],i) => `
    <section class="study-card">
      <span class="meta">${range}</span><h3>${title}</h3><p>${desc}</p>
      <div class="study-actions">
        <a class="textlink" target="_blank" rel="noopener" href="manuale-adc.pdf#page=${page}">Leggi nel manuale</a>
        <label class="task"><input type="checkbox" data-study="${i}" ${read(i)?'checked':''}> Segna come studiato</label>
      </div>
    </section>`).join('');
  return `<div class="workspace"><div class="section-title"><h2>Percorso di studio</h2></div>
    <p id="progress" aria-live="polite"></p><div class="study-grid">${cards}</div></div>`;
}
function progress(){const el=document.querySelector('#progress');if(el){el.style.marginBottom='14px';el.textContent=document.querySelectorAll("[data-study]:checked").length+' di 4 argomenti studiati · Su questo dispositivo'}}
function rolePage([id,name,lane,description,path,notes]) {
  const adc = id === 'adc';
  const action = adc
    ? '<a class="btn" target="_blank" rel="noopener" href="manuale-adc.pdf">Apri il PDF originale</a>'
    : ['coach','support'].includes(id) ? '<a class="btn" href="#adc">Consulta il manuale ADC</a>' : '';
  const content = adc ? guide() : `<section class="workspace"><div class="section-title"><h2>Preparazione allo scrim</h2></div>
    <div class="prep-grid">${notes.map(text=>`<p class="prep-card">${text}</p>`).join('')}</div></section>`;
  return `<div class="detail"><section class="role-banner"><div>
    <div class="label">${adc?'Manuale del coach · Patch 26.23':lane}</div>
    <h1>${name}</h1><p class="intro">${description}</p>${action}</div>
    ${icon(path,'role-emblem')}</section>${content}</div>`;
}
function render() {
  const role = roles.find(r => r[0] === location.hash.slice(1));
  main.innerHTML = role ? rolePage(role) : home();
  document.title = (role ? role[1] : 'Bacheca') + ' · CATACLYSM';
  const active = role ? '#' + role[0] : '#home';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  progress();
}
document.querySelector('.skip').addEventListener('click', e => {e.preventDefault();main.focus()});
main.addEventListener('change',e=>{if(e.target.matches('[data-study]')){try{localStorage.setItem('ctl-adc-26.23-'+e.target.dataset.study,e.target.checked?'1':'0')}catch{}progress()}});
window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true});window.scrollTo(0,0)});render();

