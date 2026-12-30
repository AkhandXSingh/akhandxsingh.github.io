(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const clamp = (n,lo,hi) => Math.max(lo,Math.min(hi,n));

  // Show the opening animation once per tab, leaving deep links alone.
  const intro = $('#intro');
  if (intro && root.classList.contains('loading')) {
    const counter = $('.meter b');
    const start = performance.now();
    let ready = false;
    Promise.all([document.fonts.ready, $('.portrait-stage img').decode()]).catch(() => {}).finally(()=>ready=true);
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / 920, ready || elapsed > 1450 ? 1 : .94);
      counter.textContent = Math.round(100 * (1 - (1 - progress) ** 1.4));
      if (progress < 1) return requestAnimationFrame(tick);
      try { sessionStorage.setItem('intro-played', '1') } catch {}
      setTimeout(()=>{
        root.classList.add('playing');
        root.classList.remove('loading');
        setTimeout(()=>{intro.remove(); root.classList.remove('playing')},1900);
      },90);
    }
    requestAnimationFrame(tick);
  } else intro?.remove();

  const theme = $('#theme');
  if (!theme) return;
  function updateTheme(){
    const dark = root.dataset.theme==='dark';
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    $('meta[name=theme-color]').content = dark ? '#0c0c0e' : '#f7f6f2';
  }
  updateTheme();
  theme.addEventListener('click',()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try { localStorage.setItem('portfolio-theme',root.dataset.theme) } catch {}
    updateTheme();
  });

  const menu=$('#menu'), trigger=$('#open-menu'), mast=$('.mast');
  trigger.addEventListener('click',()=>{
    trigger.setAttribute('aria-expanded','true');
    menu.showModal();
  });
  menu.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
  menu.addEventListener('click',event=>{
    const rect = menu.getBoundingClientRect();
    if (event.target.closest('a,button') || event.clientX<rect.left || event.clientX>rect.right ||
      event.clientY<rect.top || event.clientY>rect.bottom) menu.close();
  });
  mast.addEventListener('focusin',()=>mast.classList.remove('away'));

  const copy = $('#copy');
  let reset;
  copy?.addEventListener('click',async event=>{
    event.preventDefault();
    const status=copy.nextElementSibling, value=copy.dataset.value;
    const original= status.dataset.initial || (status.dataset.initial=status.innerText);
    let success=false;
    try { await navigator.clipboard.writeText(value); success=true }
    catch {
      const selection=getSelection();
      const range=document.createRange();
      range.selectNodeContents(copy);
      selection.removeAllRanges();
      selection.addRange(range);
      try { success=document.execCommand('copy') } catch {}
      if (success) selection.removeAllRanges();
    }
    status.textContent = success ? (value.includes('@') ? 'Email copied!' : 'Link copied!') : 'Text selected. Use Copy to save it.';
    clearTimeout(reset);
    reset=setTimeout(()=>status.textContent=original,2600);
  });

  if ('IntersectionObserver' in window && !reduce.matches){
    const reveal=new IntersectionObserver(entries=>{
      for(const item of entries) if (item.isIntersecting){
        item.target.classList.remove('waiting');
        reveal.unobserve(item.target);
      }
    },{rootMargin:'0px 0px -3%'});
    all('.reveal').forEach(el=>{
      if(el.getBoundingClientRect().top>innerHeight*.95){
        el.classList.add('waiting');
        reveal.observe(el);
      }
    });
  }

  const statement=$('.statement'), topLink=$('.to-top'), red=$('.red');
  const filterGroup = $('.filters');
  if (filterGroup) {
    const buttons = all('[data-filter]');
    const rows = all('[data-project]');
    const select = (choice,announce=false) => {
      let count=0;
      for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.filter===choice));
      for (const row of rows) {
        row.hidden = choice!=='all' && !row.dataset.project.split(' ').includes(choice);
        if (!row.hidden) count++;
      }
      $('.peek')?.classList.remove('visible');
      if (announce) {
        $('#result-count').textContent=count+' projects shown';
        try {sessionStorage.setItem('work-filter',choice)} catch {}
      }
    };
    filterGroup.hidden=false;
    let current='all';
    try {
      if (location.hash==='#projects') current=sessionStorage.getItem('work-filter') || 'all';
      else sessionStorage.removeItem('work-filter');
    } catch {}
    select(buttons.some(b=>b.dataset.filter===current) ? current : 'all');
    buttons.forEach(button=>button.addEventListener('click',()=>select(button.dataset.filter,true)));
  }
  const words=[];
  if(statement && !reduce.matches){
    const parts=statement.innerText.split(' ');
    statement.textContent='';
    for(const part of parts){
      const word=document.createElement('span');
      word.textContent=part;
      statement.append(word,' ');
      words.push(word);
    }
  }
  let prevY=window.scrollY, pending=false;
  const peek=$('.peek');
  function onScroll(){
    pending=false;
    const y=Math.max(0,window.scrollY);
    if(y<=12 || y<prevY-2){
      mast.classList.remove('away');
    } else if(y>80 && y>prevY+2 && !menu.open){
      mast.classList.add('away');
    }
    mast.classList.toggle('frosted',y>12);
    topLink.classList.toggle('show',y>300);
    topLink.classList.toggle('light',red.getBoundingClientRect().top < innerHeight-54);
    if (words.length) {
      const bounds=statement.getBoundingClientRect();
      if(bounds.top<innerHeight && bounds.bottom>-100){
        const progress=clamp((innerHeight*.94-bounds.top)/(innerHeight*.79),0,1);
        words.forEach((word,i)=>{
          const percent=clamp(((words.length+5)*progress-i)/5,0,1);
          word.style.setProperty('--lit',Math.round(percent*100)+'%');
        });
      }
    }
    prevY=y;
  }
  function schedule(){
    if(!pending){pending=true;requestAnimationFrame(onScroll)}
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  onScroll();

  const stage=$('.portrait-stage');
  const hero=$('.hero');
  hero?.addEventListener('pointermove',e=>{
    if (!desktop.matches || reduce.matches) return;
    stage.style.setProperty('--x', (e.clientX/innerWidth-.5)*22+'px');
    stage.style.setProperty('--y', (e.clientY/innerHeight-.5)*8+'px');
  });
  hero?.addEventListener('pointerleave',()=>{
    stage.style.setProperty('--x','0px');
    stage.style.setProperty('--y','0px');
  });
  all('.pill').forEach(link=>{
    link.addEventListener('pointermove',e=>{
      if(!desktop.matches || reduce.matches)return;
      const b=link.getBoundingClientRect();
      const dx=(e.clientX-b.left-b.width/2)*.22;
      const dy=(e.clientY-b.top-b.height/2)*.27;
      link.style.transform='translate('+dx+'px,'+dy+'px)';
    });
    link.addEventListener('pointerleave',()=>link.style.removeProperty('transform'));
  });
  if(peek){
    const img=peek.querySelector('img');
    const move=e=>{
      if(!desktop.matches) return;
      const x=clamp(e.clientX-peek.offsetWidth/2,12,innerWidth-peek.offsetWidth-12);
      const y=clamp(e.clientY-peek.offsetHeight/2,12,innerHeight-peek.offsetHeight-12);
      peek.style.transform='translate3d('+x+'px,'+y+'px,0)';
    };
    const hide=()=>peek.classList.remove('visible');
    all('.project').forEach(link=>{
      link.addEventListener('pointerenter',e=>{
        if(!desktop.matches || e.pointerType==='touch') return;
        img.src=link.querySelector('img').src;
        move(e);
        peek.classList.add('visible');
      });
      link.addEventListener('pointermove',move);
      link.addEventListener('pointerleave',hide);
      link.addEventListener('click',hide);
    });
    addEventListener('pagehide',hide);
    addEventListener('blur',hide);
    desktop.addEventListener('change',hide);
  }

  // A brief tapered ink trail. Stop drawing as soon as the pointer rests.
  const canvas=$('#trail'), ctx=canvas.getContext('2d');
  if (!ctx || !matchMedia('(any-pointer:fine)').matches) return;
  let frame=0, points=[];
  function resize(){
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.ceil(innerWidth*dpr);
    canvas.height=Math.ceil(innerHeight*dpr);
    ctx.scale(dpr,dpr);
    ctx.lineCap='round';
    ctx.lineJoin='round';
  }
  resize();
  addEventListener('resize',resize);
  function draw(time){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    points=points.filter(p=>time-p.t<285);
    ctx.strokeStyle=topLink.classList.contains('light')?'#ed997e':'#c84630';
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],life=clamp(1-(time-a.t)/285,0,1);
      ctx.lineWidth=.5+life*1.45;
      ctx.globalAlpha=life*.88;
      ctx.beginPath();
      ctx.moveTo(a.x,a.y);
      ctx.lineTo(b.x,b.y);
      ctx.stroke();
    }
    frame=points.length?requestAnimationFrame(draw):0;
  }
  addEventListener('pointermove',e=>{
    if(reduce.matches || e.pointerType!=='mouse' || menu.open) return;
    points.push({x:e.clientX,y:e.clientY,t:performance.now()});
    if(!frame)frame=requestAnimationFrame(draw);
  },{passive:true});
  document.addEventListener('pointerleave',()=>points=[]);
})();
