const exercisesPage = (() => {
  const key = 'cataclysm.drafts.v1';
  const lanes = ['Top','Jungler','Mid','ADC','Support'];
  // Icone del client Riot da CommunityDragon, rcp-fe-lol-parties/global/default.
  const positionIds = {Top:'top',Jungler:'jungle',Mid:'middle',ADC:'bottom',Support:'utility'};
  const sides = ['Blu','Rossa'];
  const ids = Object.keys(draftNames).sort((a,b)=>draftNames[a].localeCompare(draftNames[b],'it'));
  const create = '#esercizi/crea', quiz = '#esercizi/quiz';
  const back = '<a class="back" href="#esercizi">← Esercizi</a>';
  const valid = d => d && Array.isArray(d.picks) && d.picks.length===10 &&
    new Set(d.picks).size===10 && d.picks.every(id=>ids.includes(id)) &&
    [0,1].includes(d.answer) && typeof d.note==='string';
  function load(){
    try {return JSON.parse(localStorage.getItem(key)||'[]').filter(valid)}
    catch {return []}
  }
  let drafts = [];
  function face(id){
    return `<span class="champ-mention">${portrait(draftNames[id])}${esc(draftNames[id])}</span>`;
  }
  function menu(){
    return `<div class="label">Allenamento</div><h1>Esercizi</h1>
      <div class="section-title"><h2>Simulazione draft</h2></div>
      <div class="sim-pair sim-options">
        <a href="${create}"><span class="meta">Preparazione</span><h3>Crea draft</h3>
          <p>Scegli un campione per ogni ruolo delle due squadre.</p><b>Inizia →</b></a>
        <a href="${quiz}"><span class="meta">Giocatori</span><h3>Quiz</h3>
          <p>Confronta le composizioni e scegli chi vince a parità di abilità.</p><b>Apri quiz →</b></a>
      </div>
      <div class="section-title"><h2>Quiz sulle partite pro</h2></div>
      <div class="sim-pair pro-list">${Object.entries(matches).map(([id,m])=>`
        <article>
          <a class="pro-start" href="#esercizi/${id}">
            <span class="meta">${m.event}</span><h3>${m.teams}</h3>
            <p>${m.summary}</p><b>Inizia il quiz →</b>
          </a>
          <div class="pro-links"><span>${m.questions.length} situazioni</span>${replay(m)}</div>
        </article>`).join('')}</div>`;
  }
  const replay=m=>`<a href="https://www.youtube.com/watch?v=${m.video}" target="_blank" rel="noopener">Rivedi la partita ↗</a>`;
  const matches={
    'mondiali-2024':{
      event:'Mondiali 2024 · Finale · Gara 5',teams:'T1 vs BLG',patch:'14.18',video:'iARmbtE5-Fw',
      summary:'Il combattimento in corsia centrale e i rinforzi per Zeus.',
      result:'T1 vince la finale per 3–2.',
      sources:[
        ['ONE Esports · Analisi della finale','https://www.oneesports.gg/league-of-legends/t1-worlds-2024-champion/'],
        ['Millenium · Gli scontri decisivi','https://www.millenium.org/news/419018.html'],
        ['T1 · Comunicazioni di squadra (sottotitoli inglesi)','https://www.youtube.com/watch?v=0QIhFPFQ0Rc'],
        ['Games of Legends · Risultati e patch','https://gol.gg/tournament/tournament-matchlist/Worlds%20Main%20Event%202024/']
      ],
      questions:[
        {video:'snhbNVsWjoc',side:'T1 · Squadra',phase:'Tre contro quattro',start:0,stop:3,end:24,
          prompt:'Gumayusi e Keria sono fuori. Guardate la posizione di Oner e di Faker. Vi ritirate o continuate a combattere? Su chi concentrate i danni?',
          why:'Zeus, Faker e Oner restano nello scontro. Faker raggiunge Oner e i T1 eliminano prima XUN, poi si girano sugli altri giocatori di BLG.'},
        {video:'0QIhFPFQ0Rc',side:'T1 · Support',phase:'Zeus sotto pressione',start:0,stop:3,end:19,
          prompt:'BLG sta chiudendo su Zeus in corsia superiore. Sei Keria e hai knight vicino. Come puoi aiutare Zeus anche restando lontano dallo scontro?',
          why:'Keria interrompe il Teletrasporto di knight. Faker raggiunge Zeus e i compagni hanno tempo di arrivare.'}
      ],
      fullQuestions:[
        {side:'BLG · Giungla',phase:'Ingresso nel fiume',start:2638,stop:2655,end:2668,
          prompt:'Sei XUN. Oner si avvicina al fiume e i tuoi compagni arrivano da direzioni diverse. Su chi vuoi iniziare lo scontro? Chi può seguirti subito?',
          why:'XUN va su Oner nel fiume. ON è vicino e partecipa all’azione, mentre gli altri giocatori convergono verso lo scontro.'},
        {side:'T1 · Squadra',phase:'Il secondo ingaggio',start:2655,stop:2669,end:2720,
          prompt:'Ora siete i T1. Guardate dove si trovano i vostri carry e da dove arriva Bin. Come vi muovete nei prossimi secondi? Chi deve rimanere in zona e per quale obiettivo?',
          why:'Dopo aver perso la bot lane, Faker, Zeus e Oner continuano a combattere. Ribaltano lo scontro in tre contro quattro e i T1 conquistano il Barone Nashor.'}
      ]
    },
    'mondiali-2022':{
      event:'Mondiali 2022 · Finale · Gara 5',teams:'DRX vs T1',patch:'12.18',video:'TzsCRtzIhDE',
      summary:'La contesa del Drago maggiore e la pressione in base.',
      result:'DRX vince la finale per 3–2.',
      sources:[

        ['ONE Esports · Cronaca e intervista a Keria','https://www.oneesports.gg/league-of-legends/t1-keria-doubt-worlds-2022/'],
        ['Games of Legends · Risultati e patch','https://gol.gg/tournament/tournament-matchlist/World%20Championship%202022/']
      ],
      questions:[
        {video:'5v1f8MdC4wg',side:'T1 · Squadra',phase:'Dentro la fossa',start:0,stop:8,end:18,
          prompt:'I DRX si avvicinano da destra. Continuate a colpire il Drago maggiore o uscite dalla fossa? Dove vi riposizionate?',
          why:'I T1 si spostano verso il lato sinistro del fiume. Il drago recupera parte della salute e i DRX entrano nella fossa.'},
        {video:'5v1f8MdC4wg',side:'T1 · Squadra',phase:'La pressione dei minion',start:11,stop:19,end:32,
          prompt:'Guardate la corsia inferiore sulla minimappa. Chi lasciate a contestare il drago? Come sfruttate la posizione dei minion?',
          why:'Oner resta a contestare il Drago maggiore. Zeus e Faker usano il Teletrasporto per provare a chiudere in base. I DRX prendono il drago e rientrano in difesa.'}
      ],
      fullQuestions:[
        {side:'T1 · ADC',phase:'Il rientro di Gumayusi',start:3366,stop:3385,end:3408,
          prompt:'Il Drago maggiore sta per apparire. Hai il Teletrasporto e la corsia inferiore avanza verso la base dei DRX. Come rientri dopo il richiamo? Per quale giocata terresti il Teletrasporto?',
          why:'Gumayusi usa il Teletrasporto per tornare subito nel fiume. Si ricongiunge ai compagni prima del drago, ma ora non può usare lo stesso incantesimo per raggiungere i minion in base avversaria.'},
        {side:'T1 · Squadra',phase:'Due minacce sulla mappa',start:3411,stop:3430,end:3482,
          prompt:'Guardate la corsia inferiore sulla minimappa e la posizione dei DRX. Chi rimane al drago? Dove mandate gli altri e quale segnale vi farebbe cambiare piano?',
          why:'Zeus e Faker tentano di chiudere la partita nella base dei DRX mentre Oner contesta il drago. DRX prende il Drago maggiore e riesce a difendere il Nexus.'}
      ]
    }
  };
  let apiReady;
  function youtube(){
    if(window.YT?.Player)return Promise.resolve(window.YT);
    if(!apiReady)apiReady=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const previous=window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady=()=>{resolve(window.YT);previous?.()};
      script.onerror=()=>{apiReady=null;reject(new Error('YouTube'))};
      script.src='https://www.youtube.com/iframe_api';
      document.head.append(script);
    });
    return apiReady;
  }
  const audioKey='cataclysm.clip.audio';
  let volume=35,muted=false;
  try{
    const saved=JSON.parse(localStorage.getItem(audioKey));
    if(Number.isInteger(saved?.volume)&&saved.volume>0&&saved.volume<=100){
      volume=saved.volume;
      muted=saved.muted===true;
    }
  }catch{}
  function setupMatch(root,m){
    let index=0,dispose=()=>{};
    let questions=m.questions;
    const time=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    const link=([label,url])=>`<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`;
    const heading=()=>back+`<div class="label">${m.event} · Patch ${m.patch}</div><h1>${m.teams}</h1>`;
    function finish(){
      root.innerHTML=heading()+`<div class="pro-round"><div>
        <div class="meta">Allenamento completato</div><h2>${m.result}</h2>
        <div class="pro-links"><button class="btn">Ripeti le situazioni</button>${replay(m)}</div>
        </div><aside><h3>Analisi e fonti</h3>${m.sources.map(link).join('')}</aside></div>`;
      root.querySelector('button').onclick=()=>{index=0;ask()};
      focusTitle(root);
    }
    function ask(){
      const q=questions[index],video=q.video||m.video;
      const url=t=>'https://www.youtube.com/watch?v='+video+'&t='+t+'s';
      root.innerHTML=heading()+`<div class="pro-round decision"><div>
        <div class="clip-screen"></div>
        <div class="clip-controls"><button class="clip-replay">↺ Rivedi la situazione</button>
        <div class="clip-volume">
          <button type="button" aria-label="Disattiva audio">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="sound-waves"/>
            </svg>
          </button>
          <input type="range" min="0" max="100" aria-label="Volume della clip">
          <span></span>
        </div>
        <span role="status">Pausa automatica a ${time(q.stop)}</span></div>
        <details class="clip-help"><summary>Problemi con il video?</summary>
          <p>${link(['Apri la clip su YouTube',url(q.start)])} e fermala a ${time(q.stop)}.</p>
          <button>Ho fermato il video</button></details>
        <button class="clip-switch">${questions===m.questions?'Altre situazioni dalla partita integrale':'Torna alle clip brevi'} →</button>
        </div><aside>
        <div class="meta">Situazione ${index+1} / ${questions.length} · ${q.side}</div>
        <h2>${q.phase}</h2>
        <p class="clip-intro">Avvia la clip. Alla pausa, confrontatevi sulla prossima mossa.</p>
        <div class="clip-call" hidden>
          <p>${q.prompt}</p>
          <label>La vostra chiamata <span>· facoltativa</span>
          <textarea rows="3" placeholder="Cosa fate e perché?"></textarea></label>
          <button class="btn show-play">Guarda i pro →</button>
        </div>
        <div class="clip-outcome" hidden>
          <h3>La scelta dei pro</h3><p>${q.why}</p>
          <button class="btn continue">${index+1===questions.length?'Risultato e fonti':'Prossima situazione'} →</button>
        </div></aside></div>`;
      focusTitle(root);
      const get=s=>root.querySelector(s);
      const screen=get('.clip-screen'),status=get('[role=status]'),help=get('.clip-help');
      const call=get('.clip-call'),show=get('.show-play'),outcome=get('.clip-outcome');
      const field=get('textarea'),key='cataclysm.clip.'+video+'.'+q.stop;
      try{field.value=sessionStorage.getItem(key)||''}catch{}
      field.oninput=()=>{try{sessionStorage.setItem(key,field.value)}catch{}};
      let player,ready=false,manual=false,phase='watch',timer,disposed=false;
      const audio=get('.clip-volume'),slider=audio.querySelector('input'),mute=audio.querySelector('button');
      function syncVolume(save=false){
        const level=muted?0:volume;
        slider.value=level;
        slider.setAttribute('aria-valuetext',level+'%');
        audio.querySelector('span').textContent=level+'%';
        mute.title=muted?'Riattiva audio':'Disattiva audio';
        mute.setAttribute('aria-label',mute.title);
        mute.querySelector('.sound-waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':
          level<50?'M16 9q3 3 0 6':'M16 9q3 3 0 6M19 6q6 6 0 12');
        if(ready){
          player.setVolume(volume);
          if(muted)player.mute();
          else player.unMute();
        }
        if(save)try{localStorage.setItem(audioKey,JSON.stringify({volume,muted}))}catch{}
      }
      slider.oninput=()=>{
        muted=slider.valueAsNumber===0;
        if(!muted)volume=slider.valueAsNumber;
        syncVolume(true);
      };
      mute.onclick=()=>{muted=!muted;syncVolume(true)};
      syncVolume();
      function fallback(){
        if(disposed)return;
        help.open=true;
        status.textContent='Pausa manuale a '+time(q.stop);
      }
      let timeout=setTimeout(fallback,12000);
      function externalOnly(message){
        if(disposed)return;
        clearTimeout(timeout);
        clearInterval(timer);
        ready=false;
        manual=true;
        player?.destroy?.();
        player=null;
        screen.classList.add('clip-unavailable');
        audio.hidden=true;
        screen.textContent=message;
        if(location.protocol==='http:'||location.protocol==='https:'){
          const retry=document.createElement('button');
          retry.textContent='Riprova qui';
          retry.onclick=()=>{dispose();ask()};
          screen.append(retry);
        }
        fallback();
      }
      let seeking=false;
      dispose=()=>{
        disposed=true;
        clearInterval(timer);clearTimeout(timeout);
        player?.destroy?.();
      };
      function pause(){
        clearTimeout(timeout);
        phase='call';
        if(ready)player.pauseVideo();
        status.textContent='In pausa · '+time(q.stop);
        get('.clip-intro').hidden=true;
        call.hidden=false;
        show.textContent="Guarda i pro →";show.hidden=false;
        help.open=false;
        help.querySelector('p').textContent='La giocata riparte da '+time(q.stop)+' e termina a '+time(q.end)+'.';
        help.querySelector('button').textContent='Guarda la giocata su YouTube ↗';
      }
      function compare(){
        clearTimeout(timeout);
        phase='done';
        if(ready)player.pauseVideo();
        status.textContent='Azione conclusa';
        outcome.hidden=false;
        show.textContent='↺ Rivedi la giocata';
        show.hidden=false;
      }
      function play(from,next){
        phase=next;
        if(ready&&!manual){
          const resume=next==='pros'&&Math.abs(player.getCurrentTime()-from)<0.5;
          seeking=!resume;
          if(!resume)player.seekTo(from,true);
          player.playVideo();
          screen.scrollIntoView({block:'nearest'});
        }else window.open(url(from),'_blank','noopener');
      }
      get('.clip-replay').onclick=()=>{
        outcome.hidden=call.hidden=true;
        get('.clip-intro').hidden=false;
        help.querySelector('p').innerHTML=link(['Apri la clip su YouTube',url(q.start)])+' e fermala a '+time(q.stop)+'.';
        help.querySelector('button').textContent='Ho fermato il video';
        status.textContent='Pausa a '+time(q.stop);
        play(q.start,'watch');
      };
      help.querySelector('button').onclick=()=>{
        manual=true;
        clearTimeout(timeout);
        if(phase==='watch')pause();
        else{
          window.open(url(q.stop),'_blank','noopener');
          compare();
        }
      };
      show.onclick=()=>{
        show.hidden=true;
        status.textContent='La giocata dei pro';
        play(q.stop,'pros');
        if(!ready||manual)compare();
      };
      get('.continue').onclick=()=>{
        dispose();
        if(++index===questions.length)finish();else ask();
      };
      get('.clip-switch').onclick=()=>{
        dispose();
        questions=questions===m.questions?m.fullQuestions:m.questions;
        index=0;
        ask();
      };
      if(!['https:','http:'].includes(location.protocol)){
        externalOnly('Per la pausa automatica, apri il sito con “Avvia Cataclysm.cmd”. Da un file locale puoi seguire la clip su YouTube.');
        return;
      }
      youtube().then(YT=>{
        if(disposed||!screen.isConnected)return;
        const frame=document.createElement('iframe');
        frame.title=m.teams+' · '+q.phase;
        frame.referrerPolicy='strict-origin-when-cross-origin';
        frame.allow='autoplay; encrypted-media; picture-in-picture';
        const params=new URLSearchParams({enablejsapi:1,origin:location.origin,start:q.start,
          playsinline:1,rel:0,fs:0,disablekb:1,controls:0});
        frame.src='https://www.youtube.com/embed/'+video+'?'+params;
        screen.replaceChildren(frame);
        player=new YT.Player(frame,{
          events:{
            onReady:()=>{
              if(disposed)return;
              ready=true;clearTimeout(timeout);
              syncVolume();
              timer=setInterval(()=>{
                if(disposed||!screen.isConnected||!ready||manual)return;
                const t=player.getCurrentTime();
                if(seeking){
                  if(Math.abs(t-(phase==='watch'?q.start:q.stop))>4)return;
                  seeking=false;
                }
                if(phase==='watch'&&t>=q.stop)pause();
                if(phase==='pros'&&t>=q.end)compare();
              },80);
            },
            onStateChange:e=>{
              if(disposed)return;
              clearTimeout(timeout);
              if(e.data===3&&!manual)timeout=setTimeout(fallback,10000);
              if(e.data!==1)return;
              if(manual||phase==='call'||phase==='done')e.target.pauseVideo();
            },
            onError:e=>externalOnly(e.data===153
              ?'YouTube non ha ricevuto l’indirizzo del sito (errore 153). Prova ad aprire questa pagina nel browser esterno oppure usa la clip qui sotto.'
              :'YouTube non riesce a riprodurre la clip in questa pagina (errore '+e.data+').')
          }
        });
      }).catch(()=>externalOnly('Player non disponibile. Puoi continuare su YouTube.'));
    }
    window.addEventListener('hashchange',()=>dispose(),{once:true});
    ask();
  }
  function teams(picks){
    return '<div class="sim-pair">'+sides.map((side,n)=>`
      <section class="sim-team"><h3>Squadra ${side}</h3>
        ${lanes.map((lane,i)=>`<div><small>${lane}</small>${face(picks[n*5+i])}</div>`).join('')}
      </section>`).join('')+'</div>';
  }
  function editor(){
    const bans=n=>`<div class="draft-bans"><h3>Squadra ${sides[n]} · Ban</h3>
        ${Array.from({length:5},(_,i)=>`<div class="draft-place">
          <button data-slot="${10+n*5+i}"><span class="slot-face"></span></button>
          <button class="unset" hidden aria-label="Rimuovi ban ${i+1} squadra ${sides[n]}">×</button>
        </div>`).join('')}
      </div>`;
    const team=n=>`<section class="draft-side" aria-label="Squadra ${sides[n]}">
      ${lanes.map((lane,i)=>`<div class="draft-place">
        <button data-slot="${n*5+i}"><img class="draft-role-icon" src="positions/icon-position-${positionIds[lane]}-${n===0?'blue':'red'}.png" alt="" draggable="false"><small>${lane}</small><span class="slot-face"></span></button>
        <button class="unset" hidden aria-label="Libera ${lane} squadra ${sides[n]}">×</button>
      </div>`).join('')}</section>`;
    return `<aside class="draft-tools" aria-labelledby="tools-title">
      <h2 id="tools-title">Strumenti</h2>
      <button type="button" class="draft-reset">Reset draft</button>
      <button type="button" class="map-open" aria-haspopup="dialog">Mappa</button>
      <button type="button" class="notes-toggle" aria-expanded="false" aria-controls="draft-notes">Appunti</button>
      <div id="draft-notes" hidden>
        <textarea aria-label="Appunti" placeholder="Annota le risposte dei giocatori…" rows="12"></textarea>
        <small aria-live="polite"></small>
        <button type="button" class="notes-download">Scarica appunti (.txt)</button>
        <button type="button" class="notes-restore" hidden>Ripristina appunti</button>
        <button type="button" class="notes-clear">Cancella appunti</button>
      </div>
    </aside>
      <div class="draft-board">${team(0)}${team(1)}
        <section class="draft-pool" aria-label="Campioni">
          <div class="pool-tools"><input type="search" placeholder="Cerca un campione" aria-label="Cerca un campione">
          <span role="status"></span></div>
          <div class="pool-filters" role="group" aria-label="Filtra per ruolo">
            ${['All',...lanes].map(lane=>`<button data-lane="${lane}" aria-pressed="${lane==='All'}">${lane}</button>`).join('')}
          </div>
          <div class="sim-results">${ids.map(id=>`<button data-pick="${id}" draggable="true">${face(id)}</button>`).join('')}
          <p hidden>Nessun campione trovato.</p></div>
        </section>
        <div class="ban-row">${bans(0)}${bans(1)}</div>
      </div>`;
  }
  let notesText='', backup='', unsaved=false;
  window.addEventListener('beforeunload',event=>{
    if(unsaved){event.preventDefault();event.returnValue=true}
  });
  function setupNotes(root){
    const storageKey='cataclysm.draft.notes';
    const backupKey=storageKey+'.backup';
    const toggle=root.querySelector('.notes-toggle');
    const panel=root.querySelector('#draft-notes');
    const field=panel.querySelector('textarea');
    const hint=panel.querySelector('small');
    const clear=panel.querySelector('.notes-clear');
    const download=panel.querySelector('.notes-download');
    const restore=panel.querySelector('.notes-restore');
    const fallback='Salvataggio non riuscito. Scarica una copia prima di uscire.';
    let storageUnavailable=false;
    function refreshNotes(){
      clear.disabled=download.disabled=!notesText;
      restore.hidden=!backup || backup===notesText;
      hint.textContent=unsaved||storageUnavailable?fallback:notesText?'Appunti salvati in questo browser.':
        backup?'Puoi ripristinare gli ultimi appunti cancellati.':'Salvataggio automatico in questo browser.';
    }
    function persist(previous){
      if(previous)backup=previous;
      try {
        const current=localStorage.getItem(storageKey);
        if(current && current!==previous && current!==lastSaved && current!==notesText)backup=current;
        if(backup)localStorage.setItem(backupKey,backup);
        localStorage.setItem(storageKey,notesText);
        lastSaved=notesText;
        unsaved=storageUnavailable=false;
      } catch {unsaved=true}
      refreshNotes();
    }
    let lastSaved='';
    if(!unsaved){
      try {
        lastSaved=localStorage.getItem(storageKey)??'';
        notesText=lastSaved;
        backup=localStorage.getItem(backupKey)??'';
        const legacy=sessionStorage.getItem(storageKey);
        if(legacy){
          notesText=legacy;
          persist(lastSaved && lastSaved!==legacy ? lastSaved : '');
          if(!unsaved)sessionStorage.removeItem(storageKey);
        }
      } catch {storageUnavailable=true}
    }
    field.value=notesText;
    refreshNotes();
    let replacing=false;
    field.onbeforeinput=()=>{replacing=field.selectionEnd-field.selectionStart>1};
    field.oninput=()=>{
      const old=notesText;
      notesText=field.value;
      persist(old.trim() && (replacing || !notesText.trim() || old.length-notesText.length>1) ? old : '');
      replacing=false;
    };
    download.onclick=()=>{
      const file=new Blob(['\uFEFF',field.value],{type:'text/plain;charset=utf-8'});
      const link=document.createElement('a');
      link.href=URL.createObjectURL(file);
      link.download='Cataclysm-appunti-'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    restore.onclick=()=>{
      if(notesText && !confirm('Ripristinare la copia precedente? Il testo attuale resterà recuperabile.'))return;
      const old=notesText;
      field.value=notesText=backup;
      persist(old);
      field.focus();
    };
    toggle.onclick=()=>{
      panel.hidden=!panel.hidden;
      toggle.setAttribute('aria-expanded',String(!panel.hidden));
      if(!panel.hidden)field.focus();
    };
    panel.onkeydown=e=>{
      if(e.key==='Escape'){toggle.click();toggle.focus()}
    };
    clear.onclick=()=>{
      if(!confirm('Cancellare gli appunti? Potrai recuperare questa copia con “Ripristina appunti”.'))return;
      field.value='';
      field.oninput();
      field.focus();
    };
  }
  function setupEditor(root){
    setupNotes(root);
    // 0–9 ruoli, 10–19 ban. In ogni gruppo prima Blu e poi Rossa.
    const slots=[...root.querySelectorAll('[data-slot]')].sort((a,b)=>a.dataset.slot-b.dataset.slot);
    setupDraftMap(root,slots.slice(0,10),lanes);
    const picks=Array(slots.length).fill(null);
    const isBan=i=>i>=10;
    const label=i=>sides[Math.floor((i%10)/5)]+' · '+(isBan(i)?'Ban '+(i%5+1):lanes[i%5]);
    const pool=[...root.querySelectorAll('[data-pick]')];
    const search=root.querySelector('input');
    const results=root.querySelector('.sim-results');
    const filters=root.querySelectorAll('[data-lane]');
    // Stesse liste delle statistiche di ruolo, con i due ADC assenti dal manuale.
    const byLane=new Map(lanes.map(lane=>{
      const rows=roleStats[lane.toLowerCase()] || rankedStats;
      const names=new Set(rows.map(([name])=>name==='Nunu & Willump'?draftNames.Nunu:name));
      return [lane,names];
    }));
    byLane.get('ADC').add('Nilah').add('Samira');
    let activeLane='All';
    let followSlot=false;
    const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
    let selected=0, dragging=null;
    function filter(){
      const query=clean(search.value);
      let count=0;
      for(const button of pool){
        const name=draftNames[button.dataset.pick];
        button.hidden=(activeLane!=='All' && !byLane.get(activeLane).has(name)) || !clean(name).includes(query);
        if(!button.hidden)count++;
      }
      results.querySelector('p').hidden=count!==0;
      results.scrollTop=0;
    }
    function setLane(lane){
      activeLane=lane;
      filters.forEach(item=>item.setAttribute('aria-pressed',String(item.dataset.lane===lane)));
      filter();
    }
    function update(){
      if(followSlot)setLane(selected<0||isBan(selected)?'All':lanes[selected%lanes.length]);
      slots.forEach((button,i)=>{
        const id=picks[i];
        button.setAttribute('aria-pressed',String(i===selected));
        button.setAttribute('aria-label',label(i)+' · '+(draftNames[id]||'Vuoto'));
        button.draggable=!!id;
        button.nextElementSibling.hidden=!id;
        if(button.dataset.current!==(id||'')){
          button.dataset.current=id||'';
          button.title=id?draftNames[id]:label(i);
          if(isBan(i))button.dataset.number=String(i%5+1);
          button.querySelector('.slot-face').innerHTML=id?face(id):'';
        }
      });
      for(const button of pool){
        button.disabled=picks.includes(button.dataset.pick);
        button.classList.toggle('banned',isBan(picks.indexOf(button.dataset.pick)));
        button.draggable=!button.disabled;
      }
      root.querySelector('[role=status]').textContent=selected>=0?label(selected):
        picks.includes(null)?'Pick completi':'Draft completa';
    }
    function assign(id,index){
      if(index<0||!ids.includes(id))return;
      const previous=picks.indexOf(id);
      if(previous===index || (previous>=0 && isBan(previous)!==isBan(index)))return;
      if(previous>=0)picks[previous]=picks[index];
      picks[index]=id;
      const start=isBan(index)?10:0;
      selected=-1;
      for(let step=1;step<=10;step++){
        const next=start+(index+step)%10;
        if(!picks[next]){selected=next;break}
      }
      if(selected<0 && isBan(index))selected=picks.indexOf(null);
      if(search.value){search.value='';if(!followSlot)filter()}
      update();
    }
    search.oninput=filter;
    root.onclick=e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.matches('.draft-reset')){
        endDrag();
        picks.fill(null);
        selected=0;
        followSlot=false;
        search.value='';
        setLane('All');
        update();
      }else if(button.matches('[data-lane]')){
        followSlot=false;
        setLane(button.dataset.lane);
      }else if(button.matches('[data-pick]')){
        if(selected<0){root.querySelector('[role=status]').textContent='Seleziona un ruolo o un ban';return}
        assign(button.dataset.pick,selected);
        if(e.detail===0)search.focus();
      }else if(button.matches('[data-slot]')){
        selected=Number(button.dataset.slot);
        followSlot=true;
        search.value='';
        update();
      }else if(button.matches('.unset')){
        selected=Number(button.previousElementSibling.dataset.slot);
        picks[selected]=null;
        if(isBan(selected)){followSlot=true;search.value=''}
        update();
        slots[selected].focus({preventScroll:true});
      }
    };
    root.ondragstart=e=>{
      const button=e.target.closest('button[draggable=true]');
      if(!button){e.preventDefault();return}
      dragging=button.dataset.pick||picks[button.dataset.slot];
      e.dataTransfer.setData('text/plain',dragging);
      e.dataTransfer.effectAllowed='move';
    };
    root.ondragover=e=>{
      const slot=e.target.closest('[data-slot]');
      if(!dragging||!slot)return;
      const source=picks.indexOf(dragging);
      if(source>=0 && isBan(source)!==isBan(Number(slot.dataset.slot)))return;
      e.preventDefault();
      slot.classList.add('over');
    };
    root.ondragleave=e=>{
      const slot=e.target.closest('[data-slot]');
      if(slot&&!slot.contains(e.relatedTarget))slot.classList.remove('over');
    };
    function endDrag(){
      dragging=null;
      slots.forEach(slot=>slot.classList.remove('over'));
    }
    root.ondragend=endDrag;
    root.ondrop=e=>{
      const slot=e.target.closest('[data-slot]');
      if(!dragging||!slot)return;
      e.preventDefault();
      assign(dragging,Number(slot.dataset.slot));
      endDrag();
    };
    update();
  }
  function focusTitle(root){
    decorateGameMentions(root);
    root.querySelector('h1').tabIndex=-1;
    root.querySelector('h1').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  function setupQuiz(root){
    let index=0,score=0;
    function question(){
      const draft=drafts[index];
      root.innerHTML=back+`<div class="label">Simulazione draft · Quiz ${index+1} / ${drafts.length}</div>
        <h1>Chi vince?</h1><p>Quale composizione è favorita in teoria, a parità di abilità dei giocatori?</p>
        ${teams(draft.picks)}
        <div class="sim-vote">${sides.map((side,i)=>`<button class="btn" data-vote="${i}">Squadra ${side}</button>`).join('')}</div>
        <div class="sim-feedback" role="status"></div>`;
      focusTitle(root);
      const vote=root.querySelector('.sim-vote');
      vote.onclick=event=>{
        const button=event.target.closest('[data-vote]');
        if(!button||button.disabled)return;
        const correct=Number(button.dataset.vote)===draft.answer;
        if(correct)score++;
        vote.querySelectorAll('button').forEach(b=>{b.disabled=true});
        const feedback=root.querySelector('.sim-feedback');
        const last=index===drafts.length-1;
        feedback.innerHTML=`<h3>${correct?'Risposta corretta':'Risposta diversa'} · ${score}/${index+1}</h3>
          <p>Secondo chi ha creato la draft, la favorita è la squadra ${sides[draft.answer]}.</p>
          ${draft.note?'<p class="sim-explanation"></p>':''}
          <button class="btn">${last?'Riprova il quiz':'Prossima draft →'}</button>`;
        if(draft.note)feedback.querySelector('.sim-explanation').textContent=draft.note;
        decorateGameMentions(feedback);
        const next=feedback.querySelector('button');
        next.onclick=()=>{if(last){score=0;index=0}else index++;question()};
        next.focus();
        feedback.scrollIntoView({block:'nearest'});
      };
    }
    question();
  }
  function render(topic){
    if(Object.hasOwn(matches,topic))return '';
    if(topic==='crea')return editor();
    if(topic!=='quiz')return menu();
    drafts=load();
    return drafts.length?'':back+`<div class="label">Simulazione draft</div><h1>Quiz</h1>
      <p>Nessun quiz disponibile al momento.</p>`;
  }
  function mount(topic){
    const root=document.querySelector('.simulation');
    if(Object.hasOwn(matches,topic))setupMatch(root,matches[topic]);
    if(topic==='crea')setupEditor(root);
    if(topic==='quiz'&&drafts.length)setupQuiz(root);
  }
  return {render,mount};
})();
