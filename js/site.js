// theme: dark by default, remembered per browser
(function(){
  var saved=null; try{saved=localStorage.getItem('theme');}catch(e){}
  if(saved==='light'||saved==='dark'){document.documentElement.setAttribute('data-theme',saved);}
  document.addEventListener('DOMContentLoaded',function(){
    document.documentElement.classList.remove('no-js');
    var btn=document.getElementById('theme-toggle');
    function label(){var t=document.documentElement.getAttribute('data-theme')||'dark';btn.textContent=(t==='dark'?'Light mode':'Dark mode');}
    if(btn){label();btn.addEventListener('click',function(){var t=document.documentElement.getAttribute('data-theme')||'dark';var n=(t==='dark'?'light':'dark');document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('theme',n);}catch(e){}label();});}
    var tl=document.getElementById('timeline'); if(tl){buildTimeline(tl);}
    setupLightbox(); setupCollab();
  });
  // collaborators: repeat the list until it overfills the band, then let the CSS slide it by exactly one list
  function setupCollab(){
    var s=document.querySelector('.collab'); if(!s) return;
    var still=window.matchMedia('(prefers-reduced-motion: reduce)'), track=s.querySelector('.collab-track'), list=track.querySelector('ul');
    function build(){
      while(track.children.length>1) track.removeChild(track.lastChild);
      s.classList.toggle('run',!still.matches);
      if(still.matches) return;
      var w=list.offsetWidth, n=Math.ceil(track.parentNode.offsetWidth/w)+1;
      for(var i=1;i<n;i++){ var c=list.cloneNode(true); c.setAttribute('aria-hidden','true'); track.appendChild(c); }
      track.style.setProperty('--n',n); track.style.setProperty('--t',Math.round(w/38)+'s');
    }
    // pointing at the line holds it (CSS); on a touch screen a tap holds it and a second tap lets it go
    track.parentNode.addEventListener('click',function(){ if(window.matchMedia('(hover: none)').matches) s.classList.toggle('paused'); });
    var last=0; window.addEventListener('resize',function(){ if(window.innerWidth!==last){ last=window.innerWidth; build(); } });
    if(still.addEventListener) still.addEventListener('change',build);
    last=window.innerWidth; build();
  }
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function figure(it){
    return '<figure class="tl-fig"><button type="button" class="zoom" data-title="'+esc(it.full||it.title)+'"'+(it.zoom?' data-full="'+esc(it.zoom)+'"':'')+(it.credit?' data-credit="'+esc(it.credit)+'"':'')+' aria-label="Enlarge figure: '+esc(it.alt||it.title)+'">'
      +'<img loading="lazy" width="'+(+it.w||1200)+'" height="'+(+it.h||600)+'" src="'+esc(it.img)+'" alt="'+esc(it.alt||'')+'"></button>'
      +(it.credit?'<figcaption>'+esc(it.credit)+'</figcaption>':'')+'</figure>';
  }
  // keep hyphenated names (Diff-SPORT, Policy-DRIFT, APS-DFD) on one line
  function head(t){return esc(t).replace(/[A-Za-z]+-[A-Z]{3,}/g,'<span class="nb">$&</span>');}
  function plate(it){
    var k=it.logos?it.logos.map(function(l){return '<img src="assets/logo/'+esc(l)+'" alt="">';}).join(''):it.mark?'<b>'+esc(it.mark)+'</b>':'';
    return k?'<div class="plate-logo'+((it.logos||[]).length>1?' two':'')+(it.fill?' fill':it.cover?' cover':'')+'" aria-hidden="true">'+k+'</div>':'';
  }
  // highlights and one-line entries show their logos straight on the page: dark/ holds the versions for the black theme
  var DARK=/^(nvidia|coreweave|physicsx|argonne|aps|mines-psl|x|zeus|nal|diat|pune|gtc)\./, ASIS=/^(nypost|ncp-agentic)\./;
  function bare(it){
    return it.logos?'<div class="logos" aria-hidden="true">'+it.logos.map(function(l){var d=DARK.test(l),c=l.split('.')[0];
      if(ASIS.test(l)) return '<img class="'+c+'" src="assets/logo/'+esc(l)+'" alt="">';
      return '<img class="on-dark'+(d?'':' mono')+' '+c+'" src="assets/logo/'+(d?'dark/':'')+esc(l)+'" alt=""><img class="on-light '+c+'" src="assets/logo/'+esc(l)+'" alt="">';}).join('')+'</div>':'';
  }
  function buildTimeline(tl){
    fetch('data/timeline.json').then(function(r){return r.json();}).then(function(items){
      items.sort(function(a,b){return a.sort<b.sort?1:-1;});
      var html='',lastYear='',n=0,k=0,s=0;
      items.forEach(function(it){
        var links=(it.links||[]).map(function(l){return '<a href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.label)+'</a>';}).join('');
        var y=it.sort.slice(0,4);
        if(y!==lastYear){html+=(lastYear?'</div></section>':'')+'<section class="tl-year"><h3 class="year-mark"><span>'+y+'</span></h3><div class="tl-set">';lastYear=y;}
        // the card is a headline; the paper's name, people, text and figure open on hover, tap or Enter
        var more=(it.full?'<p class="full">'+esc(it.full)+'</p><p class="org">'+esc(it.venue)+'</p>':'')+(it.org?'<p class="org">'+esc(it.org)+'</p>':'')+(it.text?'<p>'+esc(it.text)+'</p>':'')+(it.img&&it.level!==1?figure(it):'')+(it.photo?figure(it.photo):'');
        // level 1: figure on one side of the spine, headline on the other; level 3: one line and a small logo; details open on demand
        var side=it.level===1?(k++%2?'flip':''):(s++%2?'left':'right');
        html+='<article class="tl-item '+'l'+(it.level||2)+' '+side+'"><div class="tl-dot" aria-hidden="true"></div>'+(it.level===1&&it.img?figure(it):'')+'<div class="tl-card'+(more?' has-more':'')+'">'+(it.level?bare(it):plate(it))
          +'<div class="tl-main"><div class="tl-when">'+esc(it.date)+'</div>'
          +'<h4>'+(more?'<button type="button" class="tl-open" aria-expanded="false" aria-controls="m'+n+'">'+head(it.title)+'</button>':head(it.title))+'</h4>'
          +(it.line?'<p class="tl-line">'+esc(it.line)+'</p>':'')+(links?'<div class="plinks">'+links+'</div>':'')+'</div>'
          +(more?'<div class="tl-more" id="m'+n+'">'+more+'</div>':'')+'</div></article>'; n++;
      });
      tl.innerHTML=html+'</div></section>'; tl.style.minHeight='0'; setupCards(tl); tighten(tl);
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){tighten(tl);});
      window.addEventListener('resize',function(){tighten(tl);});
      tl.addEventListener('load',function(e){if(e.target.closest('.l3 .logos')) tighten(tl);},true);
      var els=tl.querySelectorAll('.tl-item');
      if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('visible');});return;}
      var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}});},{threshold:0.05});
      els.forEach(function(e){io.observe(e);});
    }).catch(function(){tl.innerHTML='<p class="muted">Timeline could not be loaded.</p>';});
  }
  // one-line entries: make the text box as narrow as its wrapped text, so the logo sits right beside it
  function tighten(tl){
    tl.querySelectorAll('.l3 .logos').forEach(function(g){
      var m=g.parentNode.querySelector('.tl-main'), r=document.createRange(), a=Infinity, b=-Infinity; m.style.width='';
      r.selectNodeContents(m);
      var w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT), t;
      while((t=w.nextNode())){ r.selectNodeContents(t); [].forEach.call(r.getClientRects(),function(c){ if(c.width){ a=Math.min(a,c.left); b=Math.max(b,c.right); } }); }
      if(b>a) m.style.width=Math.ceil(b-a+1)+'px';
    });
  }
  // hover is CSS only; a click, tap or Enter pins a card open, Esc or a click elsewhere closes it
  function setupCards(tl){
    function set(card,on){ card.classList.toggle('open',on); card.querySelector('.tl-open').setAttribute('aria-expanded',on); }
    function closeAll(but){ tl.querySelectorAll('.tl-card.open').forEach(function(c){ if(c!==but) set(c,false); }); }
    document.addEventListener('click',function(e){
      if(e.target.closest('dialog')) return;
      var card=e.target.closest('.tl-card.has-more');
      if(!card||!tl.contains(card)){ closeAll(); return; }
      if(e.target.closest('a,.zoom')) return;
      closeAll(card); set(card,!card.classList.contains('open'));
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!document.querySelector('dialog[open]')) closeAll(); });
  }
  // open any .zoom figure large in a native dialog (Esc, the button or a click outside closes it)
  function setupLightbox(){
    var d=document.createElement('dialog'); if(!d.showModal) return;
    d.className='lightbox'; d.setAttribute('aria-label','Enlarged figure');
    d.innerHTML='<img alt=""><div class="row"><p></p><button type="button">Close</button></div>'; document.body.appendChild(d);
    var img=d.querySelector('img'), cap=d.querySelector('p');
    d.querySelector('button').addEventListener('click',function(){d.close();});
    d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
    document.addEventListener('click',function(e){ var b=e.target.closest('.zoom'); if(!b) return;
      var t=b.querySelector('img'); img.src=b.dataset.full||t.src; img.alt=t.alt;
      cap.textContent=b.dataset.title+(t.alt?'. '+t.alt+'.':'')+(b.dataset.credit?' '+b.dataset.credit:''); d.showModal(); });
  }
})();
