// Armá tu caja de Navidad — página navidad.html (ES) / natale.html (IT)
(function(){
  const root = document.getElementById('xmas-builder');
  if(!root) return;

  // ---- configuración (editar acá) ----
  const BOX = { slots: 7, price: 20 };
  const SURPRISE = ['bonobon','nutella','brownierojo','frutal','praline','chocotorta','lemon'];
  // type: línea chiquita arriba del nombre (solo cuando el nombre no dice qué alfajor es)
  const FLAVORS = [
    { id:'bonobon', cls:'alf-bonobon',
      es:{ name:'Alfajor Bonobón', short:'Bonobón', desc:'Tapas de chocolate, un relleno cremoso de Bonobón y un baño de chocolate.' },
      it:{ name:'Alfajor Bonobón', short:'Bonobón', desc:'Biscotti al cioccolato, un ripieno cremoso al Bonobón (il cioccolatino argentino alle arachidi) e una copertura di cioccolato.' } },
    { id:'praline', cls:'alf-praline',
      es:{ name:'Alfajor Praliné', short:'Praliné', desc:'Tapas de chocolate, dulce de leche, garrapiñada de maní y baño de chocolate.' },
      it:{ name:'Alfajor Pralinato', short:'Pralinato', desc:'Biscotti al cioccolato, dulce de leche, arachidi pralinate e copertura di cioccolato.' } },
    { id:'nutella', cls:'alf-nutella',
      es:{ name:'Corazón de Nutella', type:'Alfajor Dulce de Leche & Nutella', short:'Corazón de Nutella', desc:'Tapas de chocolate con un aro de dulce de leche y un corazón de Nutella.' },
      it:{ name:'Cuore di Nutella', type:'Alfajor Dulce de Leche & Nutella', short:'Cuore di Nutella', desc:'Biscotti al cioccolato con un anello di dulce de leche e un cuore di Nutella.' } },
    { id:'brownierojo', cls:'alf-brownierojo',
      es:{ name:'Alfajor Brownie Frutos Rojos', short:'Brownie Frutos Rojos', desc:'Tapas de brownie, dulce de leche y un corazón de reducción de frutos rojos, todo bañado en chocolate blanco.' },
      it:{ name:'Alfajor Brownie ai Frutti Rossi', short:'Brownie Frutti Rossi', desc:'Biscotti di brownie, dulce de leche e un cuore di riduzione ai frutti rossi, il tutto ricoperto di cioccolato bianco.' } },
    { id:'frutal', cls:'alf-frutal',
      es:{ name:'Bosque Nevado', type:'Alfajor Frutal', short:'Bosque Nevado', desc:'Ganache de frutos rojos y reducción de frutos rojos bajo un baño de chocolate blanco.' },
      it:{ name:'Bosco Innevato', type:'Alfajor ai Frutti Rossi', short:'Bosco Innevato', desc:'Ganache e riduzione ai frutti rossi sotto una copertura di cioccolato bianco.' } },
    { id:'chocotorta', cls:'alf-chocotorta',
      es:{ name:'Alfajor Chocotorta', short:'Chocotorta', desc:'La torta más argentina, hecha alfajor: tapas de Chocolinas, café, dulce de leche y queso crema.' },
      it:{ name:'Alfajor Chocotorta', short:'Chocotorta', desc:'La torta più argentina che ci sia, in versione alfajor: biscotti al cioccolato Chocolinas, caffè, dulce de leche e formaggio cremoso.' } },
    { id:'lemon', cls:'alf-lemon',
      es:{ name:'Alfajor Lemon', short:'Lemon', desc:'Ganache de limón fresca y bien cítrica, envuelta en un baño de chocolate blanco.' },
      it:{ name:'Alfajor al Limone', short:'Limone', desc:'Ganache al limone fresca e agrumata, avvolta in una copertura di cioccolato bianco.' } },
    { id:'maicena', cls:'alf-maicena',
      es:{ name:'Alfajor Maicena', short:'Maicena', desc:'El clásico de siempre en formato grande: tapas de maicena que se deshacen, dulce de leche y coco rallado.' },
      it:{ name:'Alfajor di Maicena', short:'Maicena', desc:'Il classico di sempre in formato grande: biscotti di maicena che si sciolgono in bocca, dulce de leche e cocco.' } },
    { id:'chocolate', cls:'alf-mardel',
      es:{ name:'Alfajor Chocolate', short:'Chocolate', desc:'Como nuestros mini Mardel, pero en versión grande: tapas de chocolate, dulce de leche y baño de chocolate negro.' },
      it:{ name:'Alfajor al Cioccolato', short:'Cioccolato', desc:'Come i nostri mini Mardel, ma in versione grande: biscotti al cioccolato, dulce de leche e copertura di cioccolato fondente.' } },
    { id:'blanco', cls:'alf-blanco',
      es:{ name:'Alfajor Brownie Blanco', short:'Brownie Blanco', desc:'Tapas de brownie, dulce de leche y un baño de chocolate blanco.' },
      it:{ name:'Alfajor Brownie Bianco', short:'Brownie Bianco', desc:'Biscotti di brownie, dulce de leche e copertura di cioccolato bianco.' } },
    { id:'negro', cls:'alf-negro',
      es:{ name:'Alfajor Brownie Negro', short:'Brownie Negro', desc:'Tapas de brownie, dulce de leche y baño de chocolate negro.' },
      it:{ name:'Alfajor Brownie Fondente', short:'Brownie Fondente', desc:'Biscotti di brownie, dulce de leche e copertura di cioccolato fondente.' } }
  ];

  const L = (document.documentElement.lang || 'es').slice(0,2) === 'it' ? 'it' : 'es';
  const T = {
    es: {
      boxTitle:'Caja de Navidad', boxSub:`${BOX.slots} alfajores a elección`,
      surprise:'Sorprendeme', surpriseSub:'Te llenamos la caja con 7 sabores distintos, elegidos por nosotras',
      or:'o elegilos vos, uno por uno',
      clear:'Vaciar la caja',
      total:'Precio de la caja', add:'Agregar caja al pedido', added:'¡Caja agregada! ✓',
      missing: n => n === 1 ? 'Te queda 1 lugar en la caja.' : `Te quedan ${n} lugares en la caja.`,
      ready:'¡Caja completa! Lista para regalar.',
      empty:'Tocá + para meter alfajores en la caja. Si te arrepentís, tocá el alfajor en la caja y sale.',
      progress:(a,b)=>`${a} de ${b} alfajores`, seeBox:'Ver caja', band:'Feliz Navidad',
      allergy:'<b>Alergias:</b> todos los alfajores de esta caja pueden contener trazas de maní, coco, nuez y frutos rojos. Si tenés alguna alergia, por favor avisanos en el mensaje del pedido.<br><b>Contienen:</b> gluten, huevo, leche y soja. El Bonobón y el Praliné llevan maní, y el Corazón de Nutella lleva avellanas.'
    },
    it: {
      boxTitle:'Scatola di Natale', boxSub:`${BOX.slots} alfajores a scelta`,
      surprise:'Sorprendimi', surpriseSub:'Riempiamo noi la scatola con 7 gusti diversi, scelti da noi',
      or:'oppure sceglili tu, uno per uno',
      clear:'Svuota la scatola',
      total:'Prezzo della scatola', add:'Aggiungi la scatola all\'ordine', added:'Scatola aggiunta! ✓',
      missing: n => n === 1 ? 'Ti resta 1 posto nella scatola.' : `Ti restano ${n} posti nella scatola.`,
      ready:'Scatola completa! Pronta da regalare.',
      empty:'Tocca + per mettere gli alfajores nella scatola. Se cambi idea, tocca l\'alfajor nella scatola e lo togli.',
      progress:(a,b)=>`${a} di ${b} alfajores`, seeBox:'Vedi scatola', band:'Buon Natale',
      allergy:'<b>Allergie:</b> tutti gli alfajores di questa scatola possono contenere tracce di arachidi, cocco, noci e frutti rossi. Se hai allergie, per favore indicalo nel messaggio dell\'ordine.<br><b>Contengono:</b> glutine, uova, latte e soia. Il Bonobón e il Pralinato contengono arachidi, e il Cuore di Nutella contiene nocciole.'
    }
  }[L];

  const fmt = n => typeof money === 'function' ? money(n) : '€' + n;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fx = id => FLAVORS.find(f=>f.id===id);
  let slots = [];

  const giftSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M2 9h20v-3.2a.8.8 0 0 0-.8-.8H2.8a.8.8 0 0 0-.8.8z"/><path d="M12 5v16"/><path d="M12 5c-1.6-3-5-3.4-5.4-1.4C6.2 5.4 10 5.4 12 5zm0 0c1.6-3 5-3.4 5.4-1.4.4 1.8-3.4 1.8-5.4 1.4z"/></svg>`;

  root.innerHTML = `
    <div class="xmas-config">
      <button type="button" class="xmas-surprise" data-surprise>
        <span class="xmas-surprise-icon">${giftSVG}</span>
        <span class="xmas-surprise-txt"><b>${T.surprise}</b><small>${T.surpriseSub}</small></span>
        <span class="xmas-surprise-arrow" aria-hidden="true">→</span>
      </button>
      <p class="xmas-or"><span>${T.or}</span></p>
      <div class="xmas-flavors">
        ${FLAVORS.map(f=>`<div class="xmas-flavor" data-flavor="${f.id}">
          <span class="xmas-swatch"><span class="alf ${f.cls}"></span></span>
          <div class="xmas-flavor-info">
            ${f[L].type ? `<span class="xmas-flavor-type">${f[L].type}</span>` : ""}
            <span class="xmas-flavor-name">${f[L].name}</span>
            <span class="xmas-flavor-desc">${f[L].desc}</span>
          </div>
          <div class="xmas-qty">
            <button type="button" data-minus aria-label="− ${f[L].name}">−</button>
            <span class="n">0</span>
            <button type="button" data-plus aria-label="+ ${f[L].name}">+</button>
          </div></div>`).join('')}
      </div>
      <p class="xmas-allergy">${T.allergy}</p>
    </div>
    <div class="xmas-stage">
      <div class="xmas-box" data-box>
        <svg class="xmas-bow" viewBox="0 0 88 56" aria-hidden="true">
          <path d="M44 28 C30 6 6 4 8 22 C10 38 30 34 44 28Z" fill="#6D2233"/>
          <path d="M44 28 C58 6 82 4 80 22 C78 38 58 34 44 28Z" fill="#6D2233"/>
          <path d="M40 30 L30 54 L38 50 L42 56 L44 32Z M48 30 L58 54 L50 50 L46 56 L44 32Z" fill="#561A28"/>
          <circle cx="44" cy="28" r="7" fill="#A35563"/>
        </svg>
        <div class="xmas-window" data-window></div>
        <div class="xmas-band">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L17 9 H14 L18 15 H14.5 L19 21 H5 L9.5 15 H6 L10 9 H7Z" fill="#9CC2A6"/><rect x="11" y="21" width="2" height="2" fill="#D9A7A2"/></svg>
          ${T.band} <small>· amélie</small>
        </div>
      </div>
      <div class="xmas-progress">
        <div class="xmas-progress-bar"><i data-bar></i></div>
        <p data-progress></p>
      </div>
      <div class="xmas-foot">
        <div class="xmas-total"><span class="k">${T.total}</span><span class="v">${fmt(BOX.price)}</span></div>
        <button type="button" class="btn xmas-add" data-add-box disabled>${T.add}</button>
        <p class="xmas-hint" data-hint></p>
        <button type="button" class="xmas-link" data-clear>${T.clear}</button>
      </div>
    </div>
    <button type="button" class="xmas-mini" data-mini aria-label="${T.seeBox}">
      <span class="xmas-mini-dots" data-mini-dots></span>
      <span class="xmas-mini-txt" data-mini-txt></span>
      <span class="xmas-mini-see">${T.seeBox} ↑</span>
    </button>`;

  const $ = s => root.querySelector(s);
  const win = $('[data-window]'), box = $('[data-box]'), mini = $('[data-mini]');
  const count = id => slots.filter(s=>s===id).length;

  function render(popIndexes = []){
    win.innerHTML = Array.from({length:BOX.slots}, (_,i)=>{
      const id = slots[i];
      if(!id) return `<span class="xmas-slot"></span>`;
      const f = fx(id);
      return `<button type="button" class="xmas-slot filled" data-slot="${i}" title="${f[L].name}" aria-label="${f[L].name}"><span class="alf ${f.cls} ${popIndexes.includes(i)?'pop':''}"></span></button>`;
    }).join('');

    const full = slots.length >= BOX.slots;
    root.querySelectorAll('.xmas-flavor').forEach(row=>{
      const c = count(row.dataset.flavor);
      row.querySelector('.n').textContent = c;
      row.classList.toggle('on', c > 0);
      row.querySelector('[data-plus]').disabled = full;
      row.querySelector('[data-minus]').disabled = c === 0;
    });
    $('[data-bar]').style.width = (slots.length/BOX.slots*100)+'%';
    $('[data-progress]').textContent = T.progress(slots.length, BOX.slots);
    $('[data-add-box]').disabled = slots.length === 0;
    $('[data-hint]').textContent = full ? T.ready : (slots.length ? T.missing(BOX.slots - slots.length) : T.empty);
    $('[data-clear]').hidden = slots.length === 0;
    box.classList.toggle('full', full);

    $('[data-mini-dots]').innerHTML = Array.from({length:BOX.slots}, (_,i)=> slots[i] ? `<span class="alf ${fx(slots[i]).cls}"></span>` : `<span class="xmas-mini-empty"></span>`).join('');
    $('[data-mini-txt]').textContent = `${slots.length}/${BOX.slots}`;
    mini.classList.toggle('has', slots.length > 0);
  }

  // el alfajor "vuela" hasta su lugar en la caja (solo si la caja se ve en pantalla)
  function fly(fromEl, index, delay=0){
    const target = win.querySelector(`[data-slot="${index}"]`);
    if(reduceMotion || !fromEl || !target) return;
    const b = target.getBoundingClientRect();
    if(b.bottom < 0 || b.top > innerHeight){ target.firstElementChild.classList.add('pop'); return; }
    const a = fromEl.getBoundingClientRect();
    const ghost = document.createElement('span');
    ghost.className = target.firstElementChild.className.replace(' pop','') + ' xmas-ghost';
    const size = Math.min(a.width, a.height, 56) || 40;
    Object.assign(ghost.style, { left:(a.left + a.width/2 - size/2)+'px', top:(a.top + a.height/2 - size/2)+'px', width:size+'px', height:size+'px' });
    target.style.visibility = 'hidden';
    setTimeout(()=>{
      document.body.appendChild(ghost);
      const dx = b.left + b.width/2 - (a.left + a.width/2), dy = b.top + b.height/2 - (a.top + a.height/2);
      const sc = b.width / size;
      ghost.animate([
        { transform:'translate(0,0) scale(1) rotate(0)' },
        { transform:`translate(${dx*0.5}px, ${dy*0.5 - 90}px) scale(${(1+sc)/2}) rotate(-25deg)`, offset:0.5 },
        { transform:`translate(${dx}px, ${dy}px) scale(${sc}) rotate(0)` }
      ], { duration: 560, easing:'cubic-bezier(.45,0,.3,1)' }).onfinish = ()=>{
        ghost.remove(); target.style.visibility = '';
        target.firstElementChild && target.firstElementChild.classList.add('pop');
      };
    }, delay);
  }

  root.addEventListener('click', e=>{
    const row = e.target.closest('.xmas-flavor');
    if(row && e.target.closest('[data-plus]') && slots.length < BOX.slots){
      slots.push(row.dataset.flavor);
      render();
      return fly(row.querySelector('.xmas-swatch .alf'), slots.length-1);
    }
    if(row && e.target.closest('[data-minus]')){
      const i = slots.lastIndexOf(row.dataset.flavor);
      if(i > -1) slots.splice(i,1);
      return render();
    }
    const slot = e.target.closest('[data-slot]');
    if(slot){ slots.splice(+slot.dataset.slot,1); return render(); }

    const sBtn = e.target.closest('[data-surprise]');
    if(sBtn){
      slots = SURPRISE.slice(0, BOX.slots);
      render();
      sBtn.classList.remove('boom'); void sBtn.offsetWidth; sBtn.classList.add('boom');
      // en celular la caja está arriba: subimos para que vean cómo se llena
      const bb = box.getBoundingClientRect();
      if(bb.top < 0 || bb.bottom > innerHeight){
        box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block:'center' });
        slots.forEach((_,i)=> win.querySelector(`[data-slot="${i}"] .alf`).classList.add('pop'));
        win.querySelectorAll('.alf').forEach((a,i)=> a.style.animationDelay = (250 + i*90)+'ms');
      } else {
        slots.forEach((_,i)=> fly(sBtn.querySelector('.xmas-surprise-icon'), i, i*110));
      }
      return;
    }
    if(e.target.closest('[data-clear]')){ slots = []; return render(); }
    if(e.target.closest('[data-mini]')){ return box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block:'center' }); }

    const addBtn = e.target.closest('[data-add-box]');
    if(addBtn && slots.length){
      const detail = FLAVORS.filter(f=>count(f.id)).map(f=>`${count(f.id)} ${f[L].short}`).join(', ');
      const id = 'caja-navidad-' + FLAVORS.map(f=>f.id+count(f.id)).join('-');
      if(typeof addToCart === 'function') addToCart(id, `${T.boxTitle}: ${detail}`, BOX.price, null);
      addBtn.textContent = T.added;
      setTimeout(()=>{ addBtn.textContent = T.add; slots = []; render(); }, 1500);
    }
  });

  // barrita con el resumen de la caja: aparece en celular cuando la caja queda fuera de pantalla
  if('IntersectionObserver' in window){
    new IntersectionObserver(([en])=> mini.classList.toggle('show', !en.isIntersecting), { threshold: 0.15 }).observe(box);
  }

  // altura de la barra de arriba (para ubicar el resumen flotante)
  const setTop = ()=>{ const tb = document.querySelector('.topbar'); if(tb) document.documentElement.style.setProperty('--xmas-top', tb.offsetHeight+'px'); };
  setTop(); addEventListener('resize', setTop);

  // nieve en la portada
  const snow = document.querySelector('.xmas-hero-snow');
  if(snow && !reduceMotion){
    for(let i=0;i<22;i++){
      const d = document.createElement('i'), s = 3+Math.random()*5;
      Object.assign(d.style, { left:(Math.random()*100)+'%', width:s+'px', height:s+'px',
        animationDuration:(8+Math.random()*10)+'s', animationDelay:(-Math.random()*18)+'s' });
      snow.appendChild(d);
    }
  }

  render();
})();
