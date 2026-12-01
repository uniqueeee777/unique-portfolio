/* Print-only HR portfolio: eight pages, readable text, Project Lab. Reuses window.PORTFOLIO_DATA. */

(() => {
 const d=window.PORTFOLIO_DATA;
 if(!d || !d.profile || !d.education || !d.teaching || !d.fieldwork || !d.scientificWorks || !d.articles || !Array.isArray(d.publications) || !Array.isArray(d.scientificWorks.review) || !d.scientificWorks.review.length) {
   console.error('Print portfolio: required data.js fields are missing.');
   return;
 }
 const a={
   profile:'assets/print-unique-profile.jpg',
   bps:'assets/Logo-BPS-Fieldwork.png',
   unpatti:'assets/Logo_Universitas_Pattimura_Terbaru.png',
   markplus:'assets/Logo-MarkPlus-Print.png',
   ...Object.fromEntries((d.teaching.photos || []).map((x,i)=>['teaching'+(i+1),'assets/print-teaching-'+String(i+1).padStart(2,'0')+'.jpg']))
 };
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url=u=>/^(https?:\/\/|mailto:)/i.test(u||'')?u:'';
 const para=s=>String(s||'').split(/\n\s*\n/).filter(Boolean).map(t=>`<p>${esc(t.trim())}</p>`).join('');
 const foot=(label)=>`<footer class="sheet-footer"><span>UNIQUE · ${esc(label)}</span><span class="sheet-page"></span></footer>`;
 const head=(label,title,lead='')=>`<div class="sheet-tag">${esc(label)}</div><h2 class="sheet-h2">${esc(title)}</h2>${lead?`<p class="sheet-lead">${esc(lead)}</p>`:''}`;
 const wrap=(id,body,{only='',label=''}={})=>`<article id="${id}" class="sheet ${only}" data-sheet-label="${esc(label)}"><div class="sheet-inner">${body}</div>${foot(label)}</article>`;
 const coversheet=wrap('pdf-home',`<div class="cover-layout"><div class="cover-photo-wrap"><div class="soft-window"><div class="photo-window"><img src="${a.profile}" alt="Unique portrait" /></div></div><div class="curiosity-tag"><span style="color:#30b892;font-size:22px">✳</span><span>Curiosity first.<strong>Evidence always.</strong></span></div></div><div><div class="sheet-tag">01 / PERSONAL PORTFOLIO</div><h1 class="cover-title">Unique<br>Desyrre<br><em>A. Resiloy.</em></h1><div class="cover-desc"><strong>Data Enthusiast · NLP · Applied Statistical Research</strong><p>I like reading the news. Sometimes a small detail catches my attention, and I end up turning to data to make sense of it.</p></div><div class="cover-footer-note"><div class="color-bullets"><span><i style="background:#7c86ff"></i>Research</span><span><i style="background:#34a7b7"></i>Teaching &amp; Fieldwork</span><span><i style="background:#30b892"></i>Writing</span></div></div></div></div>`,{label:'HOME'});
 const about=wrap('pdf-about',`${head('02 / PROFILE','A bit about me')}<div class="about-layout"><div class="panel about-paras"><div class="overline" style="margin-bottom:14px">MY BACKGROUND</div>${para(d.profile.about)}</div><div style="display:grid;grid-template-rows:1fr 1.04fr;gap:12px"><div class="panel about-quote"><div class="overline">BEYOND THE NUMBERS</div><div style="color:#28b3ae;font-size:20px">✦</div><p>I work with data, but I'm also interested in <em>the stories behind it.</em></p></div><div class="panel about-glance"><div class="overline">AT A GLANCE</div><dl><div><dt>Background</dt><dd>Statistics and Data Science graduate</dd></div><div><dt>Based in</dt><dd>Bogor, Indonesia</dd></div><div><dt>Tools I Use</dt><dd>Python, R, Microsoft Excel</dd></div><div><dt>Currently Learning</dt><dd>Tableau, SQL, Advanced Excel</dd></div></dl></div></div></div>`,{label:'ABOUT'});
 const eduCards=d.education.map(e=>{
   const pubs=d.publications.filter(x=>x.study===e.study);
   return `<div class="pdf-edu-card">
     <div class="overline">${esc(e.institution)}</div>
     <div class="edu-title">${esc(e.degree)}</div>
     <div class="edu-meta">${esc(e.period)} · GPA ${esc(e.gpa)} / 4.00</div>
     <div class="hr"></div><div class="overline">RESEARCH &amp; PRACTICAL EXPERIENCE</div>
     <p class="small">${esc(e.printSummary || e.academicWork)}</p>
     <div class="edu-pubs"><div class="overline">PUBLISHED WORKS</div>
       ${pubs.map(x=>`<div class="pdf-pub-entry"><b>${esc(x.title)}</b>
        <div class="pdf-pub-meta">${esc(x.source)} ${url(x.link)?`<a class="link" href="${esc(x.link)}">Read ↗</a>`:''}</div></div>`).join('')}
     </div></div>`;
 }).join('');
 const campus=(d.organizations||[]).map(o=>`<div class="pdf-campus-card">
   <div class="pdf-campus-date">${esc(o.period)}</div>
   <strong>${esc(o.role)}</strong>
   <div class="pdf-campus-place">${esc(o.institution)}</div>
   <p>${esc(o.description)}</p>
 </div>`).join('');
 const edu=wrap('pdf-education',`${head('03 / EDUCATION','Education','Academic background, published work, and campus involvement.')}
   <div class="pdf-education-grid">${eduCards}</div>
   <div class="pdf-campus"><div class="pdf-campus-heading">CAMPUS INVOLVEMENT</div><div class="pdf-campus-grid">${campus}</div></div>
 `,{label:'EDUCATION'});
 const teachPhotos=d.teaching.photos.map((p,i)=>`<figure><img src="${a['teaching'+(i+1)]}" alt="${esc(p.alt)}"><figcaption>${esc(p.caption)}</figcaption></figure>`).join('');
 const course=d.teaching.courses.map(c=>`<article class="panel teach-course"><div class="overline">${esc(c.label)}</div><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p><div class="teach-resource">${(c.resources||[]).map(r=>r.url&&url(r.url)?`<a class="link" href="${esc(r.url)}">${esc(r.title)} ↗</a>`:`<span>${esc(r.title)} · ${esc(r.status||'In progress')}</span>`).join('')}</div></article>`).join('');
 const teach=wrap('pdf-teaching',`${head('04 / TEACHING','Teaching Experience',`Practicum Teaching Assistant · ${d.teaching.institution} · ${d.teaching.period}`)}<div class="teach-layout"><div><div class="teach-photos">${teachPhotos}</div><p class="micro">A few moments from our classes, from working through assignments to sharing what we made.</p></div><div>${course}</div></div>`,{label:'TEACHING'});
 const field=d.fieldwork.map((f,i)=>{const logos=f.logos.map(l=>{const src=l.style==='markplus'?'markplus':l.alt.includes('Pattimura')?'unpatti':'bps';return `<img class="field-logo ${src==='markplus'?'wide':''}" src="${a[src]}" alt="${esc(l.alt)}" />`}).join('');return `<div class="field-card"><div><div class="field-top">${logos}<span class="status">${esc(f.period)} · ${esc(f.organization)}</span></div><div class="field-name">${esc(f.title)}</div><div class="field-role">${esc(f.role)} · ${esc(f.location)}</div><p class="field-desc">${esc(f.printSummary || f.description)}</p></div><aside class="field-tasks"><strong>MAIN RESPONSIBILITIES</strong><ul class="list">${f.responsibilities.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></aside></div>`}).join('');
 const fieldwork=wrap('pdf-fieldwork',`${head('05 / FIELDWORK','Fieldwork Experience','Census support, household interviews, and data-quality monitoring in Maluku.')}<div class="field-entries">${field}</div>`,{label:'FIELDWORK'});
 const p = d.scientificWorks;
 const research=[...(p.review||[]),...(p.progress||[])];
 const compactPubs=wrap('pdf-publications-compact',`${head('06 / WRITING PORTFOLIO','Publications & Writing','Research in Progress and data-driven writing · current stage shown for unpublished work.')}
 <div class="pdf-writing-layout">
   <section class="pdf-writing-column">
     <div class="pdf-writing-kicker">RESEARCH IN PROGRESS · 5 STUDIES</div>
     ${research.map(x=>`<article class="pdf-research-item">
       <div class="pdf-work-meta">${esc(x.stageLabel || 'Research development')}</div>
       <h3>${esc(x.portfolioTitle || x.short || x.title)}</h3>
       <p>${esc(x.portfolioSummary || x.description)}</p>
     </article>`).join('')}
     <div class="pdf-writing-note">Published academic papers and proceedings: see Education (page 3).</div>
   </section>
   <section class="pdf-writing-column pdf-articles-column">
     <div class="pdf-writing-kicker">PUBLISHED ARTICLES · ${d.articles.length}</div>
     ${d.articles.map(x=>`<article class="pdf-article-item">
       <h3>${esc(x.title)}</h3>
       <div class="pdf-article-meta">${esc(x.publisher)} · ${esc(x.longDate)} · <a href="${esc(url(x.url))}">Read ↗</a></div>
     </article>`).join('')}
     <div class="pdf-writing-kicker pdf-current-kicker">CURRENT WRITING · ${(d.currentWriting||[]).length}</div>
     ${(d.currentWriting||[]).map(x=>`<article class="pdf-current-item">
       <h3>${esc(x.title)}</h3>
       <div class="pdf-work-meta">${esc(x.stage)}</div>
     </article>`).join('')}
   </section>
 </div>`,{only:'only-compact',label:'PUBLICATIONS & WRITING'});
 const proj=(d.projectLab||[]);
 const lab=wrap('pdf-projectlab',`${head('07 / PROJECTS','Project Lab','Dashboard concepts and an AI assistant prototype at different stages of development.')}
   <div class="pdf-project-feature">
      <div class="pdf-project-feature-kicker">${esc(proj[0]?.category||'AI AUTOMATION')} · ${esc(proj[0]?.status||'IN DEVELOPMENT')}</div>
      <h3>${esc(proj[0]?.title||'Lexia')}</h3>
      <p>${esc(proj[0]?.text||'')}</p>
      <p class="pdf-project-note">${esc(proj[0]?.note||'')}</p>
      <span class="pdf-feature-symbol" aria-hidden="true">✳</span>
   </div>
   <div class="pdf-project-secondary">
      ${proj.slice(1).map((x,i)=>`<article class="pdf-project-card">
        <div class="pdf-project-meta">${esc(x.category)} · ${esc(x.status)}</div>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.text)}</p>
        <div class="pdf-project-note">${esc(x.note||'')}</div>
      </article>`).join('')}
   </div>
   <p class="pdf-project-disclaimer">Projects shown here are prototypes, learning activities, or concepts—not completed public deployments.</p>
 `,{label:'PROJECT LAB'});
 const printContactIcons={
   link:'<path d="M10 13l4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
   mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
   scholar:'<path d="M2 10.2 12 4l10 6.2-10 6.2-10-6.2Z M6 13v4.3c3.7 3.1 8.3 3.1 12 0V13M22 10v6"/>',
   github:'<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 5.5-1.7 5.5-5.3a4.2 4.2 0 0 0-1.1-2.9A5 5 0 0 0 18 3s-1.2-.4-4 1.2a14 14 0 0 0-4 0C7.2 2.6 6 3 6 3a5 5 0 0 0-.4 4.1A4.2 4.2 0 0 0 4.5 10c0 3.6 2.2 4.9 5.5 5.3A3.5 3.5 0 0 0 9 18v4"/>',
   book:'<path d="M12 7c-2.6-2-5.3-2.5-9-2v13c4-.4 6.5.1 9 2 2.5-1.9 5-2.4 9-2V5c-3.7-.5-6.4 0-9 2Z M12 7v13"/>',
   chart:'<path d="M3 3v18h18M7 16v-4m5 4V9m5 7V5M7 8l5-4 5-1"/>',
   instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".8" fill="currentColor" stroke="none"/>'
 };
 const printContactIcon=k=>`<svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${printContactIcons[k]}</svg>`;
 const printDirect=[['LINKEDIN',d.profile.linkedin,d.profile.name,'link'],['EMAIL',d.profile.email?'mailto:'+d.profile.email:'','Email me','mail']];
 const printPlatforms=[['Google Scholar',d.profile.googleScholar,'Research publications','scholar'],['GitHub',d.profile.github,'Research code','github'],['RPubs',d.profile.rpubs,'Teaching materials','book'],['Tableau',d.profile.tableau,'Data visualization','chart']];
 const contactLinks=printDirect.filter(x=>url(x[1])).map(([t,h,label,k])=>`<div class="pdf-hybrid-direct"><span class="pdf-hybrid-icon">${printContactIcon(k)}</span><div><strong>${esc(t)}</strong><a href="${esc(h)}">${esc(label)} ↗</a></div></div>`).join('');
 const contactPlatforms=printPlatforms.filter(x=>url(x[1])).map(([t,h,label,k])=>`<a class="pdf-hybrid-platform" href="${esc(h)}"><span class="pdf-hybrid-name">${printContactIcon(k)}<b>${esc(t)} ↗</b></span><small>${esc(label)}</small></a>`).join('');
 const contactSocial=url(d.profile.instagram)?`<div class="pdf-hybrid-group"><div class="pdf-hybrid-title">SOCIAL</div><a class="pdf-hybrid-social" href="${esc(d.profile.instagram)}"><span class="pdf-hybrid-icon">${printContactIcon('instagram')}</span>Instagram ↗</a></div>`:'';
 const contact=wrap('pdf-contact',`<div class="contact-layout">
   <div class="pdf-contact-left">
     <div class="sheet-tag">08 / KEEP IN TOUCH</div>
     <h2 class="contact-title">Let's talk<br><em>data.</em></h2>
     <p class="contact-copy">Thanks for exploring my work. I'm always glad to connect over research, data analysis, and ideas worth investigating.</p>
     <div class="pdf-contact-collab">
       <div class="pdf-collab-kicker">✧ &nbsp; OPEN TO RESEARCH COLLABORATION</div>
       <p>I'm open to collaborating on research projects I'm currently developing. If any of the studies featured in <strong><em>Research in Progress</em></strong> aligns with your interests or expertise, feel free to reach out via <strong>email</strong> or <strong>LinkedIn</strong> to explore potential collaboration.</p>
     </div>
     <div class="contact-dots"><span></span><span></span><span></span></div>
   </div>
   <div class="contact-panel pdf-contact-hybrid"><div class="overline">CONNECT WITH ME</div>${contactLinks}<div class="pdf-hybrid-group"><div class="pdf-hybrid-title">RESEARCH &amp; DIGITAL WORK</div><div class="pdf-hybrid-grid">${contactPlatforms}</div></div>${contactSocial}<div class="signature">${esc(d.profile.name)}</div></div>
 </div>`,{label:'CONTACT'});
 const printRoot=document.createElement('main');
 printRoot.id='portfolio-print-root';
 printRoot.className='print-shell';
 printRoot.setAttribute('aria-hidden','true');
 printRoot.style.display='none';
 printRoot.innerHTML=[coversheet,about,edu,teach,fieldwork,compactPubs,lab,contact].join('');
 // Activate only when all eight sections have been rendered.
 if (printRoot.querySelectorAll('.sheet').length !== 8) {
   console.error('Print portfolio: expected 8 pages; normal website will remain printable.');
   return;
 }
 printRoot.querySelectorAll('.sheet').forEach((el,i)=>{
   el.querySelector('.sheet-page').textContent=String(i+1).padStart(2,'0')+' / 08';
 });
 document.body.appendChild(printRoot);
 document.body.classList.add('portfolio-print-ready');
 window.PORTFOLIO_PRINT_READY = true;
 console.info('Portfolio PDF ready: 8 A4-landscape pages.');

})();


/* U_ARENA_ORGANIC_V22 — only PDF Teaching and Project Lab */
(() => {
 'use strict';
 const root=document.getElementById('portfolio-print-root');
 const lab=root?.querySelector('#pdf-projectlab .sheet-inner');
 const courses=root?.querySelector('#pdf-teaching .teach-course .teach-resource');
 const projects=window.PORTFOLIO_DATA?.projectLab;
 if(!lab||!courses||!Array.isArray(projects)||projects.length!==3||lab.querySelector('.arena-pdf-feature')){console.error('Arena print: required anchors missing or already installed');return;}
 const feature=lab.querySelector('.pdf-project-feature'), secondary=lab.querySelector('.pdf-project-secondary');
 if(!feature||!secondary){console.error('Arena print: Project Lab anchors missing');return;}
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url='https://uniqueeee777.github.io/unique-portfolio/assets/live-quiz-arena/index.html';
 const summary=document.createElement('article');summary.className='arena-pdf-feature';
 summary.innerHTML=`<div><div class="arena-pdf-kicker">EDUCATIONAL TECHNOLOGY · CLASSROOM-TESTED</div><h3>U. Live Quiz Arena <em>— Data Science × Play.</em></h3><p><b>Interactive Assessment &amp; Learning Analytics Platform.</b> Bilingual CART quizzes, individual timers, server-side scoring, instructor monitoring and post-assessment feedback.</p><p>20 registered participants · 10 assessment items · 4 perfect scores in one documented session.</p><p>JavaScript · Node.js · Netlify Functions · Supabase · PostgreSQL</p><a href="${url}">View project &amp; demonstration ↗</a></div><img src="assets/live-quiz-arena/ready.jpg" alt="Student readiness screen">`;
 const cards=document.createElement('div');cards.className='arena-pdf-projects';
 cards.innerHTML=projects.map((p,i)=>`<article><div class="arena-pdf-kicker">${escape(p.category)} · ${escape(p.status)}</div><h3>${escape(p.title)}</h3><p>${escape(p.text)}</p><div class="arena-pdf-note">${escape(p.note)}</div></article>`).join('');
 feature.replaceWith(summary);secondary.replaceWith(cards);
 const tag=lab.querySelector('.sheet-tag');if(tag)tag.textContent='07 / PROJECTS & EXPERIMENTS';
 const lead=lab.querySelector('.sheet-lead');if(lead)lead.textContent='Applied data projects, digital tools and ongoing experiments.';
 const note=lab.querySelector('.pdf-project-disclaimer');if(note)note.textContent='Classroom implementation is documented for Live Quiz Arena; other projects retain their respective development stages.';
 const link=document.createElement('a');link.className='link arena-pdf-teach-link';link.href=url;link.textContent='Interactive Learning · Live Quiz Arena ↗';courses.append(link);
})();
