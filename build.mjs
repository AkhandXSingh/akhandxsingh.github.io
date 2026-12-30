import { mkdirSync, writeFileSync } from 'node:fs';
import { person as p, projects } from './content.mjs';
import { devices, roms } from './roms.mjs';

const site = 'https://akhandxsingh.github.io';
const route = slug => '/work/'+slug+'/';
const deviceLabel = id => devices[id]+' ('+id+')';
const labels = ids => ids.map(deviceLabel).join(' and ');
const experience = p.experience;
const firstName = p.name.split(' ')[0];
const profile = p.links.find(([label])=>label==='GitHub')[1];
const profiles = p.links.filter(([,url])=>url.startsWith('https://'));
const resume = '/resume.pdf';
const external = 'target="_blank" rel="noopener noreferrer"';
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const svg = (body,view='0 0 24 24') => `<svg viewBox="${view}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const arrow = svg('<path d="m6 18 12-12M6 6h12v12"/>');
const underline = svg('<path pathLength="1" d="M3 18Q85 -1 247 13Q168 24 14 20" stroke-width="3.3"/>','0 0 250 24');
const contactLink = p.email ? `<a href="mailto:${p.email}">Email</a>` : '<a href="/#contact">Contact</a>';
const resumeLink = `<a href="${resume}" ${external}>Resume</a>`;
const socials = p.links.map(([label,url])=>`<a href="${esc(url)}" ${external}>${esc(label)}</a>`).join('');
const dots = Array.from({length:9},()=>'<i></i>').join('');
const head = (title, description, path, preview='/assets/portfolio-share.jpg')=>`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${p.name}">
<meta name="theme-color" content="#f7f6f2">
<link rel="canonical" href="${site}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:type" content="website">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site}${path}">
<meta property="og:image" content="${site}${preview}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
<link rel="preload" href="/assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin>
<script>
try {
 const root=document.documentElement;
 if(localStorage.getItem('portfolio-theme')==='dark') root.dataset.theme='dark';
 if(location.pathname==='/' && !location.hash && !sessionStorage.getItem('intro-played') && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
   root.classList.add('loading');
   setTimeout(()=>root.classList.remove('loading'),2700);
 }
} catch {}
</script>
<link rel="stylesheet" href="/styles.css">
<script defer src="/app.js"></script>`;
const header = `<a class="skip" href="#main">Skip to content</a>
<header class="mast pad">
  <div class="wrap toolbar">
    <a class="name" href="/#home">${p.name}</a>
    <div class="controls">
      <button id="theme" type="button" aria-label="Switch to dark theme">
        ${svg('<path d="M20.8 13A9 9 0 0 1 11 3.2a9 9 0 1 0 9.8 9.8Z"/>')}
        ${svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>')}
      </button>
      <button class="grid-btn" id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span>${dots}</span></button>
    </div>
  </div>
</header>
<dialog id="menu" aria-label="Navigation">
  <div class="menu-head"><strong>${firstName}</strong><button class="grid-btn close-menu" aria-label="Close menu" autofocus><span>${dots}</span></button></div>
  <nav aria-label="Sections">
    ${[['Home','home'],['Customer support','experience'],['Android work','android'],['About','about'],['Contact','contact']].map(([label,id])=>`<a href="/#${id}">${label}</a>`).join('')}
    <a href="${resume}" ${external}>Resume ${arrow}</a>
  </nav>
  <div class="quick-links">${p.email?contactLink:''}<a href="/work/">Projects</a>${profiles.map(([label,url])=>`<a href="${esc(url)}" ${external}>${esc(label)}</a>`).join('')}</div>
</dialog>`;
const end = `<a class="to-top" href="#home" aria-label="Back to top">${svg('<path d="M14 48c-2-7 2-12 0-19S14 14 15 4M4 17 15 3c3 5 8 9 10 14" stroke-width="3.5"/>','0 0 30 52')}</a>
<canvas id="trail" aria-hidden="true"></canvas>
</body></html>`;
const loader = `<div id="intro" aria-hidden="true">
  <div><strong>${p.name}</strong><span>${esc(p.location || 'Portfolio')}</span></div>
  <div class="meter wrap"><p>${esc(p.title)}</p><b>0</b> <em>%</em></div>
  <div><span>Loading portfolio</span><span>Syncing</span></div>
</div>`;
const filters = [['all','All projects'],['krystra','Krystra Music'],...Object.entries(devices)];
const matches = (project,filter) => filter==='all' || (project.devices || ['krystra']).includes(filter);
const projectImage = project => '/assets/'+project.image+'.webp'+(project.imageVersion ? '?v='+project.imageVersion : '');
const rows = projects.map(project=>`<li class="reveal" data-project="${(project.devices||['krystra']).join(' ')}">
  <a class="project" href="${route(project.slug)}">
    <h3>${esc(project.name)}${arrow}${underline.replace('<svg ','<svg preserveAspectRatio="none" ')}</h3>
    <div class="description">${project.rom?`<span>${project.devices.map(id=>devices[id]).join(' · ')}</span>`:''}<p>${esc(project.summary)}</p></div>
    <img fetchpriority="low" decoding="async" width="1600" height="900" src="${projectImage(project)}" alt="${esc(project.alt)}">
  </a>
</li>`).join('');
const hero = `<section class="hero pad" aria-label="Introduction">
  <h1>${p.headline.map(([verb,subject])=>`<span class="line"><span>I <em>${esc(verb)}${underline}</em> ${esc(subject)}</span></span>`).join(' ')}</h1>
  <div class="portrait-stage" aria-hidden="true"><div class="arch"></div><img fetchpriority="high" src="/assets/akhand-avatar.webp" alt="" width="1200" height="1200"></div>
  <div class="intro-row wrap">
    <p>${esc(p.intro)}</p>
    <div class="actions"><a class="pill" href="#projects"><span>Work</span>${arrow}</a>${contactLink}${resumeLink}</div>
  </div>
</section>`;
const catalogue = `<section id="projects" class="pad">
  <div class="wrap">
    <a class="return-work" href="/#android">← Back to my work</a>
    <h1>Android projects</h1>
    <div class="filters" role="group" aria-label="Filter projects" hidden>
      ${filters.map(([id,title])=>`<button data-filter="${id}" aria-pressed="${id==='all'}" aria-controls="work-list">${title}<sup>${projects.filter(item=>matches(item,id)).length}</sup></button>`).join('')}
    </div>
    <div class="visually-hidden" id="result-count" aria-live="polite"></div>
    <ul id="work-list" class="projects">${rows}</ul>
    <a class="all-roms" href="/work/android-roms/">View the ROM gallery ${arrow}</a>
  </div>
  <div class="peek" aria-hidden="true"><img alt="" width="1600" height="900"><span>View ${arrow}</span></div>
</section>`;
const headset = svg('<path d="M3 14v-2a9 9 0 1 1 18 0v4a5 5 0 0 1-5 5h-4"/><rect x="2.5" y="11" width="5" height="7" rx="2"/><rect x="16.5" y="11" width="5" height="7" rx="2"/>');
const phone = svg('<rect x="5" y="1.8" width="14" height="20.4" rx="3.5"/><path d="M10 5h4M11 19h2M9 10l-2 2 2 2m6-4 2 2-2 2"/>');
const highlights = p.highlights.map(([title,body,slug])=>{
  const project = projects.find(item=>item.slug===slug);
  const preview = project ? `<img loading="lazy" decoding="async" width="1600" height="900" src="${projectImage(project)}" alt="${esc(project.alt)}">` : '';
  return `<li class="reveal${preview?' has-preview':''}"><h4><a href="${route(slug)}">${esc(title)} ${arrow}</a></h4><p>${esc(body)}</p>${preview}</li>`;
}).join('');
const work = `<section class="pad" id="projects" aria-labelledby="work-heading">
  <div class="wrap">
    <h2 class="reveal" id="work-heading">My work</h2>
    <div class="careers">
      <section id="experience" class="job" aria-labelledby="support-title">
        <div class="job-intro reveal">
          <h3 id="support-title">${headset}Customer support</h3>
          <p class="role">${esc(experience.company)}</p>
          <p class="dates"><time datetime="2025-11">${experience.start}</time> – <time datetime="2026-06">${experience.end}</time></p>
        </div>
        <ol>${experience.tasks.map(([title,body])=>`<li class="reveal"><h4>${esc(title)}</h4><p>${esc(body)}</p></li>`).join('')}</ol>
        <a class="work-link" href="${resume}" ${external}>Read my résumé ${arrow}</a>
      </section>
      <section id="android" class="job" aria-labelledby="android-title">
        <div class="job-intro reveal">
          <h3 id="android-title">${phone}Android engineering</h3>
          <p class="role">Independent projects</p>
          <p class="dates">Apps, custom ROMs and web demos</p>
        </div>
        <ol>${highlights}</ol>
        <a class="work-link" href="/work/">Browse all Android projects ${arrow}</a>
      </section>
    </div>
  </div>
</section>`;
const about = `<section class="pad" id="about">
  <div class="wrap">
    <h2 class="reveal">About me</h2>
    <p class="statement">${esc(p.statement)}</p>
    <div class="bio">
      <div class="bio-copy">
        ${p.about.map(s=>`<p class="reveal">${esc(s)}</p>`).join('')}
        <h3 class="reveal">Skills</h3>
        <dl>${p.stack.map(([title,items])=>`<div class="reveal"><dt>${esc(title)}</dt><dd>${esc(items)}</dd></div>`).join('')}</dl>
        <a class="pill" href="${resume}" ${external}><span>Resume</span></a>
      </div>
      <img class="reveal" fetchpriority="low" width="450" height="800" src="/assets/akhand.jpg" alt="${p.name}">
    </div>
  </div>
</section>`;
const contact = `<section class="pad red" id="contact">
  <div class="wrap">
    <h2 class="reveal">${esc(p.closing)}</h2>
    <div class="reveal">
      <a id="copy" data-value="${p.email || profile}" href="${p.email ? 'mailto:'+p.email : profile}" title="Click to copy">${p.email || '@'+profile.split('/').pop()}</a>
      <p role="status" aria-live="polite">${p.email?'Click on email to copy.':'Click to copy my GitHub link.'}</p>
    </div>
    <div class="socials reveal">${socials}</div>
  </div>
</section>
<footer class="pad red"><div class="wrap"><p>Portfolio of ${p.name}.</p><p>© ${new Date().getFullYear()} ${p.name}. All rights reserved.</p></div></footer>`;

mkdirSync('docs/work',{recursive:true});
writeFileSync('docs/.nojekyll','');
writeFileSync('docs/index.html',`${head(p.name+' | '+p.title,p.intro,'/')}
<link rel="preload" href="/assets/akhand-avatar.webp" as="image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name,url:site,jobTitle:p.roles,sameAs:profiles.map(([,url])=>url),image:site+'/assets/akhand.jpg'})}</script>
</head><body id="home">${loader}${header}<main id="main">${hero}${work}${about}${contact}</main>${end}`);
writeFileSync('docs/work/index.html',`${head('Android projects | '+p.name,'Browse Krystra Music, Sound Studio and custom ROM builds for realme and Redmi phones.','/work/','/assets/roms.webp')}
</head><body id="home" class="archive">${header}<main id="main">${catalogue}${contact}</main>${end}`);

for (const [index, project] of projects.entries()) {
  const next = projects[(index+1)%projects.length];
  const image = projectImage(project);
  const isRom = project.rom;
  const linkAttrs = external;
  const detail = project.detail ? `<a class="case-image" href="/assets/${project.detail.image}.webp"><img loading="lazy" decoding="async" width="1600" height="900" src="/assets/${project.detail.image}.webp" alt="${esc(project.detail.alt)}"></a>` : '';
  const pageSummary = isRom ? 'My '+project.name+' builds for '+labels(project.devices)+'. '+project.summary : project.summary;
  const html = `${head(project.name+' | '+p.name,pageSummary,route(project.slug),image)}
  </head><body id="home" class="case">${header}
  <main id="main" class="pad">
    <div class="wrap">
      <div class="case-nav"><a href="/work/#projects">${svg('<path d="M20 12H4m7-7-7 7 7 7"/>')} Android projects</a><span>${index+1} of ${projects.length}</span></div>
      <section class="overview">
        <p class="eyebrow">${esc(project.type)} · ${project.year || 'Custom ROM'}</p>
        <h1><a href="${project.url}" ${linkAttrs}><span>${esc(project.name)}</span>${arrow}</a></h1>
        <p class="summary">${esc(project.summary)}</p>
        ${project.demo ? `<p class="demo">To try it, open <a href="${project.url}" ${external}>Krystra Music ${arrow}</a> and choose <strong>${project.demo}</strong> from the menu.</p>` : ''}
        <dl class="meta${isRom?' rom-meta':''}">
          <div><dt>Role</dt><dd>${esc(project.role)}</dd></div>
          <div><dt>${isRom ? (project.devices.length===1?'Device':'Devices'):'Year'}</dt><dd>${isRom?project.devices.map(deviceLabel).join('<br>'):project.year}</dd></div>
          <div><dt>Source</dt><dd><a href="${project.source}" ${linkAttrs}>${project.sourceLabel||'Repository'} ${arrow}</a></dd></div>
        </dl>
        <p class="muted">${isRom ? 'Project features' : 'Tech Stack'}</p>
        <ul class="tags">${project.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
      </section>
      <a class="case-image" href="${project.url}" ${linkAttrs}><img fetchpriority="high" width="1600" height="900" src="${image}" alt="${esc(project.alt)}"></a>
      ${isRom?`<p class="credit">Concept illustration · <a href="https://github.com/${project.org}" ${external}>${project.name} project logo ${arrow}</a></p>`:''}
      <article>
        ${isRom ? `<div class="reveal"><h2>My ${project.devices.length===1?'build':'builds'}</h2><p>${esc(project.contribution)}</p></div>`:''}
        <div class="reveal"><h2>${isRom?'About '+esc(project.name):'Context &amp; Problem'}</h2><p>${esc(project.problem)}</p></div>
        <div class="reveal"><h2>${isRom?'ROM features':'Key Technical Decisions'}</h2><ol>${project.decisions.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${detail}</div>
        ${isRom ? `<a class="all-roms" href="/work/android-roms/">Explore all custom ROMs ${arrow}</a>` : `<div class="reveal"><h2>Outcome</h2><p>${esc(project.outcome)}</p></div>`}
      </article>
    </div>
  </main>
  <footer class="pad red next"><div class="wrap">
    <a href="${route(next.slug)}">Next Project<strong>${esc(next.name)} ${arrow}</strong></a>
    <a href="/work/#projects">Back to all projects</a>
  </div></footer>${end}`;
  mkdirSync('docs'+route(project.slug),{recursive:true});
  writeFileSync('docs'+route(project.slug)+'index.html',html.replace(/[ \t]+$/gm,'')+'\n');
}
mkdirSync('docs/work/android-roms',{recursive:true});
writeFileSync('docs/work/android-roms/index.html',`${head('Custom Android ROMs | '+p.name,'Android ROM builds for realme 3 Pro and Redmi Note 10 Pro.','/work/android-roms/','/assets/roms.webp')}
</head><body id="home" class="case">${header}
<main id="main" class="pad"><div class="wrap rom-index">
  <div class="case-nav"><a href="/work/#projects">← All projects</a><span>${roms.length} projects</span></div>
  <h1>Custom Android ROMs</h1>
  <p class="summary">I built nine ROMs for the realme 3 Pro (RMX1851) and four of them for the Redmi Note 10 Pro (sweetin).</p>
  <ul>${roms.map(item=>`<li class="reveal"><a href="${route(item.slug)}"><img width="1600" height="900" src="/assets/${item.image}.webp" alt="${esc(item.alt)}"><h2>${esc(item.name)} ${arrow}</h2><p>${item.devices.map(id=>devices[id]).join(' · ')}</p></a></li>`).join('')}</ul>
</div></main>${contact}${end}`);
writeFileSync('docs/404.html',`${head('Page not found | '+p.name,'Return to the portfolio.','/404')}
<meta name="robots" content="noindex"></head><body class="missing"><main class="pad"><b>404</b><h1>Page not found.</h1><a href="/">Return to home</a></main></body></html>`);
writeFileSync('docs/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n');
writeFileSync('docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/','/work/','/work/android-roms/',...projects.map(item=>route(item.slug))].map(path=>`<url><loc>${site}${path}</loc></url>`).join('')}</urlset>`);
