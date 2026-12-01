/* Unique / Tidal Pool — interactive slide portfolio. Edit data.js, not this file. */
(() => {
  'use strict';
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    document.getElementById('slides').textContent = 'Could not load data.js. Please keep the portfolio files in the same folder.';
    return;
  }
  const pages = [
    { id:'cover', label:'Home', type:'cover' },
    { id:'about', label:'About', type:'about' },
    { id:'education', label:'Education', type:'education' },
    { id:'experience-1', label:'Teaching', type:'experience', item:0 },
    { id:'experience-2', label:'Fieldwork', type:'experience', item:1 },
    { id:'publications', label:'Publications & Writing', type:'publications' },
    { id:'dashboard-lab', label:'Project Lab', type:'lab' },
    { id:'contact', label:'Contact', type:'contact' }
  ];

  const $ = id => document.getElementById(id);
  const esc = (v='') => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const validLink = v => typeof v === 'string' && /^(https?:\/\/|mailto:|assets\/)[^\s]+$/i.test(v);
  const safeImg = v => typeof v === 'string' && /^(assets\/|https:\/\/)[^\s]+$/i.test(v);
  const link = (url, label, cls='text-link') => validLink(url)
    ? `<a class="${cls}" href="${esc(url)}" ${url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)} <span aria-hidden="true">↗</span></a>`
    : '';
  const tags = (items=[]) => `<div class="tag-list">${items.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`;
  const heading = (title, category) => `<div class="section-heading"><div class="section-topline"><span class="section-label">${esc(category)}</span><span class="section-rule"></span></div><h2 class="section-title">${esc(title)}</h2></div>`;
  const paras = text => String(text||'').split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('');
  const icon = (kind) => {
    const p = {
      email:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
      social:'<path d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
      arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
      book:'<path d="M12 7c-2.6-2-5.3-2.5-9-2v13c4-.4 6.5.1 9 2 2.5-1.9 5-2.4 9-2V5c-3.7-.5-6.4 0-9 2Z"/><path d="M12 7v13"/>',
      newspaper:'<rect x="4" y="3" width="15" height="18" rx="2"/><path d="M8 8h7M8 12h7M8 16h4M1 7v13"/>',
      scholar:'<path d="M2 10.2 12 4l10 6.2-10 6.2-10-6.2Z"/><path d="M6 13v4.3c3.7 3.1 8.3 3.1 12 0V13M22 10v6"/>',
      instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
      location:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
    };
    return `<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${p[kind]||p.social}</svg>`;
  };
  const contactRow = (name,value,target) => `<div class="contact-row"><span class="contact-symbol">${icon(name==='Email'?'email':name==='Google Scholar'?'scholar':name==='Instagram'?'instagram':'social')}</span><div><div class="contact-label">${esc(name)}</div>${validLink(target)?`<a href="${esc(target)}" ${target.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${esc(value)} ↗</a>`:`<span>${esc(value)}</span>`}</div></div>`;
  const researchGraphic = index => {
    if (index === 0) return `<svg class="research-svg" viewBox="0 0 560 290" role="img" aria-label="Illustrative sentiment chart layout; not real study data">
      <defs><linearGradient id="sentgrad" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#008FD1"/><stop offset="1" stop-color="#00CEC8"/></linearGradient></defs>
      <g stroke="#cfeae6" stroke-width="1">${[50,95,140,185,230].map(y=>`<line x1="24" y1="${y}" x2="528" y2="${y}"/>`).join('')}</g>
      ${[99,146,75,185,157,122,200,155,219].map((h,i)=>`<rect x="${50+i*54}" y="${250-h}" width="28" height="${h}" rx="6" fill="${i%3===0?'#24EDAA':i%3===1?'#00CEC8':'#008FD1'}" opacity="${.52+(i%3)*.17}"/>`).join('')}
      <path d="M42 186C93 155 111 201 157 170S237 100 270 143 338 182 382 112 466 107 520 60" fill="none" stroke="#153F57" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 0"/>
      <circle cx="382" cy="112" r="7" fill="#fff" stroke="#153F57" stroke-width="4"/><circle cx="520" cy="60" r="7" fill="#fff" stroke="#153F57" stroke-width="4"/>
    </svg>`;
    if (index === 1) return `<svg class="research-svg" viewBox="0 0 560 290" role="img" aria-label="Illustrative classification heatmap; not real study data"><g transform="translate(60,26)">
      ${Array.from({length:7}, (_,r) => Array.from({length:12},(_,c)=>`<rect x="${c*35}" y="${r*33}" width="29" height="27" rx="5" fill="${['#daf7e8','#a4ebde','#6edbce','#27c8c0','#008fd1','#1a5d88'][(r+c*3+r*c)%6]}" opacity="${.65 + (r%3)*.13}"/>`).join('')).join('')}
    </g><path d="M60 269h414" stroke="#32677c" stroke-width="2" stroke-linecap="round"/></svg>`;
    return `<svg class="research-svg" viewBox="0 0 560 290" role="img" aria-label="Illustrative statistical modeling visualization; not real study data"><g stroke="#d6e8e3" stroke-width="1">${[65,113,161,209].map(y=>`<line x1="36" y1="${y}" x2="530" y2="${y}"/>`).join('')}</g>
      <path d="M40 225 C105 203 134 130 203 152 S310 215 377 125 469 88 522 51" fill="none" stroke="#008FD1" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 220 C105 174 153 193 205 150 S310 105 375 125 470 76 522 50" fill="none" stroke="#24bda2" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 9"/>
      ${[ [69,213],[112,173],[145,167],[207,155],[261,187],[308,183],[361,137],[406,110],[469,76],[519,61] ].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?6:4}" fill="${i%2?'#79DB70':'#00CEC8'}" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`;
  };
  const graphicPlaceholder = (label, detail='Add your own photo or research image') => `<div class="media-placeholder"><div class="placeholder-symbol" aria-hidden="true"><span></span><span></span><span></span></div><strong>${esc(label)}</strong><span>${esc(detail)}</span></div>`;
  const photo = (src,label) => safeImg(src) ? `<img class="media-image" src="${esc(src)}" loading="lazy" alt="${esc(label)}" />` : graphicPlaceholder(label);

function renderCover() {
  const p = data.profile;

  const portrait = safeImg(p.photo)
    ? `<img
         class="home-soft-portrait"
         src="${esc(p.photo)}"
         alt="Portrait of ${esc(p.name)}"
         fetchpriority="high"
       >`
    : `<div class="home-soft-monogram">
         ${esc(p.initials || 'U')}
       </div>`;

  return `
    <section class="slide cover home-editorial" id="cover">

      <div class="home-editorial-grid">

        <!-- PHOTO: OPTION C / SOFT WINDOW -->
        <div class="home-soft-photo-cell">

          <div class="home-soft-window">

            <span class="home-soft-microdata">
              STATISTICS · DATA SCIENCE
            </span>

            <div class="home-soft-picture">
              ${portrait}
            </div>

            <span
              class="home-soft-fine-rule"
              aria-hidden="true">
            </span>

          </div>

          <!-- CURIOSITY CARD -->
          <div class="home-soft-curiosity">
            <span class="home-soft-star" aria-hidden="true">
              ✳
            </span>

            <span>
              Curiosity first.
              <strong>Evidence always.</strong>
            </span>
          </div>

        </div>

        <!-- INTRODUCTION -->
        <div class="home-editorial-copy">

          <div class="home-editorial-overline">
            <span>PERSONAL PORTFOLIO</span>
            <span
              class="home-editorial-overline-rule"
              aria-hidden="true">
            </span>
          </div>

          <h1 class="home-editorial-name">
            Unique<br>
            Desyrre<br>
            <em>A. Resiloy.</em>
          </h1>

          <div class="home-editorial-intro">

            <strong>
              Data Enthusiast · NLP ·
              Applied Statistical Research
            </strong>

            <p>
              I like reading the news. Sometimes a small
              detail catches my attention, and I end up
              turning to data to make sense of it.
            </p>

          </div>

          <div class="home-editorial-themes"
               aria-label="Portfolio areas">

            <span>
              <i aria-hidden="true"></i>
              Research
            </span>

            <span>
              <i aria-hidden="true"></i>
              Teaching &amp; Fieldwork
            </span>

            <span>
              <i aria-hidden="true"></i>
              Writing
            </span>

          </div>

        </div>

      </div>

    </section>
  `;
}
  function renderAbout() {
    const p=data.profile;
    return `<section class="slide" id="about">${heading('A bit about me', '01 / PROFILE')}
      <div class="about-grid">
        <article class="glass-panel about-copy"><div class="small-heading">MY BACKGROUND</div><div class="about-paras">${paras(p.about)}</div></article>
        <aside class="about-side">
<div class="mini-panel statement-panel">
  <div class="mini-overline">BEYOND THE NUMBERS</div>
  <div class="statement-icon">✦</div>
  <div class="statement-quote">“</div>
  <div class="statement-text" style="font-size:clamp(20px,1.7vw,27px);line-height:1.3">
    I work with data, but I'm also interested in
    <em>the stories behind it.</em>
  </div>
</div>
          <div class="mini-panel details-panel">
         <div class="small-heading">AT A GLANCE</div>
         <div class="detail-item"><span>Background</span><strong>Statistics and Data Science graduate</strong></div>
         <div class="detail-item"><span>Based in</span><strong>${esc(p.location)}</strong></div>
         <div class="detail-item"><span>Tools I Use</span><strong>Python, R, Microsoft Excel</strong></div>
         <div class="detail-item"><span>Currently Learning</span><strong>Tableau, SQL, Advanced Excel</strong></div>
         </div>
        </aside>
      </div>
    </section>`;
  }



function renderEducation() {
  const education = data.education || [];
  const organizations = data.organizations || [];
  const publications = data.publications || [];

  // Direct links to journal websites
  const articleLink = (p, label, className) => {
    const url = String(p.link || '').trim();

    if (!/^https?:\/\/\S+$/i.test(url)) return '';

    return `
      <a
        class="${className}"
        href="${esc(url)}"
        target="_blank"
        rel="noopener noreferrer"
        title="${esc(p.title)}"
      >
        ${esc(label)}
        <span aria-hidden="true">↗</span>
      </a>
    `;
  };

  // Clickable documentation images
  const thumb = doc => `
    <button
      type="button"
      class="ed3-photo ${doc.type === 'certificate' ? 'is-certificate' : ''}"
      data-edu-photo="${esc(doc.file)}"
      data-edu-caption="${esc(doc.caption)}"
      data-edu-type="${esc(doc.type)}"
      aria-label="Open ${esc(doc.caption)}"
    >
      <img
        src="${esc(doc.file)}"
        alt="${esc(doc.caption)}"
        loading="lazy"
      >
    </button>
  `;

  const masters = publications.filter(
    p => p.study === 'master'
  );

  return `
    <section class="slide" id="education">

      ${heading('Education', '02 / ACADEMIC BACKGROUND')}

      <div class="ed3-layout">

        <div class="ed3-section-label">
          ACADEMIC JOURNEY
        </div>

        ${education.map(e => {
          const docs = e.documents || [];

          const schoolPubs = publications.filter(
            p => p.study === e.study
          );

          return `
            <article class="ed3-card glass-panel">

              <div class="ed3-copy">

                <div class="ed3-university-row">

                  <div class="ed3-logo">
                    <img
                      src="${esc(e.logo)}"
                      alt="${esc(e.institution)} logo"
                      loading="lazy"
                    >
                  </div>

                  <div class="ed3-school">

                    <div class="ed3-school-name">
                      ${esc(e.institution)}
                    </div>

                    <h3>${esc(e.degree)}</h3>

                    <p>${esc(e.period)}</p>

                  </div>

                  <div class="ed3-gpa">
                    <strong>${esc(e.gpa)}</strong>
                    <span>GPA / 4.00</span>
                  </div>

                </div>

                <div class="ed3-overline">
                  RESEARCH & PRACTICAL EXPERIENCE
                </div>

                <p class="ed3-description">
                  ${esc(e.academicWork)}
                </p>

                <div class="ed3-rule"></div>

                <div class="ed3-overline">
                  BEYOND COURSEWORK
                </div>

                <div class="ed3-beyond">
                  ${(e.beyond || []).map(x => `
                    <span>${esc(x)}</span>
                  `).join('<span class="ed3-dot">·</span>')}
                </div>

              </div>

              <aside class="ed3-proof">

                ${e.study === 'master' ? `

                  <div class="ed3-proof-head">
                    <span>DOCUMENTATION</span>
                    <small>2026</small>
                  </div>

                  <div class="ed3-photo-grid">
                    ${docs.map(thumb).join('')}
                  </div>

                  <div class="ed3-overline">
                    RESEARCH & RECORDS
                  </div>

                  <div class="ed3-buttons">

                    <button
                      type="button"
                      class="ed3-pill"
                      data-open-edu-publications
                    >
                      View publications
                      <span aria-hidden="true">↗</span>
                    </button>

                    ${link(
                      e.abstractBook,
                      'ICAIMS abstract book',
                      'ed3-pill'
                    )}

                  </div>

                ` : `

                  <div class="ed3-proof-head">
                    <span>PUBLISHED WORKS</span>
                    <small>2018–2022</small>
                  </div>

                  <p class="ed3-record-subtitle">
                    Proceedings and journal articles
                  </p>

                  <div class="ed3-direct-links">

                    ${schoolPubs.map(p =>
                      articleLink(
                        p,
                        p.shortLabel || p.source,
                        'ed3-pub-bubble'
                      )
                    ).join('')}

                  </div>

                  <div class="ed3-proof-head ed3-cert-heading">
                    <span>CONFERENCE CERTIFICATE</span>
                    <small>IndoMS XX · 2021</small>
                  </div>

                  <div class="ed3-certificate-preview">
                    ${docs.map(thumb).join('')}
                  </div>

                `}

              </aside>

            </article>
          `;
        }).join('')}

        <div class="ed3-section-label">
          CAMPUS INVOLVEMENT
        </div>

        <div class="ed3-org-grid">

          ${organizations.map(o => `

            <article class="glass-panel ed3-org-card">

              <div class="ed3-org-period">
                ${esc(o.period)}
              </div>

              <h3>${esc(o.role)}</h3>

              <strong>${esc(o.institution)}</strong>

              <p>${esc(o.description)}</p>

            </article>

          `).join('')}

        </div>

      </div>

      <!-- Popup publications S2 -->

      <dialog id="eduPubModal" class="ed3-dialog">

        <div class="ed3-dialog-head">

          <div>
            <div class="ed3-overline">
              IPB UNIVERSITY · 2024–2026
            </div>

            <h3>
              Publications during Master's Studies
            </h3>
          </div>

          <form method="dialog">
            <button
              type="submit"
              class="ed3-close"
              aria-label="Close publications"
            >
              ×
            </button>
          </form>

        </div>

        <div class="ed3-dialog-body">

          ${masters.map(p => `

            <article class="ed3-pub-entry">

              <div class="ed3-overline">
                ${esc(p.source)}
              </div>

              <h4>${esc(p.title)}</h4>

              ${articleLink(
                p,
                'Open article',
                'ed3-pub-link'
              )}

            </article>

          `).join('') || '<p>No publications added yet.</p>'}

        </div>

      </dialog>

      <!-- Popup photo and certificate -->

      <dialog id="eduPhotoDialog" class="ed3-dialog">

        <div class="ed3-dialog-head">

          <div>
            <div
              class="ed3-overline"
              id="eduPhotoType"
            >
              DOCUMENTATION
            </div>

            <h3 id="eduPhotoTitle"></h3>
          </div>

          <form method="dialog">
            <button
              type="submit"
              class="ed3-close"
              aria-label="Close image"
            >
              ×
            </button>
          </form>

        </div>

        <div
          class="ed3-photo-dialog-body"
          id="eduPhotoContent"
        ></div>

      </dialog>

    </section>
  `;
}

function renderTeaching() {
  const t = data.teaching || {};
  const pictures = (t.photos || []).filter(p =>
    /^assets\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(p.src || '')
  );
  const courses = t.courses || [];

  const gallerySlides = pictures.map((p, i) => `
    <figure
      class="teach-gallery-slide${i === 0 ? ' is-current' : ''}"
      data-teach-slide="${i}"
      aria-hidden="${i !== 0}"
    >
      <img class="teach-gallery-blur"
           src="${esc(p.src)}" alt=""
           aria-hidden="true" loading="lazy">

      <img class="teach-gallery-image"
           src="${esc(p.src)}"
           alt="${esc(p.alt)}"
           loading="${i === 0 ? 'eager' : 'lazy'}">

      <figcaption>
        <strong>${esc(p.caption)}</strong>
        <span>${String(i + 1).padStart(2, '0')} /
          ${String(pictures.length).padStart(2, '0')}</span>
      </figcaption>
    </figure>
  `).join('');

  return `
    <section class="slide teach-slide" id="experience-1">

      ${heading('Teaching Experience', '03 / TEACHING')}

      <div class="teach-overview">
        <div class="teach-intro">
          Practicum Teaching Assistant ·
          ${esc(t.institution || 'IPB University')} ·
          ${esc(t.period || '2026')}
        </div>
      </div>

      <div class="teach-grid">

        <section class="glass-panel teach-gallery"
                 aria-label="Teaching documentation">

          <div class="teach-gallery-top">
            <span class="teach-eyebrow">MOMENTS FROM CLASS</span>
            <span id="teachCount">
              01 / ${String(pictures.length).padStart(2, '0')}
            </span>
          </div>

          <div class="teach-gallery-viewport" id="teachViewport">
            ${gallerySlides || '<div class="teach-no-photos">Add classroom photos to data.js.</div>'}
          </div>

          <div class="teach-gallery-controls">
            <div class="teach-gallery-dots" id="teachDots">
              ${pictures.map((_, i) => `
                <button type="button"
                  class="teach-dot${i === 0 ? ' is-current' : ''}"
                  data-teach-dot="${i}"
                  aria-label="Photo ${i + 1}"
                  ${i === 0 ? 'aria-current="true"' : ''}>
                </button>
              `).join('')}
            </div>

            <div class="teach-gallery-buttons">
              <button type="button" class="teach-icon-button"
                      id="teachPlay" aria-label="Pause slideshow">Ⅱ</button>
              <button type="button" class="teach-icon-button"
                      id="teachPrev" aria-label="Previous photo">←</button>
              <button type="button" class="teach-icon-button"
                      id="teachNext" aria-label="Next photo">→</button>
              <button type="button" class="teach-icon-button"
                      id="teachZoom" aria-label="Enlarge photo">⤢</button>
            </div>
          </div>

          <p class="teach-gallery-note">
            <span aria-hidden="true">✳</span>
            ${esc(t.galleryNote || '')}
          </p>

        </section>

        <div class="teach-course-stack">

          ${courses.map((c, i) => `
            <article class="glass-panel teach-course">

              <div class="teach-course-header">
                <span>0${i + 1} / PRACTICUM</span>
                <span>${esc(c.label)}</span>
              </div>

              <h3>${esc(c.name)}</h3>

              <div class="teach-course-period">
                ${esc(t.institution || 'IPB University')} ·
                ${esc(c.period || '2026')}
              </div>

              <p class="teach-course-description">
                ${esc(c.description)}
              </p>

              <div class="teach-course-rule"></div>

              <div class="teach-course-actions">
                <button type="button" class="teach-pill"
                        data-teach-course="${i}">
                  ${esc(c.action)} <span aria-hidden="true">↗</span>
                </button>

                ${validLink(c.dashboardUrl)
                  ? link(c.dashboardUrl,
                      'View live dashboard',
                      'teach-pill teach-pill-blue')
                  : ''}
              </div>

              ${c.chips?.length ? `
                <div class="teach-chips">
                  ${c.chips.map(x => `<span>${esc(x)}</span>`).join('')}
                </div>
              ` : ''}

              <div class="teach-course-note">
                <span class="teach-note-icon">${i === 0 ? '⌘' : '▤'}</span>
                <div>
                  <strong>${esc(c.noteTitle)}</strong>
                  <span>${esc(c.noteText)}</span>
                </div>
              </div>

            </article>
          `).join('')}

        </div>
      </div>

      <dialog class="teach-modal" id="teachCourseDialog"
              aria-label="Course resources">
        <div class="teach-modal-head">
          <div>
            <span class="teach-eyebrow" id="teachCourseKicker"></span>
            <h3 id="teachCourseTitle"></h3>
          </div>
          <form method="dialog">
            <button class="teach-modal-close" type="submit"
                    aria-label="Close">×</button>
          </form>
        </div>
        <div class="teach-modal-content"
             id="teachCourseContent"></div>
      </dialog>

      <dialog class="teach-modal teach-photo-modal"
              id="teachGalleryDialog"
              aria-label="Classroom photo">
        <div class="teach-modal-head">
          <div>
            <span class="teach-eyebrow">TEACHING DOCUMENTATION</span>
            <h3 id="teachPhotoTitle"></h3>
          </div>
          <form method="dialog">
            <button class="teach-modal-close" type="submit"
                    aria-label="Close">×</button>
          </form>
        </div>
        <div class="teach-photo-content">
          <img id="teachPhotoLarge" src="" alt="">
        </div>
      </dialog>

    </section>
  `;
}

function renderFieldwork() {
  const items = data.fieldwork || [];

  return `
    <section class="slide fieldwork-slide" id="experience-2">

      ${heading('Fieldwork Experience', '04 / FIELDWORK')}

      <div class="f3-board">

        ${items.map((item, index) => {

          const logos = (item.logos || [])
            .filter(logo => safeImg(logo.src));

          return `

            <article class="glass-panel f3-card">

              <div class="f3-info">

                <div class="f3-card-head">

                  <div class="f3-logo-group">

                    <div class="f3-logos">

                      ${logos.map(logo => `
                        <div class="f3-logo ${
                          logo.style === 'markplus'
                            ? 'f3-logo-markplus'
                            : ''
                        }">

                          <img
                            src="${esc(logo.src)}"
                            alt="${esc(logo.alt)}"
                            loading="lazy"
                          >

                        </div>
                      `).join('')}

                    </div>

                    <span class="f3-organization">
                      ${esc(item.organization)}
                    </span>

                  </div>

                  <span class="f3-date">
                    ${esc(item.period)}
                  </span>

                </div>

                <h3 class="f3-title">
                  ${esc(item.title)}
                </h3>

                <div class="f3-role">
                  ${esc(item.role)} · ${esc(item.location)}
                </div>

                <p class="f3-description">
                  ${esc(item.description)}
                </p>

              </div>

              <aside class="f3-panel">

                <div class="f3-panel-heading">
                  MAIN RESPONSIBILITIES
                </div>

                <div class="f3-task-list">

                  ${(item.responsibilities || [])
                    .map((task, i) => `

                      <div class="f3-task">

                        <span
                          class="f3-task-icon"
                          aria-hidden="true"
                        >
                          ${['↗', '≡', '✓'][i % 3]}
                        </span>

                        <span class="f3-task-text">
                          ${esc(task)}
                        </span>

                      </div>

                    `).join('')}

                </div>

              </aside>

            </article>

          `;
        }).join('')}

      </div>

    </section>
  `;
}

function renderExperience(i) {
  if (i === 0) return renderTeaching();
  if (i === 1) return renderFieldwork();
    const e=data.experience?.[i]||{};
    return `<section class="slide" id="experience-${i+1}">${heading(e.heading||'Experience',`0${i+3} / EXPERIENCE`)}
      <div class="exp-grid"><article class="glass-panel exp-copy"><div class="exp-small-row"><span class="eyebrow">${esc(e.period)}</span><span class="exp-accent">${String(i+1).padStart(2,'0')}</span></div><h3 class="exp-role">${esc(e.role)}</h3><div class="exp-org">${esc(e.organization)}</div><p>${esc(e.description)}</p><div class="mini-overline">KEY RESPONSIBILITIES</div><ul>${(e.points||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></article>
      <div class="exp-images"><div class="exp-photo exp-photo-main">${photo(e.images?.[0],e.imageLabels?.[0]||'Activity documentation')}</div><div class="exp-photo exp-photo-secondary">${photo(e.images?.[1],e.imageLabels?.[1]||'Related work')}</div></div></div>
    </section>`;
  }
  function renderFocus() {
    return `<section class="slide" id="research-focus">${heading('What I work on', '05 / RESEARCH FOCUS')}
      <div class="focus-intro">Three areas connect most of my published work and ongoing interests.</div>
      <div class="focus-grid">${(data.researchAreas||[]).map((a,i)=>`<article class="glass-panel focus-card focus-card-${i+1}"><div class="focus-top"><span class="focus-number">${esc(a.number)}</span><span class="focus-glyph">${['◌','↗','✳'][i%3]}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${tags(a.tags)}</article>`).join('')}</div>
    </section>`;
  }
  function renderProject(i) {
    const p=data.projects?.[i]||{};
    const showcase=safeImg(p.image)? `<img class="media-image" src="${esc(p.image)}" alt="Research figure for ${esc(p.title)}">` : `<div class="demo-visual"><div class="demo-head"><span class="mini-dot"></span><span>FIGURE PREVIEW / ${String(i+1).padStart(2,'0')}</span><span class="demo-right">DESIGN SAMPLE</span></div><div class="demo-chart">${researchGraphic(i)}</div><div class="demo-caption">Illustrative layout. Replace with your own research figure.</div></div>`;
    return `<section class="slide" id="project-${i+1}">${heading('Selected research', `0${i+6} / CASE STUDY`)}
      <div class="project-grid"><div class="project-info"><div class="project-index">${String(i+1).padStart(2,'0')} <span>/ 03</span></div><div class="project-type">${esc(p.category)}</div><h3 class="project-name">${esc(p.title)}</h3><p class="project-subtitle">${esc(p.subtitle)}</p><div class="project-divider"></div><p class="project-description">${esc(p.description)}</p><div class="role"><strong>MY CONTRIBUTION</strong><span>${esc(p.role)}</span></div>${tags(p.tags)}<div class="project-bottom"><span class="project-status">${esc(p.status)}</span>${link(p.link,p.linkLabel||'View project','project-button')}</div></div>
      <div class="project-visual">${showcase}</div></div>
    </section>`;
  }
  function renderLab() {
    const projects = data.projectLab || [];
    return `<section class="slide" id="dashboard-lab">
      ${heading('Project Lab', '07 / PROJECTS & EXPERIMENTS')}
      <p class="focus-intro">Work in progress across data visualization and AI automation. Current stages are shown so experiments are not mistaken for completed projects.</p>
      <div class="lab-grid lab-projects">
        ${projects.map((project, i) => `<article class="glass-panel lab-card lab-project-card lab-project-${i + 1}">
          <div class="lab-project-top"><span class="lab-project-type">${esc(project.category)}</span><span class="lab-status">${esc(project.status)}</span></div>
          <div class="lab-project-glyph" aria-hidden="true">${['✳','▥','◫'][i % 3]}</div>
          <h3>${esc(project.title)}</h3>
          <p>${esc(project.text)}</p>
          ${project.note ? `<div class="lab-project-note">${esc(project.note)}</div>` : ''}
          ${link(project.link, 'View project', 'text-link')}
        </article>`).join('')}
      </div>
    </section>`;
  }
     function renderPublications() {
    return `
    <section class="slide pw-slide" id="publications">
      <div class="section-heading pw-hero-heading"><div class="section-topline"><span class="section-label">06 / WRITING PORTFOLIO</span><span class="section-rule"></span></div><h2 class="section-title pw-hero-title">Publications<span class="pw-hero-second">&amp; Writing<span class="pw-hero-dot">.</span></span></h2></div>
      <p class="pw-intro">Research papers and stories built around data and public issues.</p>
      <div class="pw-cards">
        <article class="pw-card pw-card-science">
          <div class="pw-card-head">
            <div class="pw-card-icon" aria-hidden="true">${icon('book')}</div>
            <span class="pw-card-note">RESEARCH / JOURNALS</span>
          </div>
          <h3>Scientific Publications</h3>
          <p>Journal and conference papers, alongside research and manuscripts in development.</p>
          <button type="button" class="pw-action" data-pw-open="science">Browse publications <span aria-hidden="true">↗</span></button>
        </article>
        <article class="pw-card pw-card-writing">
          <div class="pw-card-head">
            <div class="pw-card-icon" aria-hidden="true">${icon('newspaper')}</div>
            <span class="pw-color-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          </div>
          <h3>Data-Driven Writing</h3>
          <p>Published articles and current writing projects examining public issues through data and text.</p>
          <button type="button" class="pw-action" data-pw-open="articles">Browse articles <span aria-hidden="true">↗</span></button>
        </article>
      </div>
      <dialog id="pwScienceDialog" class="pw-dialog" aria-label="Scientific publications">
        <div class="pw-dialog-heading">
          <div class="pw-dialog-title">
            <div class="pw-dialog-icon" aria-hidden="true">${icon('book')}</div>
            <div><h3>Scientific Publications</h3><p>Selected research, including work currently being developed.</p></div>
          </div>
          <button type="button" class="pw-close" data-pw-close aria-label="Close scientific publications">×</button>
        </div>
        <div class="pw-science-body" id="pwScienceBody"></div>
      </dialog>
      <dialog id="pwPublishedResearchDialog" class="pw-dialog pw-published-research-dialog" aria-label="Published research">
        <div class="pw-dialog-heading">
          <div class="pw-dialog-title"><div class="pw-dialog-icon" aria-hidden="true">${icon('book')}</div>
            <div><h3>Published Research</h3><p>Journal papers and conference proceedings from Master's and Bachelor's studies.</p></div>
          </div>
          <button type="button" class="pw-close" data-pw-close aria-label="Close published research">×</button>
        </div>
        <div class="pw-published-research-content" id="pwPublishedResearchContent"></div>
      </dialog>
      <dialog id="pwArticleDialog" class="pw-dialog" aria-label="Browse published articles">
        <div class="pw-dialog-heading">
          <div class="pw-dialog-title">
            <div class="pw-dialog-icon" aria-hidden="true">${icon('newspaper')}</div>
            <div><h3>Browse articles</h3><p>Select a story to see the link preview without leaving the portfolio.</p></div>
          </div>
          <button type="button" class="pw-close" data-pw-close aria-label="Close articles">×</button>
        </div>
        <div class="pw-article-layout">
          <div class="pw-article-list">
            <div class="pw-side-eyebrow">PUBLISHED ARTICLES · FLORESA & BENUA</div>
            <div id="pwArticleOptions"></div>
            <p class="pw-side-note">Choose a title to update the article preview.</p>
          </div>
          <div class="pw-preview-area" id="pwPreviewArea">
            <article class="pw-browser">
              <div class="pw-browser-top"><span class="pw-window-dots"><i></i><i></i><i></i></span><span class="pw-browser-url" id="pwBrowserURL"></span></div>
              <div class="pw-browser-page">
                <div class="pw-media-title" id="pwMediaTitle"></div>
                <p class="pw-article-date" id="pwArticleDate"></p>
                <h4 id="pwArticleTitle"></h4>
                <p class="pw-dek" id="pwArticleDek"></p>
                <div class="pw-feature-image" id="pwFeatureBox">
                  <div class="pw-feature-lines" aria-hidden="true"></div>
                  <span class="pw-portrait-fallback" id="pwFallbackIcon" aria-hidden="true">F.</span>
                  <img id="pwFeatureImage" alt="Featured image from the article publisher" referrerpolicy="no-referrer" hidden>
                  <span class="pw-image-credit" id="pwImageLabel"></span>
                </div>
                <p class="pw-byline" id="pwByline"></p>
                <p class="pw-summary" id="pwSummary"></p>
              </div>
            </article>
            <div class="pw-article-footer"><span>Article preview · Read the full piece on the publisher's website.</span><a id="pwReadLink" class="pw-read-link" href="#" target="_blank" rel="noopener noreferrer">Read article ↗</a></div>
          </div>
        </div>
      </dialog>
    </section>`;
  }
function renderCertificates() {
    return `<section class="slide" id="certifications">${heading('Certificates & training', '11 / CONTINUOUS LEARNING')}
      <div class="cert-intro">Credentials and learning experiences that complement my research and applied data work.</div>
      <div class="cert-grid">${(data.certifications||[]).map((c,i)=>`<article class="glass-panel cert-card"><div class="cert-preview">${safeImg(c.image)?`<img class="media-image" src="${esc(c.image)}" alt="Certificate: ${esc(c.title)}">`:`<div class="cert-art"><span class="cert-icon">${i<2?'✳':'+'}</span><span>0${i+1}</span></div>`}</div><h3>${esc(c.title)}</h3><p>${esc(c.provider)}</p>${link(c.link,'View credential')}</article>`).join('')}</div>
    </section>`;
  }
  function renderContact() {
    const p=data.profile;
    const announceIcon=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5V7.5c0-.6.4-1 1-1h1.2l7.2-2.7c.7-.3 1.6.2 1.6 1v13.4c0 .8-.8 1.3-1.6 1L6.2 16.5H5c-.6 0-1-.4-1-1v-4Z"/><path d="M15 8.5c1.6.4 3 1.7 3 3.5s-1.4 3.1-3 3.5"/><path d="M6.5 16.5 8 20h2"/></svg>`;
    const platformIcons = {
      github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 5.5-1.7 5.5-5.3a4.2 4.2 0 0 0-1.1-2.9A5 5 0 0 0 18 3s-1.2-.4-4 1.2a14 14 0 0 0-4 0C7.2 2.6 6 3 6 3a5 5 0 0 0-.4 4.1A4.2 4.2 0 0 0 4.5 10c0 3.6 2.2 4.9 5.5 5.3A3.5 3.5 0 0 0 9 18v4"/>',
      tableau: '<path d="M3 3v18h18M7 16v-4m5 4V9m5 7V5M7 8l5-4 5-1"/>'
    };
    const platformIcon = kind => platformIcons[kind] ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${platformIcons[kind]}</svg>` : icon(kind);
    const platform = (name,description,target,kind) => validLink(target) ? `<a class="contact-platform" href="${esc(target)}" target="_blank" rel="noopener noreferrer"><span class="contact-platform-name">${platformIcon(kind)}<span>${esc(name)} <span aria-hidden="true">↗</span></span></span><span class="contact-platform-description">${esc(description)}</span></a>` : '';
    return `<section class="slide contact-slide" id="contact">
      <div class="contact-graph-paper" aria-hidden="true"></div>
      <div class="contact-grid">
        <div class="contact-left">
          <div class="section-label">08 / KEEP IN TOUCH</div>
          <h2>Let's talk<br><em>data.</em></h2>
          <p class="contact-intro">Thanks for exploring my work. I'm always glad to connect over research, data analysis, and ideas worth investigating.</p>
          <div class="contact-research">
            <div class="contact-research-head"><span class="contact-announcement-icon">${announceIcon}</span><h3>OPEN TO RESEARCH COLLABORATION</h3></div>
            <p>I'm open to collaborating on research projects I'm currently developing. If any of the studies featured in <a href="#publications" class="contact-research-link" data-open-research aria-label="Open Research in Progress in Scientific Publications">Research in Progress<span aria-hidden="true"> ↗</span></a> aligns with your interests or expertise, feel free to reach out via <strong>email</strong> or <strong>LinkedIn</strong> to explore potential collaboration.</p>
          </div>
          <div class="contact-orbit" aria-hidden="true"><span></span><span></span><span></span></div>
        </div>
        <div class="contact-panel contact-hybrid"><div class="contact-panel-top"><span>CONNECT WITH ME</span><span>↗</span></div>
          ${contactRow('LinkedIn',p.name,p.linkedin)}
          ${p.email?contactRow('Email','Email me',`mailto:${p.email}`):''}
          <div class="contact-group" role="group" aria-label="Research and digital work">
            <h3 class="contact-group-title">RESEARCH &amp; DIGITAL WORK</h3>
            <div class="contact-platform-grid">
              ${platform('Google Scholar','Research publications',p.googleScholar,'scholar')}
              ${platform('GitHub','Research code',p.github,'github')}
              ${platform('RPubs','Teaching materials',p.rpubs,'book')}
              ${platform('Tableau','Data visualization',p.tableau,'tableau')}
            </div>
          </div>
          ${validLink(p.instagram)?`<div class="contact-group contact-social" role="group" aria-label="Social"><h3 class="contact-group-title">SOCIAL</h3><a class="contact-social-link" href="${esc(p.instagram)}" target="_blank" rel="noopener noreferrer"><span class="contact-symbol">${icon('instagram')}</span><span>Instagram <span aria-hidden="true">↗</span></span></a></div>`:''}
          ${p.cv?link(p.cv,'Download CV','contact-cta'):''}
          <button type="button" class="contact-pdf-button" onclick="window.print()">↓ Save as PDF</button>
          <div class="contact-sig">${esc(p.name)}</div>
        </div>
      </div>
    </section>`;
  }
  const renderers = { cover:renderCover, about:renderAbout, education:renderEducation, experience:renderExperience, focus:renderFocus, project:renderProject, lab:renderLab, publications:renderPublications, certifications:renderCertificates, contact:renderContact };
  $('slides').innerHTML = pages.map(p=>renderers[p.type](p.item)).join('');
  $('nav').innerHTML = pages.map((p,i)=>`<button type="button" class="nav-button" data-index="${i}" aria-controls="${p.id}" aria-current="false">${esc(p.label)}</button>`).join('');


// ============================================
// EDUCATION — PUBLICATIONS & DOCUMENTATION
// ============================================

$('slides').addEventListener('click', event => {

  // 1. Open Master's publications popup
  const publicationsButton = event.target.closest(
    '[data-open-edu-publications]'
  );

  if (publicationsButton) {
    const modal = $('eduPubModal');

    if (modal && !modal.open) {
      modal.showModal();
    }

    return;
  }

  // 2. Open documentation or certificate
  const photoButton = event.target.closest(
    '[data-edu-photo]'
  );

  if (photoButton) {
    const modal = $('eduPhotoDialog');

    $('eduPhotoType').textContent =
      photoButton.dataset.eduType === 'certificate'
        ? 'CONFERENCE CERTIFICATE'
        : 'DOCUMENTATION';

    $('eduPhotoTitle').textContent =
      photoButton.dataset.eduCaption || 'Preview';

    const img = document.createElement('img');

    img.src = photoButton.dataset.eduPhoto;
    img.alt = photoButton.dataset.eduCaption ||
      'Document preview';

    img.onerror = () => {
      $('eduPhotoContent').textContent =
        'Image unavailable: please check the filename in assets.';
    };

    $('eduPhotoContent').replaceChildren(img);

    if (modal && !modal.open) {
      modal.showModal();
    }
  }

});

function initTeaching() {
  const section = document.getElementById('experience-1');
  if (!section) return;

  const t = data.teaching || {};
  const photos = (t.photos || []).filter(p =>
    /^assets\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(p.src || '')
  );

  const slides = [...section.querySelectorAll('[data-teach-slide]')];
  const dots = [...section.querySelectorAll('[data-teach-dot]')];
  const byId = id => section.querySelector('#' + id);

  let current = 0;
  let timer = null;
  let playing = !window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const pad = n => String(n).padStart(2, '0');

  function showPhoto(n) {
    if (!photos.length) return;

    current = (n + photos.length) % photos.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-current', i === current);
      slide.setAttribute('aria-hidden',
        i === current ? 'false' : 'true');
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-current', i === current);
      dot.setAttribute('aria-current',
        i === current ? 'true' : 'false');
    });

    byId('teachCount').textContent =
      `${pad(current + 1)} / ${pad(photos.length)}`;
  }

  function restart() {
    clearInterval(timer);

if (
  playing &&
  photos.length > 1 &&
  !document.hidden
) {

      timer = setInterval(() => {
        if (
          section.classList.contains('is-active') &&
          !byId('teachGalleryDialog').open
        ) {
          showPhoto(current + 1);
        }
      }, 5300);
    }
  }

  byId('teachPrev')?.addEventListener('click', () => {
    showPhoto(current - 1);
    restart();
  });

  byId('teachNext')?.addEventListener('click', () => {
    showPhoto(current + 1);
    restart();
  });

  dots.forEach(dot => dot.addEventListener('click', () => {
    showPhoto(Number(dot.dataset.teachDot));
    restart();
  }));

  const play = byId('teachPlay');

  function syncPlay() {
    if (play) {
      play.textContent = playing ? 'Ⅱ' : '▶';
      play.setAttribute('aria-label',
        playing ? 'Pause slideshow' : 'Resume slideshow');
    }
  }

  play?.addEventListener('click', () => {
    playing = !playing;
    syncPlay();
    restart();
  });

  syncPlay();

  // Photo lightbox
  const photoDialog = byId('teachGalleryDialog');

  function enlarge() {
    if (!photos.length) return;

    byId('teachPhotoTitle').textContent =
      photos[current].caption;

    byId('teachPhotoLarge').src = photos[current].src;
    byId('teachPhotoLarge').alt = photos[current].alt;

    clearInterval(timer);
    photoDialog.showModal();
  }

  byId('teachZoom')?.addEventListener('click', enlarge);

byId('teachViewport')?.addEventListener('click', () => {
  enlarge();
});


  photoDialog?.addEventListener('close', restart);

  // Course resource popups
  const courseDialog = byId('teachCourseDialog');
  const courses = t.courses || [];

  // Data Science only — user-approved Studio Navigator V3.
  const content = byId('teachCourseContent');
  let materials = [], studioKind = 'rpubs', selected = 0;
  function fallbackArt(r){
   const yt=r.type==='youtube';
   const title=r.name;
   const tones={
    SQL:['#0e4d8c','#0caeab'], Visualization:['#2858a4','#5eb8c9'], Regression:['#16568c','#6d85dc'],
    EDA:['#255d89','#2eb5b5'],Learning:['#075b76','#35aa85'], Selection:['#194f91','#8a8de1'],
    Feature:['#175e86','#29b7a7'], Distance:['#2c468a','#6a9be0'], Tree:['#326a6b','#7eae77'],
    Additional:['#697e9c','#66c2b1'], Practicum:['#753f70','#c56c9d']
   };
   const k=Object.keys(tones).find(k=>title.includes(k))||(yt?'Practicum':'Additional');
   const [main,end]=tones[k];
   const lines=[];const words=title.replace(/^Practicum 10\s*\|\s*Video\s*\d+:?\s*/i,'').split(' ');
   let line='';for(const word of words){if((line+' '+word).trim().length>26&&line){lines.push(line);line=word;}else{line=(line+' '+word).trim()}}if(line)lines.push(line);
   const fs=title.length>65?'25':'30';
   const text=lines.slice(0,4).map((s,i)=>`<text x="68" y="${300+i*47}" fill="#fff" font-size="${fs}" font-family="Arial, sans-serif" font-weight="700">${escapeSVG(s)}</text>`).join('');
   const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620"><defs><linearGradient id="g" x2=".92" y2="1"><stop stop-color="${main}"/><stop offset="1" stop-color="${end}"/></linearGradient></defs><rect width="1000" height="620" fill="url(#g)"/><g fill="none" stroke="#fff" stroke-opacity=".18"><circle cx="884" cy="85" r="290" stroke-width="3"/><circle cx="884" cy="85" r="232" stroke-width="2"/><circle cx="884" cy="85" r="176" stroke-width="2"/><path d="M0 565C260 455 510 600 1000 450" stroke-width="4"/></g><rect x="66" y="63" width="${yt?230:235}" height="48" rx="24" fill="#fff" opacity=".17"/><text x="90" y="94" fill="#fff" font-size="21" font-family="Arial" font-weight="700" letter-spacing="2">${yt?'VIDEO LESSON':'RPUBS MATERIAL'}</text><path d="M65 158H355" stroke="#fff" stroke-opacity=".36" stroke-width="3"/>${text}<text x="68" y="555" fill="#fff" opacity=".78" font-size="23" font-family="Arial">DATA SCIENCE · IPB UNIVERSITY</text></svg>`;
   return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  function escapeSVG(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  function picture(r){return `<div class="thumb ${r.type==='youtube'?'is-youtube':''}"><img alt="Preview thumbnail for ${esc(r.name)}" src="${esc(fallbackArt(r))}" loading="eager" data-thumbnail-source="fallback" data-remote="${esc(r.thumb)}"/><span class="thumb-source">${r.type==='youtube'?'YOUTUBE':'RPUBS'}</span>${r.type==='youtube'?'<span class="play-icon" aria-hidden="true">▶</span>':''}</div>`;}
  function itemList(){return materials.filter(r=>r.type===studioKind);}
  function statusText(r){return r.status==='soon'?'COMING SOON':r.status==='loading'?'READING TITLE':r.status==='missing'?'TITLE UNAVAILABLE':r.status==='unverified'?'TITLE PENDING':'AVAILABLE';}
  function sourceInfo(r){return r.type==='youtube'?'YouTube lesson':r.type==='rpubs'?'RPubs · teaching notes':'Final practicum project';}
  function studio(){
   const list=itemList();if(!list.length)return `<p>No resources in this category yet.</p><button type="button" data-studio-kind="rpubs">Back to notes</button>`;selected=Math.max(0,Math.min(selected,list.length-1));const r=list[selected];
   const promo=r.type==='kaggle'?'<div class="project-art" aria-hidden="true"><span>✳</span><b>PROJECT IN PREPARATION</b></div>':picture(r);
   const p=r.description;
   return `<div class="layout-header"><div><div class="eyebrow">STUDIO NAVIGATOR</div><div class="description">Select a material or video to view its thumbnail and short description.</div></div><span class="count-pill">${materials.filter(r=>r.type==='rpubs').length} RPubs · ${materials.filter(r=>r.type==='youtube').length} videos · ${materials.filter(r=>r.type==='kaggle').length} project</span></div><div class="studio"><aside class="studio-sidebar"><h3>Resource browser</h3><p>Browse the materials by category.</p><div class="studio-kind"><button type="button" data-studio-kind="rpubs" aria-pressed="${studioKind==='rpubs'}" class="${studioKind==='rpubs'?'active':''}">RPubs · ${materials.filter(r=>r.type==='rpubs').length}</button><button type="button" data-studio-kind="youtube" aria-pressed="${studioKind==='youtube'}" class="${studioKind==='youtube'?'active':''}">Videos · ${materials.filter(r=>r.type==='youtube').length}</button><button type="button" data-studio-kind="kaggle" aria-pressed="${studioKind==='kaggle'}" class="${studioKind==='kaggle'?'active':''}">Kaggle · soon</button></div><nav class="studio-menu" aria-label="Teaching materials">${list.map((x,i)=>`<button type="button" class="studio-item ${i===selected?'selected':''}" data-studio-item="${i}" aria-current="${i===selected?'true':'false'}">${x.type==='kaggle'?'<div class="coming-mini">✳</div>':picture(x)}<span class="studio-item-label"><b>${esc(x.name)}</b><small>${esc(sourceInfo(x))}</small></span></button>`).join('')}</nav></aside><article class="studio-stage">${promo}<div class="studio-stage-head"><div><span class="resource-type">${r.type==='kaggle'?'FINAL PROJECT / KAGGLE':r.type==='youtube'?'VIDEO LESSON / YOUTUBE':'TEACHING NOTES / RPUBS'}</span><h3>${esc(r.name)}</h3></div><span class="${r.status==='soon'?'status-soon':'status-soft'}">${statusText(r)}</span></div><p>${esc(p)}</p>${validLink(r.url)?`<a class="studio-action" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${r.type==='youtube'?'Watch video':'Open RPubs material'} <span>↗</span></a>`:''}<div class="studio-bottom"><span>${esc(sourceInfo(r))}</span><span>DATA SCIENCE · IPB UNIVERSITY</span></div></article></div>`;
  }
  function hydrateThumbnails(){
   for(const el of content.querySelectorAll('img[data-remote]')){
    const trySources=[el.dataset.remote];
    if(el.dataset.remote.includes('image.thum.io/get/')){
     const orig=el.dataset.remote.split('/https://rpubs.com/')[1];
     if(orig)trySources.push('https://s0.wp.com/mshots/v1/'+encodeURIComponent('https://rpubs.com/'+orig)+'?w=1000');
    }
    const tryNext=(i)=>{
     if(i>=trySources.length)return; // keep visible, source-specific fallback cover
     const probe=new Image();
     probe.onload=()=>{if(el.isConnected && probe.naturalWidth>100){el.src=trySources[i];el.dataset.thumbnailSource="original";}else if(el.isConnected)tryNext(i+1);};
     probe.onerror=()=>tryNext(i+1);
     probe.src=trySources[i];
    };tryNext(0);
   }
  }
  function renderStudio() {
    const menu = content.querySelector('.studio-menu');
    const scrollTop = menu?.scrollTop || 0, scrollLeft = menu?.scrollLeft || 0;
    const focus = document.activeElement;
    const kindFocus = focus?.dataset?.studioKind;
    const itemFocus = focus?.dataset?.studioItem;
    content.innerHTML = studio();
    hydrateThumbnails();
    const newMenu = content.querySelector('.studio-menu');
    if (newMenu) { newMenu.scrollTop = scrollTop; newMenu.scrollLeft = scrollLeft; }
    if (kindFocus) content.querySelector(`[data-studio-kind="${kindFocus}"]`)?.focus({preventScroll:true});
    else if (itemFocus !== undefined) content.querySelector(`[data-studio-item="${itemFocus}"]`)?.focus({preventScroll:true});
  }
  content.addEventListener('click', e => {
    if (!courseDialog.classList.contains('teach-studio-modal')) return;
    const button = e.target.closest('button[data-studio-kind],button[data-studio-item]');
    if (!button) return;
    if (button.dataset.studioKind) { studioKind = button.dataset.studioKind; selected = 0; }
    else selected = Number(button.dataset.studioItem);
    renderStudio();
  });


  section.querySelectorAll('[data-teach-course]').forEach(button => {
    button.addEventListener('click', () => {
      const i = Number(button.dataset.teachCourse);
      const course = courses[i];
      if (!course) return;

      byId('teachCourseKicker').textContent =
        `${pad(i + 1)} / ${course.name.toUpperCase()}`;

      byId('teachCourseTitle').textContent =
        course.popupTitle || 'Resources';

      const useStudio = course.id === 'data-science' && Array.isArray(course.studioResources) && course.studioResources.length > 0;
      courseDialog.classList.toggle('teach-studio-modal', useStudio);
      if (useStudio) {
        materials = course.studioResources;
        studioKind = 'rpubs';
        selected = 0;
        renderStudio();
        courseDialog.showModal();
        return;
      }

      const intro = `
        <p class="teach-popup-intro">
          ${esc(course.popupIntro || '')}
        </p>
      `;

      const rows = (course.resources || []).map(r => `
        <div class="teach-resource-row">
          <div>
            <strong>${esc(r.title)}</strong>
            <p>${esc(r.detail)}</p>
          </div>

          ${validLink(r.url)
            ? link(r.url, 'Open link', 'teach-resource-link')
            : `<span class="teach-resource-status">
                 ${esc(r.status || 'In progress')}
               </span>`}
        </div>
      `).join('');

      byId('teachCourseContent').innerHTML = intro + rows;
      courseDialog.showModal();
    });
  });

  // Close popups when clicking outside
  [photoDialog, courseDialog].forEach(dialog => {
    dialog?.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.addEventListener('visibilitychange', restart);
  restart();
}

// Initialize Teaching after the slide HTML is rendered
initTeaching();

  // Publications & Writing: interactive previews, filtering, and Education link.
  function initPublications() {
    const section = $('publications');
    if (!section) return;
    const scientific = $('pwScienceDialog');
    const articleDialog = $('pwArticleDialog');
    const publishedResearchDialog = $('pwPublishedResearchDialog');
    const papers = data.scientificWorks || {};
    const articles = data.articles || [];

    const writing = data.currentWriting || [];
    // Icons used only for Current Writing.
    function writingTopicIcon(topic) {
      if (topic === "climate") {
        return `
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3C9 7 6 9.8 6 13.2A6 6 0 0 0 18 13.2C18 9.8 15 7 12 3Z"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M9.8 13.5c.4 1.4 1.5 2.3 3 2.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
        `;
      }

      if (topic === "protest") {
        return `
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 14V7.5c0-.6.4-1 1-1h1.2l7.2-2.7c.7-.3 1.6.2 1.6 1v13.4c0 .8-.8 1.3-1.6 1L6.2 16.5H5c-.6 0-1-.4-1-1V14Z"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
            />
            <path
              d="M15 8.5c1.6.4 3 1.7 3 3.5s-1.4 3.1-3 3.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
            <path
              d="M6.5 16.5 8 20h2"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        `;
      }

      return `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="5" y="4" width="14" height="16" rx="2"
            stroke="currentColor"
            stroke-width="1.8"
          />
          <path
            d="M8 8h8M8 12h8M8 16h5"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
      `;
    }
    // Two categories inside the existing writing popup.
    const writingTabs = document.createElement('div');
    writingTabs.className = 'pw-tabbar';
    writingTabs.setAttribute('role', 'tablist');
    writingTabs.setAttribute('aria-label', 'Writing categories');

    writingTabs.innerHTML = `
      <button type="button" class="pw-tab"
        role="tab"
        data-pw-writing-tab="published"
        aria-selected="true">
        Published Articles
      </button>
      <button type="button" class="pw-tab"
        role="tab"
        data-pw-writing-tab="current"
        aria-selected="false">
        Current Writing
      </button>
    `;

    articleDialog.querySelector('.pw-dialog-heading')
      .insertAdjacentElement('afterend', writingTabs);

    articleDialog.querySelector('.pw-dialog-title h3')
      .textContent = 'Data-Driven Writing';

    articleDialog.querySelector('.pw-dialog-title p')
      .textContent = 'Published articles and current writing projects.';

    const currentArea = document.createElement('div');
    currentArea.id = 'pwCurrentArea';
    currentArea.className = 'pw-preview-area pw-current-area';
    currentArea.hidden = true;

    $('pwPreviewArea')
      .insertAdjacentElement('afterend', currentArea);

    let currentWritingIndex = 0;
    let currentArticle = 0;

    const safePublishedUrl = value =>
      typeof value === 'string' && /^https:\/\/[^\s]+$/i.test(value);

    function researchVisualMarkup(paper) {
      const key = String(
        paper.visual || paper.cardTitle || paper.portfolioTitle || paper.title || paper.short || ''
      ).toLowerCase();

      let type = key;
      if (!['topic-network','energy-series','workforce-evidence','multiview-clusters','timor-timeline'].includes(type)) {
        if (/east timor|timor referendum|referendum|timor timur/.test(key)) type = 'timor-timeline';
        else if (/appliance|energy estimat/.test(key)) type = 'energy-series';
        else if (/workforce|skills development/.test(key)) type = 'workforce-evidence';
        else if (/multi.view|clustering|food security/.test(key)) type = 'multiview-clusters';
        else if (/trafficking|topic model/.test(key)) type = 'topic-network';
      }

      const library = {
      'topic-network': `<div aria-label="Conceptual research illustration" class="research-visual research-visual-1"><div class="research-visual-label">TEXT → THEMES</div><svg aria-label="Illustrative network connecting news texts to thematic clusters" role="img" viewbox="0 0 330 90"><defs><lineargradient id="netGradient" x1="0" x2="1"><stop stop-color="#8c8dff"></stop><stop offset="1" stop-color="#45cbb9"></stop></lineargradient></defs><g fill="none" opacity=".64" stroke="#93addd" stroke-width="1.2"><path d="M34 46 82 25 118 47 158 18 199 37 247 20 293 42"></path><path d="M34 46 72 71 118 47 175 72 199 37 253 66 293 42"></path><path d="M82 25 175 72M158 18 253 66M118 47 199 37" stroke-dasharray="3 4"></path></g><g fill="#fff" stroke-width="2.1"><circle cx="34" cy="46" r="9" stroke="#7d87fb"></circle><circle cx="82" cy="25" r="7" stroke="#8c94fd"></circle><circle cx="72" cy="71" r="6" stroke="#91a8f7"></circle><circle cx="118" cy="47" fill="#e6eaff" r="12" stroke="#687cf2"></circle><circle cx="158" cy="18" r="6" stroke="#48bddc"></circle><circle cx="175" cy="72" r="8" stroke="#7ac5ed"></circle><circle cx="199" cy="37" fill="#e4fbf5" r="11" stroke="#33bfae"></circle><circle cx="247" cy="20" r="7" stroke="#35b5c3"></circle><circle cx="253" cy="66" r="7" stroke="#50c9ac"></circle><circle cx="293" cy="42" r="9" stroke="#26b79c"></circle></g><g fill="#fff" opacity=".85"><circle cx="118" cy="47" r="3.5"></circle><circle cx="199" cy="37" r="3"></circle></g></svg></div>`,
      'energy-series': `<div aria-label="Conceptual research illustration" class="research-visual research-visual-2"><div class="research-visual-label">PREDICTION · STABILITY</div><svg aria-label="Illustrative energy prediction time series and stability ranges" role="img" viewbox="0 0 330 90"><defs><lineargradient id="energyFill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#5bbfff" stop-opacity=".28"></stop><stop offset="1" stop-color="#5bbfff" stop-opacity="0"></stop></lineargradient></defs><g opacity=".58" stroke="#a8cce6" stroke-width=".8"><path d="M8 20H316M8 45H316M8 70H316" stroke-dasharray="3 6"></path></g><path d="M8 64 30 56 50 64 71 30 92 39 115 16 137 34 158 22 180 47 205 29 224 44 246 23 267 38 290 19 318 32V83H8Z" fill="url(#energyFill)"></path><path d="M8 64 30 56 50 64 71 30 92 39 115 16 137 34 158 22 180 47 205 29 224 44 246 23 267 38 290 19 318 32" fill="none" stroke="#388bc9" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"></path><path d="M8 67 30 60 50 60 71 38 92 34 115 23 137 31 158 30 180 40 205 38 224 41 246 29 267 32 290 29 318 28" fill="none" stroke="#30bfa8" stroke-dasharray="4 5" stroke-linecap="round" stroke-width="2"></path><g fill="#fff" stroke="#379cdd" stroke-width="2"><circle cx="71" cy="30" r="4"></circle><circle cx="180" cy="47" r="4"></circle><circle cx="290" cy="19" r="4"></circle></g></svg></div>`,
      'workforce-evidence': `<div aria-label="Conceptual research illustration" class="research-visual research-visual-3"><div class="research-visual-label">EVIDENCE · SYNTHESIS</div><svg aria-label="Illustrative research evidence matrix and synthesis chart" role="img" viewbox="0 0 330 90"><g fill="none" stroke="#84b7cb" stroke-width="1"><rect fill="#ffffff77" height="63" rx="10" width="146" x="17" y="14"></rect><path d="M53 14V77M89 14V77M125 14V77M17 35H163M17 56H163" opacity=".55"></path></g><g fill="#45c3cc" opacity=".8"><rect height="9" rx="4" width="24" x="22" y="20"></rect><rect height="9" rx="4" width="24" x="58" y="40"></rect><rect height="9" rx="4" width="24" x="94" y="61"></rect><rect height="9" rx="4" width="24" x="130" y="20"></rect></g><g fill="#84aef0" opacity=".7"><rect height="9" rx="4" width="24" x="94" y="20"></rect><rect height="9" rx="4" width="24" x="22" y="61"></rect><rect height="9" rx="4" width="24" x="130" y="40"></rect></g><path d="M181 66H316" stroke="#9cbfd4" stroke-width="1.2"></path><g fill="#8ccaf3"><rect height="25" rx="5" width="18" x="194" y="41"></rect><rect height="39" rx="5" width="18" x="224" y="27"></rect></g><g fill="#45c6b6"><rect height="47" rx="5" width="18" x="254" y="19"></rect><rect height="31" rx="5" width="18" x="284" y="35"></rect></g><path d="M203 31 233 20 263 12 293 27" fill="none" stroke="#517fb9" stroke-dasharray="3 5" stroke-linecap="round" stroke-width="2"></path></svg></div>`,
      'multiview-clusters': `<div aria-label="Conceptual research illustration" class="research-visual research-visual-4"><div class="research-visual-label">MULTI-VIEW · CLUSTERS</div><svg aria-label="Illustrative overlapping clustering perspectives" role="img" viewbox="0 0 330 90"><g fill="none" stroke-width="1.8"><ellipse cx="107" cy="43" fill="#75caff12" rx="82" ry="32" stroke="#54b8d7" transform="rotate(-12 107 43)"></ellipse><ellipse cx="212" cy="44" fill="#61ddbd10" rx="83" ry="32" stroke="#43c4a8" transform="rotate(14 212 44)"></ellipse></g><g opacity=".9"><g fill="#438fdb"><circle cx="51" cy="34" r="5"></circle><circle cx="69" cy="57" r="4"></circle><circle cx="88" cy="37" r="5"></circle><circle cx="103" cy="56" r="3"></circle><circle cx="116" cy="24" r="4"></circle></g><g fill="#47bea9"><circle cx="207" cy="28" r="5"></circle><circle cx="225" cy="54" r="4"></circle><circle cx="247" cy="31" r="5"></circle><circle cx="266" cy="55" r="4"></circle><circle cx="282" cy="36" r="5"></circle></g><g fill="#888cf5"><circle cx="147" cy="35" r="4"></circle><circle cx="162" cy="59" r="5"></circle><circle cx="178" cy="39" r="4"></circle></g></g><path d="M138 13 154 29M196 69l11 10" stroke="#7e9ec2" stroke-dasharray="3 4" stroke-width="1.4"></path><g fill="none" opacity=".5" stroke="#8ba4c8" stroke-width="1"><path d="M51 34 88 37 103 56 147 35 178 39 207 28 247 31"></path><path d="M69 57 116 24 162 59 225 54 266 55"></path></g></svg></div>`,
      'timor-timeline': `<div aria-label="Conceptual research illustration" class="research-visual research-visual-5"><div class="research-visual-label">LITERATURE · 2000–2026</div><svg aria-label="Illustrative publication timeline connecting the 1999 referendum to subsequent scholarly literature" role="img" viewbox="0 0 330 90"><path d="M25 53H306" stroke="#9fbfd6" stroke-linecap="round" stroke-width="2.2"></path><path d="M25 53H306" stroke="#37b8ad" stroke-dasharray="3 8" stroke-linecap="round" stroke-width="2.2"></path><circle cx="35" cy="53" fill="#f1f5ff" r="8" stroke="#7c86ff" stroke-width="2.7"></circle><circle cx="112" cy="53" fill="#fff" r="5" stroke="#679de0" stroke-width="2"></circle><circle cx="177" cy="53" fill="#fff" r="5" stroke="#67bfe0" stroke-width="2"></circle><circle cx="238" cy="53" fill="#fff" r="5" stroke="#48b9b1" stroke-width="2"></circle><circle cx="299" cy="53" fill="#e2fff5" r="8" stroke="#24b797" stroke-width="2.7"></circle><g fill="none" stroke="#5a9dc5" stroke-width="1.5"><rect height="23" rx="3" width="19" x="86" y="20"></rect><path d="M91 27h9M91 33h7"></path><rect height="23" rx="3" width="19" x="166" y="12"></rect><path d="M171 19h9M171 25h7"></path><rect height="23" rx="3" width="19" x="245" y="18"></rect><path d="M250 25h9M250 31h7"></path></g><text fill="#6677ba" font-family="sans-serif" font-size="11" font-weight="800" text-anchor="middle" x="35" y="79">1999</text><text fill="#299a93" font-family="sans-serif" font-size="11" font-weight="800" text-anchor="middle" x="299" y="79">2026</text></svg></div>`
      };

      return library[type] || `
        <div class="research-visual pw-research-visual">
          <div class="research-visual-label">RESEARCH OVERVIEW</div>
          <svg viewBox="0 0 330 90" role="img" aria-label="Illustrative research overview">
            <path d="M20 65H310M36 52 94 28 152 47 205 21 266 42 307 24" fill="none" stroke="#70b8dc" stroke-width="2.6" stroke-linecap="round"/>
            <g fill="#fff" stroke="#38bfa9" stroke-width="2">
              <circle cx="36" cy="52" r="6"/><circle cx="94" cy="28" r="6"/><circle cx="152" cy="47" r="6"/><circle cx="205" cy="21" r="6"/><circle cx="266" cy="42" r="6"/><circle cx="307" cy="24" r="6"/>
            </g>
          </svg>
        </div>`;
    }

    function researchType(paper) {
      const name = String(paper.visual || paper.cardTitle || paper.portfolioTitle || paper.title || paper.short || '').toLowerCase();
      if (/timor-timeline|east timor|timor referendum|referendum|timor timur/.test(name)) return 'timor-timeline';
      if (/energy-series|appliance|energy estimat/.test(name)) return 'energy-series';
      if (/workforce-evidence|workforce|skills development/.test(name)) return 'workforce-evidence';
      if (/multiview-clusters|multi.view|clustering|food security/.test(name)) return 'multiview-clusters';
      if (/topic-network|trafficking|topic model/.test(name)) return 'topic-network';
      return 'other';
    }

    function drawScience() {
      const target = $('pwScienceBody');
      if (!target) return;

      const items = [
        ...(papers.review || []),
        ...(papers.progress || [])
      ];

      const accentByType = {
        'topic-network': '#7c86ff',
        'energy-series': '#62c5ff',
        'workforce-evidence': '#34a7b7',
        'multiview-clusters': '#30b892',
        'timor-timeline': '#87b0e8',
        other: '#62c5ff'
      };

      const knownCopy = {
        'topic-network': {
          title: 'Topic modeling of human trafficking news in NTT',
          description: 'Comparing topic-modeling approaches for geographic and socioeconomic analysis of human trafficking news.',
          status: 'Submitted · Parameter',
          foot: 'Parameter: Jurnal Matematika, Statistika dan Terapannya'
        },
        'energy-series': {
          title: 'Stability-driven appliance energy estimation',
          description: 'Evaluating predictive accuracy, resampling stability, and model consistency in machine learning.',
          status: 'Research & Manuscript Development',
          foot: 'Applied machine learning · Energy estimation'
        },
        'workforce-evidence': {
          title: 'Workforce skills: A review of statistical evidence',
          description: 'Reviewing methods and findings across 118 studies on workforce skills development.',
          status: 'Manuscript Revision',
          foot: 'Systematic literature review · 118 studies'
        },
        'multiview-clusters': {
          title: 'Stability in multi-view clustering for food security',
          description: 'Studying clustering quality and resampling stability in food-security applications.',
          status: 'Research & Manuscript Development',
          foot: 'Monte Carlo simulations · Food security'
        },
        'timor-timeline': {
          title: 'Research on the 1999 East Timor referendum',
          description: 'A structured review of 47 Scopus documents examining scholarly themes and the consequences of the 1999 referendum.',
          status: 'Research Development',
          foot: 'Bibliometric & thematic review · 2000–2026'
        }
      };

      const cards = items.map((paper) => {
        const type = researchType(paper);
        const known = knownCopy[type] || {};
        const title = paper.cardTitle || paper.portfolioTitle || known.title || paper.short || paper.title || 'Research project';
        const description = paper.cardDescription || paper.portfolioSummary || known.description || paper.description || '';
        const status = paper.cardStatus || paper.stageLabel || known.status || 'Research Development';
        const footnote = paper.footnote || known.foot || paper.venue || '';
        const accent = /^#[0-9a-fA-F]{6}$/.test(paper.accent || '')
          ? paper.accent : accentByType[type];

        return `
          <article class="pw-research-card pw-research-card-illustrated" style="--pw-research-accent:${accent}">
            <div class="pw-research-meta">
              <span class="pw-research-status">${esc(status)}</span>
            </div>
            <h4>${esc(title)}</h4>
            <p>${esc(description)}</p>
            ${researchVisualMarkup(paper)}
            ${footnote ? `<div class="pw-research-foot">${esc(footnote)}</div>` : ''}
          </article>
        `;
      }).join('');

      target.innerHTML = `
        <div class="pw-research-summary">
          <section class="pw-research-published-first" aria-label="Published research">
            <span class="pw-research-published-label">PUBLISHED RESEARCH</span>
            <button type="button" class="pw-research-published-button" data-pw-education>
              <span class="pw-research-published-icon" aria-hidden="true">${icon('book')}</span>
              <span class="pw-research-published-copy">
                See published research
                <small>Master's &amp; Bachelor's Studies</small>
              </span>
              <span class="pw-research-published-arrow" aria-hidden="true">↗</span>
            </button>
          </section>
          <section class="pw-research-intro" aria-label="Research in progress">
            <div class="pw-research-intro-title">RESEARCH IN PROGRESS</div>
            <p>Research and manuscripts at different stages of development.</p>
          </section>
          <div class="pw-research-cards">
            ${cards || '<p class="pw-empty">Research projects will be added here.</p>'}
          </div>
        </div>
      `;
    }

    function drawPublishedResearch() {
      const target = $('pwPublishedResearchContent');
      if (!target) return;
      const all = data.publications || [];
      const groups = [
        {key:'master', label:"Publications during Master's Studies", dates:'2024–2026 · IPB University'},
        {key:'bachelor', label:"Publications during Bachelor's Studies", dates:'2018–2022 · Universitas Pattimura'}
      ];
      target.innerHTML = groups.map(group => {
        const items = all.filter(p => p.study === group.key);
        return `<section class="pw-published-group">
          <div class="pw-published-group-head"><h4>${esc(group.label)}</h4><p>${esc(group.dates)}</p></div>
          <div class="pw-published-group-items">${items.map(p => `
            <a class="pw-published-entry" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">
              <span class="pw-published-entry-copy"><small>${esc(p.source)}</small><strong>${esc(p.title)}</strong></span>
              <span class="pw-published-external" aria-hidden="true">↗</span>
            </a>`).join('')}</div>
        </section>`;
      }).join('');
    }

    function drawArticleList() {
      $('pwArticleOptions').innerHTML = articles.map((a,i)=>`
        <button type="button" class="pw-article-option" data-pw-article="${i}" aria-selected="${i===currentArticle}">
          <span class="pw-option-kicker">${esc(a.date)}</span>
          <strong>${esc(a.title)}</strong>
          <span class="pw-option-meta">${esc(a.publisher)} · ${esc(a.category)}</span>
        </button>`).join('');
    }
    function showArticle(index) {
      if (!articles.length) return;
      currentArticle = Math.max(0, Math.min(index, articles.length - 1));
      const a = articles[currentArticle];
      drawArticleList();
      $('pwBrowserURL').textContent = a.domain + ' / ' + a.category;
      $('pwMediaTitle').textContent = a.publisher;
      $('pwArticleDate').textContent = a.longDate.toUpperCase() + ' · ' + a.category.toUpperCase();
      $('pwArticleTitle').textContent = a.title;
      $('pwArticleDek').textContent = a.dek;
      $('pwByline').textContent = 'By Unique Desyrre A. Resiloy';
      $('pwSummary').textContent = a.summary;
      $('pwImageLabel').textContent = a.publisher + ' · Published article';
      $('pwFallbackIcon').textContent = a.publisher === 'Floresa' ? 'F.' : 'B.';
      const link = $('pwReadLink');
      if (safePublishedUrl(a.url)) {
        link.href = a.url;
        link.textContent = 'Read on ' + a.publisher + ' ↗';
        link.hidden = false;
      } else {
        link.hidden = true;
      }
      const img = $('pwFeatureImage');
      img.hidden = true;
      img.onload = () => { img.hidden = false; };
      img.onerror = () => { img.hidden = true; };
      if (/^(https:\/\/|assets\/)[^\s]+$/i.test(a.image || "")) {
  img.src = a.image;
} else {
  img.removeAttribute("src");
}
      $('pwPreviewArea').scrollTop = 0;
    }


function showCurrentWriting(index) {

  // Display an empty state if no manuscripts are listed.
  if (!writing.length) {
    $('pwArticleOptions').innerHTML = '';
    currentArea.innerHTML =
      '<p class="pw-empty">No current writing projects listed.</p>';
    return;
  }

  currentWritingIndex = Math.max(
    0,
    Math.min(Number(index) || 0, writing.length - 1)
  );

  // LEFT PANEL: selectable writing projects.
  $('pwArticleOptions').innerHTML = writing.map((w, i) => {

    const topic =
      w.topic === 'climate' || w.topic === 'protest'
        ? w.topic
        : 'default';

    return `
      <button
        type="button"
        class="pw-writing-option ${i === currentWritingIndex ? 'is-active' : ''}"
        data-pw-current="${i}"
        aria-selected="${i === currentWritingIndex}"
      >

        <div class="pw-writing-option-top">

          <span class="pw-writing-topic-icon is-${topic}">
            ${writingTopicIcon(topic)}
          </span>

          <span class="pw-writing-type">
            ${esc(w.type || 'WRITING PROJECT')}
          </span>

        </div>

        <strong class="pw-writing-option-title">
          ${esc(w.short || w.title)}
        </strong>

        <div class="pw-writing-option-stage">
          <span class="pw-writing-stage-dot"></span>
          <span>${esc(w.stage || 'Submitted manuscript')}</span>
        </div>

      </button>
    `;

  }).join('');


  // RIGHT PANEL: details of the selected manuscript.
  const w = writing[currentWritingIndex];

  const topic =
    w.topic === 'climate' || w.topic === 'protest'
      ? w.topic
      : 'default';

  // Supports both the previous and updated data.js structure.
  const description = w.summary || w.description || '';

  const chips =
    Array.isArray(w.chips) && w.chips.length
      ? w.chips
      : (w.method ? w.method.split(' · ') : []);

  const note =
    w.note ||
    'Not publicly available yet. A reading link will be added after publication.';


  currentArea.innerHTML = `

    <article class="pw-writing-sheet topic-${topic}">

      <div class="pw-writing-sheet-accent"></div>

      <div class="pw-writing-sheet-head">

        <div class="pw-writing-sheet-kicker-wrap">

          <span class="pw-writing-sheet-icon is-${topic}">
            ${writingTopicIcon(topic)}
          </span>

          <span class="pw-writing-sheet-kicker">
            DATA-DRIVEN WRITING · MANUSCRIPT
          </span>

        </div>

        <div class="pw-writing-sheet-mark is-${topic}" aria-hidden="true">
          ${writingTopicIcon(topic)}
        </div>

      </div>


      <h4 class="pw-writing-sheet-title">
        ${esc(w.title)}
      </h4>


      <p class="pw-writing-sheet-summary">
        ${esc(description)}
      </p>


      <div class="pw-writing-chip-row">

        ${chips.map(chip => `
          <span class="pw-writing-chip">
            ${esc(chip)}
          </span>
        `).join('')}

      </div>


      <div class="pw-writing-divider"></div>


      <div class="pw-writing-stage-block">

        <div class="pw-writing-stage-label">

          <span class="pw-writing-stage-icon">

            <svg viewBox="0 0 24 24" fill="none"
                 aria-hidden="true">

              <circle cx="12" cy="12" r="8"
                stroke="currentColor"
                stroke-width="1.8"/>

              <path d="M12 8v4l2.5 1.5"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"/>

            </svg>

          </span>

          <span>CURRENT STAGE</span>

        </div>

        <p class="pw-writing-stage-text">
          ${esc(w.stage)}
        </p>

      </div>


      <div class="pw-writing-note">
        ${esc(note)}
      </div>

    </article>

  `;

  currentArea.scrollTop = 0;
}

    function setWritingTab(tab) {
      const isCurrent = tab === 'current';

      $('pwPreviewArea').hidden = isCurrent;
      currentArea.hidden = !isCurrent;

      writingTabs.querySelectorAll('[data-pw-writing-tab]')
        .forEach(btn => {
          const chosen = btn.dataset.pwWritingTab === tab;
          btn.setAttribute('aria-selected', String(chosen));
          btn.tabIndex = chosen ? 0 : -1;
        });

      const label = articleDialog.querySelector(
        '.pw-article-list .pw-side-eyebrow'
      );

      const hint = articleDialog.querySelector(
        '.pw-article-list .pw-side-note'
      );

      if (label) {
        label.textContent = isCurrent
          ? 'CURRENT WRITING'
          : 'PUBLISHED ARTICLES · FLORESA & BENUA';
      }

      if (hint) {
        hint.textContent = isCurrent
          ? 'Select a manuscript to view its focus and current stage.'
          : 'Choose a title to update the article preview.';
      }

      if (isCurrent) {
        showCurrentWriting(currentWritingIndex);
      } else {
        showArticle(currentArticle);
      }
    }
    section.addEventListener('click', event => {
      const open = event.target.closest('[data-pw-open]');
      if (open) {
        if (open.dataset.pwOpen === 'science') {
          drawScience(); scientific.showModal();
        } else {
          currentArticle = 0;
          currentWritingIndex = 0;
          setWritingTab('published');
          articleDialog.showModal();
          articleDialog.querySelector('.pw-article-layout').scrollTop = 0;
        }
        return;
      }
      const close = event.target.closest('[data-pw-close]');
      if (close) {
        const dialog = close.closest('dialog');
        if (dialog?.open) dialog.close();
        return;
      }

      const writingTab = event.target.closest(
        '[data-pw-writing-tab]'
      );

      if (writingTab) {
        setWritingTab(writingTab.dataset.pwWritingTab);
        articleDialog.querySelector('.pw-article-layout').scrollTop = 0;
        return;
      }

      const pending = event.target.closest(
        '[data-pw-current]'
      );

      if (pending) {
        showCurrentWriting(Number(pending.dataset.pwCurrent));
        if (window.matchMedia('(max-width: 840px), (hover: none) and (pointer: coarse) and (max-height: 500px)').matches) currentArea.scrollIntoView({block:'start', behavior:'auto'});
        return;
      }
      const a = event.target.closest('[data-pw-article]');
      if (a) {
        showArticle(Number(a.dataset.pwArticle));
        if (window.matchMedia('(max-width: 840px), (hover: none) and (pointer: coarse) and (max-height: 500px)').matches) $('pwPreviewArea').scrollIntoView({block:'start', behavior:'auto'});
        return;
      }
      if (event.target.closest('[data-pw-education]')) {
        drawPublishedResearch();
        if (scientific.open) scientific.close();
        publishedResearchDialog.showModal();
      }
    });
    for (const dialog of [scientific, articleDialog, publishedResearchDialog]) {
      dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close();
      });
    }
  }
  initPublications();




  let active = 0;
  function goTo(index, updateHash=true) {
    const next = Math.max(0, Math.min(index,pages.length-1));
    active = next;
    document.querySelectorAll('.slide').forEach((el,i)=>{
      const visible = i===active;
      el.classList.toggle('is-active', visible);
      el.hidden = !visible;
      el.setAttribute('aria-hidden', String(!visible));
    });
    const buttons = $('nav').querySelectorAll('.nav-button');
    buttons.forEach((b,i)=>{ b.classList.toggle('active',i===active); b.setAttribute('aria-current',i===active?'page':'false'); });
    buttons[active]?.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'});
    $('counter').innerHTML = `${String(active+1).padStart(2,'0')} <small>/ ${String(pages.length).padStart(2,'0')}</small>`;
    $('progressFill').style.width = `${100*(active+1)/pages.length}%`;
    $('prev').disabled = active===0;
    $('next').disabled = active===pages.length-1;
    $('topNext').disabled = active===pages.length-1;
    if (updateHash && location.hash !== '#'+pages[active].id) history.replaceState(null,'','#'+pages[active].id);
    document.querySelector('.slide-stage').scrollTo({top:0,behavior:'instant'});
    window.scrollTo({top:0,behavior:'instant'});
  }
  $('nav').addEventListener('click',e=>{const b=e.target.closest('button[data-index]');if(b) goTo(Number(b.dataset.index));});
  // Contact → the SAME Scientific Publications popup (no duplicated research dialog).
  $('contact').addEventListener('click', event => {
    const link = event.target.closest('[data-open-research]');
    if (!link) return;
    event.preventDefault();
    const pubIndex=pages.findIndex(p=>p.id==='publications');
    if (pubIndex < 0) return;
    goTo(pubIndex);
    $('publications').querySelector('[data-pw-open="science"]')?.click();
  });
  $('homeButton').addEventListener('click',()=>goTo(0));
  $('prev').addEventListener('click',()=>goTo(active-1));
  $('next').addEventListener('click',()=>goTo(active+1));
  $('topNext').addEventListener('click',()=>goTo(active+1));
  window.addEventListener('keydown',e=>{
    if (e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) return;
    if (['ArrowRight','PageDown'].includes(e.key)) {e.preventDefault();goTo(active+1);}
    if (['ArrowLeft','PageUp'].includes(e.key)) {e.preventDefault();goTo(active-1);}
    if(e.key==='Home') {e.preventDefault();goTo(0);}
    if(e.key==='End') {e.preventDefault();goTo(pages.length-1);}
  });
  window.addEventListener('hashchange',()=>{const i=pages.findIndex(p=>'#'+p.id===location.hash);if(i>=0)goTo(i,false);});
  const start=pages.findIndex(p=>'#'+p.id===location.hash);
  goTo(start>=0?start:0,false);
})();


/* U_ARENA_ORGANIC_V22 — scoped addition; existing sections unchanged */
(() => {
'use strict';
const assetBase='assets/live-quiz-arena/';
const lab=document.getElementById('dashboard-lab');
const teaching=document.getElementById('experience-1');
if(!lab||!teaching||lab.querySelector('[data-arena-cover]'))return;
const oldGrid=lab.querySelector('.lab-projects');
const teachActions=teaching.querySelector('.teach-course-actions');
if(!oldGrid||!teachActions){console.error('Arena: required portfolio anchors missing');return;}
const oldCards=[...oldGrid.querySelectorAll('.lab-project-card')];
if(oldCards.length!==3){console.error('Arena: expected three existing projects; no changes applied');return;}
const host=document.createElement('div');host.dataset.arenaCover='';
const coverRoot=host.attachShadow({mode:'open'});
const coverStyle=document.createElement('style');coverStyle.textContent="*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 0 0,#e1edff,transparent 60%),radial-gradient(ellipse at 100% 100%,#dcfff2,transparent 65%),#edf6fa;font:15px/1.65 \"DM Sans\",\"Segoe UI\",Arial,sans-serif;color:#12375c;min-height:100vh;padding:24px;display:grid;place-items:center}button{font:inherit;cursor:pointer}button:focus-visible,summary:focus-visible{outline:3px solid #7c86ff;outline-offset:3px}.deck{width:min(1370px,100%);background:linear-gradient(125deg,#fff,#f4fafd 60%,#effff7);border-radius:25px;overflow:hidden;box-shadow:0 24px 65px #1647691c;position:relative}.stripe{height:4px;background:linear-gradient(90deg,#09295b,#2860a5,#7c86ff,#62c5ff,#63e5fb,#34a7b7,#75ffce,#abff72)}header{display:flex;align-items:center;gap:28px;border-bottom:1px solid #d9eaf3;padding:19px 40px}.brand{font-size:19px;font-weight:800;white-space:nowrap}.brand b{color:#128d9b}.nav{display:flex;gap:20px;flex-wrap:wrap;font-size:11px;color:#68849a}.nav strong{color:#205f9e}.stage{padding:32px 42px 40px;background:radial-gradient(ellipse at 95% 98%,#b5f8de44,transparent 50%)}.kicker{font-size:10px;letter-spacing:.14em;font-weight:800;color:#238995;text-transform:uppercase}h1,h2,h3,p{margin:0}h1{font-size:clamp(32px,4vw,48px);letter-spacing:-.055em;line-height:1.2;margin:8px 0 10px}p{color:#577c93}.feature{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr);gap:24px;align-items:center;margin-top:23px;padding:22px 24px;border:1px solid #cce3ed;border-radius:20px;background:linear-gradient(120deg,#fff,#eaf8ff,#e5fff2);box-shadow:0 12px 28px #214f7810}.feature h2{font-size:clamp(23px,2.5vw,31px);line-height:1.2;letter-spacing:-.045em;margin:8px 0}.feature h2 em{color:#168b91;font-style:normal}.feature p{font-size:14px;margin:9px 0 16px}.feature img{width:100%;max-height:210px;object-fit:contain;background:#0c1526;border-radius:13px;display:block}.primary{border:0;background:linear-gradient(110deg,#155ba0,#278c9a);color:white;border-radius:10px;padding:10px 16px;font-size:13px;font-weight:700}.projects{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:17px}.project{border:1px solid #d3e6ee;border-top:3px solid #7c86ff;border-radius:15px;padding:17px;background:linear-gradient(145deg,#fff,#f0fafc)}.project:nth-child(2){border-top-color:#34a7b7}.project:nth-child(3){border-top-color:#30b892}.project small{font-size:10px;color:#6b8fa5}.project h3{font-size:17px;line-height:1.3;margin:7px 0}.project p{font-size:12px}.footer{padding:13px 42px;border-top:1px solid #dce9f0;display:flex;justify-content:space-between;font-size:11px;color:#60849b}.footer b{color:#17548e}dialog{border:1px solid #c9e2ed;padding:0;width:min(1040px,calc(100vw - 28px));max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);border-radius:22px;background:#f7fcfd;color:#12375c;overflow:hidden;box-shadow:0 25px 100px #0b22394d}dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#203c58aa;backdrop-filter:blur(6px)}.head{display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-bottom:1px solid #dceaf1;gap:12px;flex:none}.head h2{font-size:22px;line-height:1.3;letter-spacing:-.04em}.head p{font-size:12px}.close{flex:none;width:39px;height:39px;background:white;color:#225c81;border:1px solid #cde1ec;border-radius:12px;font-size:22px}.content{padding:24px 26px;overflow:auto;min-height:0}.main{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:26px;align-items:start}.media{border-radius:14px;overflow:hidden;background:#0b1526;aspect-ratio:16/10;display:grid;place-items:center}.media img,.media video{width:100%;height:100%;max-height:100%;object-fit:contain;display:block}.choices{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.choices button{border:1px solid #d0e4ec;background:white;color:#386b84;border-radius:9px;font-size:11px;padding:8px 10px}.choices button[aria-pressed=true]{background:#e0f7f1;border-color:#8acdc5;color:#18776f;font-weight:700}.caption{font-size:11px;margin-top:9px;color:#68879b}.copy h3{font-size:28px;letter-spacing:-.045em;line-height:1.16;margin:8px 0 12px}.copy p{font-size:14px;line-height:1.7}.copy .role{font-size:12px;margin-top:15px}.proof{display:flex;gap:15px;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid #d9e8ef}.proof b{font-size:28px;color:#188d88;line-height:1}.proof span{font-size:12px;color:#50778b}.stack{border-top:1px solid #dceaf1;margin-top:22px;padding-top:16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}.stack span{font-size:11px;color:#245b7e;background:#e9f5f8;border:1px solid #d3e8ec;border-radius:7px;padding:5px 9px}.stack .kicker{background:none;border:0;padding:0;margin-right:5px}.more{font-size:12px;margin-top:12px;color:#577c93}.more summary{cursor:pointer;color:#24778d;font-weight:700}.more p{margin-top:8px}.note{font-size:11px;margin-top:12px;color:#68879b}@media(max-width:720px){body{padding:10px}header{padding:14px 18px;gap:10px}.nav{display:none}.stage{padding:24px 18px}.feature,.main{grid-template-columns:1fr;gap:16px}.feature{padding:16px}.projects{grid-template-columns:1fr}.footer{padding:12px 18px}.head{padding:15px}.head h2{font-size:19px}.content{padding:15px}.copy h3{font-size:24px}.media{aspect-ratio:16/10}.stack{margin-top:17px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}.deck{max-width:1370px}.brand{text-decoration:none;color:#12375c}.nav a{color:inherit;text-decoration:none}.nav a:hover{text-decoration:underline}.head .project-mark{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(135deg,#d9edff,#d8f9ef);color:#247c9d}.head .headcopy{flex:1;min-width:0}.head h2{overflow-wrap:anywhere}.head .close{align-self:flex-start}.content{flex:1 1 auto;overscroll-behavior:contain}.main{grid-template-columns:minmax(0,1.23fr) minmax(0,1fr);gap:24px}.gallery{min-width:0;padding:13px;border:1px solid #d2e6ef;border-radius:16px;background:linear-gradient(155deg,#fff,#f1fbf9)}.choices{margin:0 0 12px;display:flex;gap:6px;flex-wrap:wrap}.choices button{padding:9px 10px;font-weight:600}.gallery-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:3px 2px 9px}.gallery-top .number{font-size:11px;font-weight:700;color:#60879a;white-space:nowrap}.media{aspect-ratio:16/10;position:relative;background:#0b1526;border:1px solid #d0e4ec}.media.classroom{background:radial-gradient(ellipse at 30% 20%,#e2f1f6,#edf9f2)}.media.classroom img{object-fit:contain}.media.video{aspect-ratio:16/9}.media img,.media video{min-width:0;min-height:0;object-fit:contain}.gallery-nav{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;gap:8px;align-items:center;margin-top:11px}.gallery-nav[hidden]{display:none}.arrow{height:36px;border-radius:10px;border:1px solid #c6e1e9;background:#fff;color:#267b91;font-size:21px;line-height:1}.thumbs{display:flex;justify-content:center;gap:7px;min-width:0}.thumb{background:#e9f5f7;border:2px solid transparent;border-radius:7px;overflow:hidden;width:55px;height:42px;padding:0;min-width:0}.thumb img{display:block;width:100%;height:100%;object-fit:cover}.thumb[aria-pressed=true]{border-color:#249f9e;box-shadow:0 0 0 2px #c5eee5}.autoplay{grid-column:1/-1;justify-self:center;margin-top:2px;padding:6px 12px;border:1px solid #c6e1e9;border-radius:9px;background:#f7fcfd;color:#267b91;font-size:11px;font-weight:700;line-height:1.3}.autoplay:hover{background:#eaf8f6;border-color:#8bcfc7}.caption{min-height:2.9em;margin:11px 2px 0;line-height:1.5}.copy{padding:6px 1px}.copy h3{font-size:clamp(24px,2.3vw,30px);margin:7px 0 13px}.proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:start}.metric{display:flex;flex-direction:column;gap:6px;padding:7px 0}.metric b{font-size:29px}.metric span{font-size:11px;line-height:1.4}.proof-note{font-size:11px!important;margin-top:8px}.stack{margin-top:17px}.more{border-top:1px solid #dceaf1;padding-top:12px}.more dl{display:grid;grid-template-columns:minmax(90px,.35fr) 1fr;gap:6px 14px;margin:10px 0 0}.more dt{font-weight:700;color:#235d7f}.more dd{margin:0}.note{font-size:11px;line-height:1.5}.feature img{max-height:240px}.feature .primary{min-height:42px}.feature .kicker{line-height:1.6}.media video{width:100%;height:100%}.stripe{flex:none}.gallery .choices button:focus-visible,.arrow:focus-visible,.thumb:focus-visible{outline:2px solid #627aff;outline-offset:2px}.gallery-title{display:flex;gap:6px;align-items:center}.media-link{color:#23758c;font-weight:700;font-size:11px;display:inline-block;margin:6px 2px 0}.media-link[hidden]{display:none}.media-link{border:0;background:none;padding:5px 0;text-decoration:underline;cursor:pointer}.main.expanded{grid-template-columns:1fr}.main.expanded .media{aspect-ratio:auto;height:min(65vh,620px)}.main.expanded .copy{display:none}.feature .kicker{color:#227b88}.footer a{color:#17548e;text-decoration:none}.more summary{min-height:30px}.stack span{white-space:normal}@media(max-width:840px){dialog[open]{height:min(840px,calc(100vh - 20px));height:min(840px,calc(100dvh - 20px));width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}.content{flex:1 1 0;min-height:0;overflow-y:auto}.main{grid-template-columns:1fr;gap:16px}.gallery{padding:10px}.copy{padding:4px}.head{padding:15px 16px}.head .project-mark{width:36px;height:36px}.head h2{font-size:19px}.head p{font-size:11px}.choices button{flex:1 1 auto;font-size:10.5px;min-height:38px}.media.classroom{aspect-ratio:4/3}.more dl{grid-template-columns:1fr;gap:3px}.more dd{margin-bottom:7px}.gallery-nav{grid-template-columns:34px minmax(0,1fr) 34px}.thumb{width:46px;height:38px}.proof{gap:5px}.metric b{font-size:25px}.metric span{font-size:10px}.stack{gap:5px}.stack span{font-size:10px}.head .close{width:35px;height:35px}.content{padding:12px}.caption{min-height:0}}@media(max-width:360px){.head .project-mark{display:none}.choices button{padding:8px 5px;font-size:10px}.gallery{padding:8px}.thumbs{gap:4px}.thumb{width:39px;height:33px}.gallery-nav{gap:4px}.stage{padding:20px 14px}.content{padding:10px}.head{padding:12px}.copy h3{font-size:23px}}.media.system > img,.media.classroom > img{animation:arenaGalleryEnter 380ms cubic-bezier(.22,.65,.3,1) both}@keyframes arenaGalleryEnter{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}@media(prefers-reduced-motion:reduce){.media.system > img,.media.classroom > img{animation:none}}body{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px;padding:22px 26px 32px}.option-toolbar{width:min(1370px,100%);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:0 4px;color:#234963}.option-toolbar b{font-size:13px}.option-toolbar small{display:block;color:#54788c;font-size:11px}.option-buttons{display:flex;gap:6px;flex-wrap:wrap}.option-buttons button{font-size:11px;padding:8px 11px;border-radius:10px;color:#37637d;border:1px solid #c9dfeb;background:#ffffffb8;font-weight:650}.option-buttons button[aria-pressed=true]{background:#d9f4ed;border-color:#7fbfbb;color:#165e69;box-shadow:0 3px 10px #2b779415}.deck{flex:none;isolation:isolate;--edge:#d3e5ed;--shade:#17517716;--feature-bg:linear-gradient(130deg,#fff 0%,#edf6ff 54%,#e5fff1 100%);--card-bg:linear-gradient(145deg,#fff 0%,#f1f7ff 66%,#eafff6 100%)}.deck .stage{position:relative;isolation:isolate;padding:27px 42px 35px;background:radial-gradient(ellipse at 88% 95%,#a7f1db55,transparent 48%),radial-gradient(ellipse at 0% 8%,#d3eaff66,transparent 50%),linear-gradient(125deg,#f9fcfe,#f3fafb)}.deck .stage:before{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:linear-gradient(#71b7d511 1px,transparent 1px),linear-gradient(90deg,#71b7d511 1px,transparent 1px);background-size:34px 34px;mask-image:linear-gradient(110deg,transparent 20%,#000 90%)}.deck .stage-kicker{display:flex;align-items:center;gap:13px;color:#266a9e}.deck .stage-kicker i{width:48px;height:2px;background:linear-gradient(90deg,#7c86ff,#56cbeb,#8cfa9f)}.deck h1{font-size:clamp(37px,4.4vw,55px);color:#0d315b;font-weight:850;line-height:1.12;letter-spacing:-.055em}.deck h1 em{font-style:normal;color:#217e90;background:linear-gradient(120deg,#2359a1,#258b9a 68%,#249675);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent}.deck .stage>p{font-size:13.5px}.deck .feature,.deck .project{position:relative;isolation:isolate;overflow:hidden;border:1px solid var(--edge);box-shadow:0 14px 30px var(--shade),inset 0 1px 0 #fff;background:var(--card-bg);border-radius:21px}.deck .feature{background:var(--feature-bg);grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);padding:22px 25px;gap:25px;margin-top:22px}.deck .feature:before,.deck .project:before{content:\"\";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--accent,#285fa7),#62cdf2,#80efbd);z-index:1}.deck .feature:after,.deck .project:after{content:\"\";position:absolute;z-index:-1;pointer-events:none;top:-77px;right:-40px;width:240px;height:174px;border:1px solid #c4e2f288;border-radius:37px;transform:rotate(-22deg);background:linear-gradient(140deg,#d2e8ff35,#ebfff44d)}.deck .cover-top{display:flex;gap:9px;align-items:center;justify-content:space-between;flex-wrap:wrap}.deck .feature .cover-top{justify-content:flex-start}.deck .cover-top .kicker{font-size:10px;letter-spacing:.095em;color:#2c6e9d}.deck .cover-icon{display:grid;place-items:center;flex:none;width:46px;height:46px;background:linear-gradient(140deg,#d9eaff,#d8f9eb);border:1px solid #d5eaf0;border-radius:14px;color:#2a73a6;box-shadow:0 7px 18px #286c9b0c,inset 0 1px #ffffffb0}.deck .cover-icon svg{width:25px;height:25px}.deck .cover-status{display:inline-flex;align-items:center;gap:5px;padding:5px 8px;border-radius:99px;border:1px solid #cde2ee;background:linear-gradient(120deg,#e5f1ff,#e4f8f0);color:#306e8c;font-size:9px;line-height:1.35;font-weight:700;text-transform:uppercase;white-space:nowrap}.deck .cover-status i{width:5px;height:5px;border-radius:50%;background:var(--accent,#2eab91)}.deck .feature h2{font-size:clamp(23px,2.6vw,33px);color:#13375e;line-height:1.22;letter-spacing:-.044em;margin:10px 0}.deck .feature h2 em{color:#188b8b}.deck .feature p{max-width:620px;font-size:13px;line-height:1.65;margin:9px 0 16px}.deck .primary{background:linear-gradient(110deg,#15559b,#198f98);box-shadow:0 6px 16px #226f9c27,inset 0 1px #ffffff44;padding:10px 17px;min-height:40px}.deck .primary span{margin-left:14px}.deck .cover-screen{min-width:0;position:relative;border:1px solid #b8d6e4;border-radius:15px;overflow:hidden;background:#102038;box-shadow:0 12px 27px #143b6026}.deck .cover-screen img{width:100%;aspect-ratio:16/8.4;max-height:210px;object-fit:contain;border-radius:0;background:#0c1526}.deck .screen-label{display:flex;align-items:center;justify-content:space-between;background:linear-gradient(120deg,#12243c,#183c4d);padding:7px 11px;color:#b1e6e0;font-size:8px;font-weight:750;letter-spacing:.09em}.deck .screen-dots{display:flex;gap:4px}.deck .screen-dots i{width:5px;height:5px;background:#65badc;border-radius:50%}.deck .screen-dots i:nth-child(2){background:#7e8af5}.deck .screen-dots i:nth-child(3){background:#68e1b4}.deck .projects{gap:15px;margin-top:15px;align-items:stretch}.deck .project{--accent:#7c86ff;padding:19px 20px;display:flex;flex-direction:column;gap:0;min-width:0;min-height:264px}.deck .project-2{--accent:#2fa9b9}.deck .project-3{--accent:#30b892}.deck .project-motif{display:flex;align-items:center;gap:13px;position:relative;margin:13px 0 10px;min-height:46px}.deck .project h3{font-size:clamp(17px,1.65vw,22px);font-weight:780;line-height:1.22;letter-spacing:-.035em;color:#153e65;margin:0 0 8px}.deck .project p{font-size:12px;line-height:1.65;color:#4f7288;margin:0 0 14px}.deck .project-note{margin-top:auto;padding:9px 11px;border-radius:10px;background:linear-gradient(120deg,#e8f3fc,#e7f7f1);border:1px solid #d5e8ec;color:#4c7388;font-size:11px;line-height:1.5}.deck .mini-visual{display:none;width:100%;max-width:147px;color:#5397b3;margin-left:auto;flex:1}.deck .mini-visual svg{display:block;width:100%;height:50px}.deck .card-index{display:none}.deck[data-cover=\"02\"]{--feature-bg:linear-gradient(130deg,#fff,#e7f3ff 60%,#e0fff3);--card-bg:linear-gradient(145deg,#fff,#edf7ff 65%,#e8fbf3)}.deck[data-cover=\"02\"] .mini-visual{display:block}.deck[data-cover=\"02\"] .project-motif{padding:7px 9px;border:1px solid #d5e7ef;border-radius:13px;background:repeating-linear-gradient(0deg,transparent 0 14px,#d7e9f244 14px 15px),linear-gradient(120deg,#f3f8ff,#e7faf3)}.deck[data-cover=\"02\"] .project .cover-icon{width:39px;height:39px;background:#ffffffb8;box-shadow:none}.deck[data-cover=\"02\"] .project:after{display:none}.deck[data-cover=\"02\"] .feature:after{width:300px;height:230px}.deck[data-cover=\"03\"]{--card-bg:radial-gradient(ellipse at 100% 5%,#dbeaff88,transparent 55%),radial-gradient(ellipse at 80% 95%,#c9f9e377,transparent 58%),linear-gradient(145deg,#fff,#f1f8fd);--feature-bg:radial-gradient(ellipse at 90% 80%,#b4f1da88,transparent 60%),linear-gradient(120deg,#fff,#eaf4ff)}.deck[data-cover=\"03\"] .stage:before{mask-image:none;background:repeating-radial-gradient(ellipse at 32% -60%,transparent 0 42px,#91c5dc20 43px 44px,transparent 45px 63px),repeating-radial-gradient(ellipse at 105% 130%,transparent 0 46px,#7adbc522 47px 48px,transparent 49px 66px)}.deck[data-cover=\"03\"] .feature,.deck[data-cover=\"03\"] .project{border-radius:24px 50px 24px 24px}.deck[data-cover=\"03\"] .feature:after,.deck[data-cover=\"03\"] .project:after{width:240px;height:200px;top:-68px;right:-50px;border-radius:53% 43% 57% 35%;transform:rotate(-24deg);background:radial-gradient(ellipse,#c8e9f04d,transparent 75%);box-shadow:0 0 0 13px #d8f3ed45,0 0 0 29px #d6edf32a}.deck[data-cover=\"03\"] .project .cover-icon{border-radius:18px 18px 18px 6px}.deck[data-cover=\"03\"] .project-note{border:0;border-left:2px solid var(--accent);border-radius:3px 18px 18px 3px;background:linear-gradient(110deg,#d9edf980,#d9f8e980,transparent)}.deck[data-cover=\"04\"]{--feature-bg:linear-gradient(125deg,#103762,#195585 60%,#137c83);--card-bg:linear-gradient(150deg,#fff,#eaf4fe 70%,#e4f9f3)}.deck[data-cover=\"04\"] .feature{border-color:#32769b;--shade:#124e7830}.deck[data-cover=\"04\"] .feature h2{color:#fff}.deck[data-cover=\"04\"] .feature h2 em{color:#a0f7da}.deck[data-cover=\"04\"] .feature p{color:#d1e8f2}.deck[data-cover=\"04\"] .feature .kicker{color:#b6edeb}.deck[data-cover=\"04\"] .feature .cover-icon{background:#ffffff20;color:#baf6e9;border-color:#ffffff35}.deck[data-cover=\"04\"] .feature .cover-status{background:#ffffff15;color:#d7fff0;border-color:#ffffff40}.deck[data-cover=\"04\"] .feature .primary{background:linear-gradient(120deg,#e5f8ff,#d0fae9);color:#185b77}.deck[data-cover=\"04\"] .feature:after{border-color:#ffffff17;background:#ffffff0a;width:350px;height:240px}.deck[data-cover=\"04\"] .cover-screen{border-color:#85bad488}.deck[data-cover=\"04\"] .card-index{display:block;margin-left:auto;font-size:31px;font-weight:800;color:#9fbad066;letter-spacing:-.06em}.deck[data-cover=\"04\"] .project-note{background:#ffffff80;border:0;border-top:1px solid #cde2e9;border-radius:0;padding:10px 0 0}.deck[data-cover=\"04\"] .project:after{top:-100px;right:-64px;width:245px;height:215px}@media(max-width:1000px){.deck .stage{padding:24px 28px 30px}.deck .project{padding:15px}.deck .cover-top{gap:6px}.deck .project .cover-status{font-size:8px}.deck .project .kicker{font-size:9px}.deck .feature{gap:18px;padding:20px}.deck .project h3{font-size:18px}}@media(max-width:720px){body{padding:10px;gap:12px}.option-toolbar{padding:4px}.option-buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%}.option-buttons button{text-align:left;white-space:normal}.deck .stage{padding:22px 16px 24px}.deck .feature{grid-template-columns:1fr;padding:16px;gap:15px}.deck .projects{grid-template-columns:1fr}.deck .project{min-height:0;padding:18px}.deck .cover-screen img{max-height:220px}.deck .project h3{font-size:21px}.deck .project p{font-size:13px}.deck .project-note{font-size:12px}.deck .feature .cover-top{flex-wrap:wrap}.deck .feature .cover-status{font-size:8px}.deck h1{font-size:42px}.deck[data-cover=\"03\"] .feature,.deck[data-cover=\"03\"] .project{border-top-right-radius:35px}}:host{display:block;width:100%;min-width:0;font:15px/1.65 'DM Sans','Segoe UI',Arial,sans-serif;color:#12375c}.deck{width:100%;max-width:none;background:transparent;border-radius:0;box-shadow:none;overflow:visible}.deck .stage{padding:22px 5px 26px;border-radius:0;overflow:hidden}.deck .stage h1{margin:8px 0 10px}.deck .feature{margin-top:17px}.deck .project{min-height:230px}.deck .cover-screen img{max-height:185px}.deck .feature .cover-status{white-space:normal}.deck .project .cover-status{white-space:normal}.deck .stage>p{margin-bottom:0}@media(max-width:1000px){.deck .stage{padding:18px 4px}.deck .project{min-height:0}}@media(max-width:720px){.deck .stage{padding:15px 2px 20px}.deck .feature{grid-template-columns:1fr}.deck .projects{grid-template-columns:1fr}.deck .project{min-height:0}.deck h1{font-size:38px}.deck .feature h2{font-size:25px}}@media print{:host{display:none!important}}";
const cover=document.createElement('div');cover.className='deck';cover.dataset.cover='03';cover.innerHTML="<section class=\"stage\"><div class=\"kicker stage-kicker\">07 / Projects &amp; Experiments <i></i></div><h1>Project <em>Lab.</em></h1><p>Applied data projects, digital tools and ongoing experiments.</p><article class=\"feature\"><div class=\"feature-copy\"><div class=\"cover-top\"><span class=\"cover-icon\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 24 24\"><rect height=\"12\" rx=\"5\" width=\"18\" x=\"3\" y=\"6\"></rect><path d=\"M7 12h4m-2-2v4m6-3h.01m3 2h.01\"></path></svg></span><span class=\"kicker\">Educational technology</span><span class=\"cover-status\"><i></i>Classroom-tested</span></div><h2>U. Live Quiz Arena <em>— Data Science × Play.</em></h2><p>A full-stack assessment platform combining interactive CART quizzes, instructor monitoring and learning analytics.</p><button class=\"primary\" id=\"open\" type=\"button\">View project <span aria-hidden=\"true\">↗</span></button></div><div class=\"cover-screen\"><img alt=\"Original student readiness screen\" src=\"ready.jpg\"/><div class=\"screen-label\"><span>INTERACTIVE ASSESSMENT</span><span class=\"screen-dots\"><i></i><i></i><i></i></span></div></div></article><div class=\"projects\"><article class=\"project project-1\"><div class=\"cover-top\"><span class=\"kicker\">AI AUTOMATION</span><span class=\"cover-status\"><i></i>In Development</span></div><div class=\"project-motif\"><span class=\"cover-icon\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 24 24\"><path d=\"M12 2v20M2 12h20M5 5l14 14M19 5L5 19\"></path><circle cx=\"12\" cy=\"12\" fill=\"currentColor\" r=\"2.6\" stroke=\"none\"></circle></svg></span><div class=\"mini-visual\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 130 50\"><path d=\"M12 25H45L70 11M45 25L70 39M83 11H118M83 39H118\" stroke-opacity=\".45\"></path><rect fill=\"#e4eaff\" height=\"16\" rx=\"4\" width=\"18\" x=\"3\" y=\"17\"></rect><circle cx=\"45\" cy=\"25\" fill=\"#d9e4ff\" r=\"7\"></circle><rect fill=\"#e1eaff\" height=\"14\" rx=\"3\" width=\"15\" x=\"70\" y=\"4\"></rect><rect fill=\"#e0f6ee\" height=\"14\" rx=\"3\" width=\"15\" x=\"70\" y=\"32\"></rect><circle cx=\"118\" cy=\"11\" fill=\"#c5d7ff\" r=\"5\"></circle><circle cx=\"118\" cy=\"39\" fill=\"#b7eadc\" r=\"5\"></circle></svg></div><span class=\"card-index\">01</span></div><h3>Lexia · Personal AI Assistant</h3><p>A WhatsApp-based personal assistant prototype exploring contextual memory, task organization, and automated workflows.</p><div class=\"project-note\">Architecture under development: n8n orchestration, PostgreSQL-backed memory, and WhatsApp integration.</div></article><article class=\"project project-2\"><div class=\"cover-top\"><span class=\"kicker\">DATA DASHBOARD</span><span class=\"cover-status\"><i></i>Concept</span></div><div class=\"project-motif\"><span class=\"cover-icon\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"2\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M7 16v-5m5 5V8m5 8v-7\"></path></svg></span><div class=\"mini-visual\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 130 50\"><path d=\"M5 43H124M7 8V43\" opacity=\".45\"></path><rect fill=\"#c2e5f2\" height=\"18\" rx=\"2\" width=\"12\" x=\"17\" y=\"25\"></rect><rect fill=\"#a4d8eb\" height=\"26\" rx=\"2\" width=\"12\" x=\"35\" y=\"17\"></rect><rect fill=\"#a9e8df\" height=\"21\" rx=\"2\" width=\"12\" x=\"53\" y=\"22\"></rect><rect fill=\"#89d9d8\" height=\"34\" rx=\"2\" width=\"12\" x=\"71\" y=\"9\"></rect><rect fill=\"#a6e2db\" height=\"29\" rx=\"2\" width=\"12\" x=\"89\" y=\"14\"></rect><path d=\"M17 20L41 11 59 16 77 4 95 8 117 3\" stroke-dasharray=\"3 3\"></path></svg></div><span class=\"card-index\">02</span></div><h3>Socioeconomic Data Explorer</h3><p>Exploring how regional indicators could be compared through accessible, interactive visualizations.</p><div class=\"project-note\">Dataset and dashboard design not yet finalized.</div></article><article class=\"project project-3\"><div class=\"cover-top\"><span class=\"kicker\">DATA VISUALIZATION</span><span class=\"cover-status\"><i></i>Learning</span></div><div class=\"project-motif\"><span class=\"cover-icon\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"2\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M11 4v16m0-8h10\"></path></svg></span><div class=\"mini-visual\"><svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" viewbox=\"0 0 130 50\"><rect fill=\"#effdf7\" height=\"40\" rx=\"6\" width=\"120\" x=\"5\" y=\"5\"></rect><path d=\"M49 5v40m0-20h76\" opacity=\".55\"></path><path d=\"M13 35l8-12 9 6 10-15\"></path><path d=\"M58 16h16m-16 4h30\" opacity=\".5\"></path><rect fill=\"#b5e5d6\" height=\"6\" rx=\"1\" width=\"12\" x=\"59\" y=\"32\"></rect><rect fill=\"#9cdccd\" height=\"9\" rx=\"1\" width=\"20\" x=\"77\" y=\"29\"></rect><rect fill=\"#71c9ba\" height=\"11\" rx=\"1\" width=\"13\" x=\"103\" y=\"27\"></rect></svg></div><span class=\"card-index\">03</span></div><h3>Tableau Practice Lab</h3><p>Practicing data preparation, chart design, and dashboard storytelling in Tableau.</p><div class=\"project-note\">Exercises and examples will be shared as they are completed.</div></article></div></section>";
cover.querySelector('.cover-screen img').src=assetBase+'ready.jpg';
cover.querySelectorAll('.project').forEach((card,i)=>{const original=oldCards[i]; for(const [dest,src] of [['.cover-top .kicker','.lab-project-type'],['h3','h3'],['p','p'],['.project-note','.lab-project-note']]){const v=original.querySelector(src);if(v)card.querySelector(dest).textContent=v.textContent;}const status=original.querySelector('.lab-status');if(status){const target=card.querySelector('.cover-status');target.replaceChildren(document.createElement('i'),document.createTextNode(status.textContent));}const link=original.querySelector('a[href]');if(link)card.append(link.cloneNode(true));});
coverRoot.append(coverStyle,cover);
const popupHost=document.createElement('div');popupHost.id='u-arena-popup-host';const popupRoot=popupHost.attachShadow({mode:'open'});
const popupStyle=document.createElement('style');popupStyle.textContent="*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 0 0,#e1edff,transparent 60%),radial-gradient(ellipse at 100% 100%,#dcfff2,transparent 65%),#edf6fa;font:15px/1.65 \"DM Sans\",\"Segoe UI\",Arial,sans-serif;color:#12375c;min-height:100vh;padding:24px;display:grid;place-items:center}button{font:inherit;cursor:pointer}button:focus-visible,summary:focus-visible{outline:3px solid #7c86ff;outline-offset:3px}.deck{width:min(1370px,100%);background:linear-gradient(125deg,#fff,#f4fafd 60%,#effff7);border-radius:25px;overflow:hidden;box-shadow:0 24px 65px #1647691c;position:relative}.stripe{height:4px;background:linear-gradient(90deg,#09295b,#2860a5,#7c86ff,#62c5ff,#63e5fb,#34a7b7,#75ffce,#abff72)}header{display:flex;align-items:center;gap:28px;border-bottom:1px solid #d9eaf3;padding:19px 40px}.brand{font-size:19px;font-weight:800;white-space:nowrap}.brand b{color:#128d9b}.nav{display:flex;gap:20px;flex-wrap:wrap;font-size:11px;color:#68849a}.nav strong{color:#205f9e}.stage{padding:32px 42px 40px;background:radial-gradient(ellipse at 95% 98%,#b5f8de44,transparent 50%)}.kicker{font-size:10px;letter-spacing:.14em;font-weight:800;color:#238995;text-transform:uppercase}h1,h2,h3,p{margin:0}h1{font-size:clamp(32px,4vw,48px);letter-spacing:-.055em;line-height:1.2;margin:8px 0 10px}p{color:#577c93}.feature{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr);gap:24px;align-items:center;margin-top:23px;padding:22px 24px;border:1px solid #cce3ed;border-radius:20px;background:linear-gradient(120deg,#fff,#eaf8ff,#e5fff2);box-shadow:0 12px 28px #214f7810}.feature h2{font-size:clamp(23px,2.5vw,31px);line-height:1.2;letter-spacing:-.045em;margin:8px 0}.feature h2 em{color:#168b91;font-style:normal}.feature p{font-size:14px;margin:9px 0 16px}.feature img{width:100%;max-height:210px;object-fit:contain;background:#0c1526;border-radius:13px;display:block}.primary{border:0;background:linear-gradient(110deg,#155ba0,#278c9a);color:white;border-radius:10px;padding:10px 16px;font-size:13px;font-weight:700}.projects{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:17px}.project{border:1px solid #d3e6ee;border-top:3px solid #7c86ff;border-radius:15px;padding:17px;background:linear-gradient(145deg,#fff,#f0fafc)}.project:nth-child(2){border-top-color:#34a7b7}.project:nth-child(3){border-top-color:#30b892}.project small{font-size:10px;color:#6b8fa5}.project h3{font-size:17px;line-height:1.3;margin:7px 0}.project p{font-size:12px}.footer{padding:13px 42px;border-top:1px solid #dce9f0;display:flex;justify-content:space-between;font-size:11px;color:#60849b}.footer b{color:#17548e}dialog{border:1px solid #c9e2ed;padding:0;width:min(1040px,calc(100vw - 28px));max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);border-radius:22px;background:#f7fcfd;color:#12375c;overflow:hidden;box-shadow:0 25px 100px #0b22394d}dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#203c58aa;backdrop-filter:blur(6px)}.head{display:flex;align-items:center;justify-content:space-between;padding:20px 26px;border-bottom:1px solid #dceaf1;gap:12px;flex:none}.head h2{font-size:22px;line-height:1.3;letter-spacing:-.04em}.head p{font-size:12px}.close{flex:none;width:39px;height:39px;background:white;color:#225c81;border:1px solid #cde1ec;border-radius:12px;font-size:22px}.content{padding:24px 26px;overflow:auto;min-height:0}.main{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:26px;align-items:start}.media{border-radius:14px;overflow:hidden;background:#0b1526;aspect-ratio:16/10;display:grid;place-items:center}.media img,.media video{width:100%;height:100%;max-height:100%;object-fit:contain;display:block}.choices{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.choices button{border:1px solid #d0e4ec;background:white;color:#386b84;border-radius:9px;font-size:11px;padding:8px 10px}.choices button[aria-pressed=true]{background:#e0f7f1;border-color:#8acdc5;color:#18776f;font-weight:700}.caption{font-size:11px;margin-top:9px;color:#68879b}.copy h3{font-size:28px;letter-spacing:-.045em;line-height:1.16;margin:8px 0 12px}.copy p{font-size:14px;line-height:1.7}.copy .role{font-size:12px;margin-top:15px}.proof{display:flex;gap:15px;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid #d9e8ef}.proof b{font-size:28px;color:#188d88;line-height:1}.proof span{font-size:12px;color:#50778b}.stack{border-top:1px solid #dceaf1;margin-top:22px;padding-top:16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}.stack span{font-size:11px;color:#245b7e;background:#e9f5f8;border:1px solid #d3e8ec;border-radius:7px;padding:5px 9px}.stack .kicker{background:none;border:0;padding:0;margin-right:5px}.more{font-size:12px;margin-top:12px;color:#577c93}.more summary{cursor:pointer;color:#24778d;font-weight:700}.more p{margin-top:8px}.note{font-size:11px;margin-top:12px;color:#68879b}@media(max-width:720px){body{padding:10px}header{padding:14px 18px;gap:10px}.nav{display:none}.stage{padding:24px 18px}.feature,.main{grid-template-columns:1fr;gap:16px}.feature{padding:16px}.projects{grid-template-columns:1fr}.footer{padding:12px 18px}.head{padding:15px}.head h2{font-size:19px}.content{padding:15px}.copy h3{font-size:24px}.media{aspect-ratio:16/10}.stack{margin-top:17px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}.deck{max-width:1370px}.brand{text-decoration:none;color:#12375c}.nav a{color:inherit;text-decoration:none}.nav a:hover{text-decoration:underline}.head .project-mark{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(135deg,#d9edff,#d8f9ef);color:#247c9d}.head .headcopy{flex:1;min-width:0}.head h2{overflow-wrap:anywhere}.head .close{align-self:flex-start}.content{flex:1 1 auto;overscroll-behavior:contain}.main{grid-template-columns:minmax(0,1.23fr) minmax(0,1fr);gap:24px}.gallery{min-width:0;padding:13px;border:1px solid #d2e6ef;border-radius:16px;background:linear-gradient(155deg,#fff,#f1fbf9)}.choices{margin:0 0 12px;display:flex;gap:6px;flex-wrap:wrap}.choices button{padding:9px 10px;font-weight:600}.gallery-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:3px 2px 9px}.gallery-top .number{font-size:11px;font-weight:700;color:#60879a;white-space:nowrap}.media{aspect-ratio:16/10;position:relative;background:#0b1526;border:1px solid #d0e4ec}.media.classroom{background:radial-gradient(ellipse at 30% 20%,#e2f1f6,#edf9f2)}.media.classroom img{object-fit:contain}.media.video{aspect-ratio:16/9}.media img,.media video{min-width:0;min-height:0;object-fit:contain}.gallery-nav{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;gap:8px;align-items:center;margin-top:11px}.gallery-nav[hidden]{display:none}.arrow{height:36px;border-radius:10px;border:1px solid #c6e1e9;background:#fff;color:#267b91;font-size:21px;line-height:1}.thumbs{display:flex;justify-content:center;gap:7px;min-width:0}.thumb{background:#e9f5f7;border:2px solid transparent;border-radius:7px;overflow:hidden;width:55px;height:42px;padding:0;min-width:0}.thumb img{display:block;width:100%;height:100%;object-fit:cover}.thumb[aria-pressed=true]{border-color:#249f9e;box-shadow:0 0 0 2px #c5eee5}.autoplay{grid-column:1/-1;justify-self:center;margin-top:2px;padding:6px 12px;border:1px solid #c6e1e9;border-radius:9px;background:#f7fcfd;color:#267b91;font-size:11px;font-weight:700;line-height:1.3}.autoplay:hover{background:#eaf8f6;border-color:#8bcfc7}.caption{min-height:2.9em;margin:11px 2px 0;line-height:1.5}.copy{padding:6px 1px}.copy h3{font-size:clamp(24px,2.3vw,30px);margin:7px 0 13px}.proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:start}.metric{display:flex;flex-direction:column;gap:6px;padding:7px 0}.metric b{font-size:29px}.metric span{font-size:11px;line-height:1.4}.proof-note{font-size:11px!important;margin-top:8px}.stack{margin-top:17px}.more{border-top:1px solid #dceaf1;padding-top:12px}.more dl{display:grid;grid-template-columns:minmax(90px,.35fr) 1fr;gap:6px 14px;margin:10px 0 0}.more dt{font-weight:700;color:#235d7f}.more dd{margin:0}.note{font-size:11px;line-height:1.5}.feature img{max-height:240px}.feature .primary{min-height:42px}.feature .kicker{line-height:1.6}.media video{width:100%;height:100%}.stripe{flex:none}.gallery .choices button:focus-visible,.arrow:focus-visible,.thumb:focus-visible{outline:2px solid #627aff;outline-offset:2px}.gallery-title{display:flex;gap:6px;align-items:center}.media-link{color:#23758c;font-weight:700;font-size:11px;display:inline-block;margin:6px 2px 0}.media-link[hidden]{display:none}.media-link{border:0;background:none;padding:5px 0;text-decoration:underline;cursor:pointer}.main.expanded{grid-template-columns:1fr}.main.expanded .media{aspect-ratio:auto;height:min(65vh,620px)}.main.expanded .copy{display:none}.feature .kicker{color:#227b88}.footer a{color:#17548e;text-decoration:none}.more summary{min-height:30px}.stack span{white-space:normal}@media(max-width:840px){dialog[open]{height:min(840px,calc(100vh - 20px));height:min(840px,calc(100dvh - 20px));width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}.content{flex:1 1 0;min-height:0;overflow-y:auto}.main{grid-template-columns:1fr;gap:16px}.gallery{padding:10px}.copy{padding:4px}.head{padding:15px 16px}.head .project-mark{width:36px;height:36px}.head h2{font-size:19px}.head p{font-size:11px}.choices button{flex:1 1 auto;font-size:10.5px;min-height:38px}.media.classroom{aspect-ratio:4/3}.more dl{grid-template-columns:1fr;gap:3px}.more dd{margin-bottom:7px}.gallery-nav{grid-template-columns:34px minmax(0,1fr) 34px}.thumb{width:46px;height:38px}.proof{gap:5px}.metric b{font-size:25px}.metric span{font-size:10px}.stack{gap:5px}.stack span{font-size:10px}.head .close{width:35px;height:35px}.content{padding:12px}.caption{min-height:0}}@media(max-width:360px){.head .project-mark{display:none}.choices button{padding:8px 5px;font-size:10px}.gallery{padding:8px}.thumbs{gap:4px}.thumb{width:39px;height:33px}.gallery-nav{gap:4px}.stage{padding:20px 14px}.content{padding:10px}.head{padding:12px}.copy h3{font-size:23px}}.media.system > img,.media.classroom > img{animation:arenaGalleryEnter 380ms cubic-bezier(.22,.65,.3,1) both}@keyframes arenaGalleryEnter{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}@media(prefers-reduced-motion:reduce){.media.system > img,.media.classroom > img{animation:none}}:host{font:15px/1.65 'DM Sans','Segoe UI',Arial,sans-serif;color:#12375c}dialog{margin:auto;position:fixed;inset:0;max-width:calc(100vw - 20px);max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}.content{min-width:0;overflow-x:hidden}.headcopy{min-width:0}.head h2,.copy h3{overflow-wrap:anywhere}button{font-family:inherit}@media(max-height:500px){.head{padding:9px 14px}.head p{margin:0}.content{padding:12px}}@media print{:host{display:none!important}}";popupRoot.append(popupStyle);
const tpl=document.createElement('template');tpl.innerHTML="<dialog aria-labelledby=\"title\" id=\"details\"><div class=\"stripe\"></div><div class=\"head\"><div class=\"project-mark\"><svg aria-hidden=\"true\" fill=\"none\" height=\"24\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.6\" viewbox=\"0 0 24 24\" width=\"24\"><rect height=\"12\" rx=\"5\" width=\"18\" x=\"3\" y=\"6\"></rect><path d=\"M7 12h4m-2-2v4m6-3h.01m3 2h.01\"></path></svg></div><div class=\"headcopy\"><div class=\"kicker\">Project Lab / Educational Technology</div><h2 id=\"title\">U. Live Quiz Arena</h2><p>Data Science × Play · November 2026</p></div><button aria-label=\"Close project\" class=\"close\" type=\"button\">×</button></div><div class=\"content\"><div class=\"main\"><div class=\"gallery\"><div aria-label=\"Project documentation\" class=\"choices\" role=\"group\"><button aria-pressed=\"true\" data-tab=\"demo\" type=\"button\">Video Demo</button><button aria-pressed=\"false\" data-tab=\"system\" type=\"button\">System Gallery</button><button aria-pressed=\"false\" data-tab=\"classroom\" type=\"button\">Classroom in Action</button></div><div class=\"gallery-top\"><span class=\"kicker\" id=\"galleryTitle\">Product demonstration</span><span class=\"number\" id=\"number\">01:20</span></div><div class=\"media video\" id=\"media\"></div><div class=\"gallery-nav\" hidden=\"\" id=\"galleryNav\"><button aria-label=\"Previous photo\" class=\"arrow\" id=\"prev\" type=\"button\">‹</button><div aria-label=\"Select photo\" class=\"thumbs\" id=\"thumbs\"></div><button aria-label=\"Next photo\" class=\"arrow\" id=\"next\" type=\"button\">›</button><button aria-pressed=\"true\" class=\"autoplay\" id=\"autoplayToggle\" type=\"button\">Pause slideshow</button></div><p aria-live=\"polite\" class=\"caption\" id=\"caption\">Product walkthrough · 80 seconds · Full HD. From session setup and student access to gameplay, live analytics, final results and classroom implementation.</p><button aria-expanded=\"false\" class=\"media-link\" hidden=\"\" id=\"full\" type=\"button\">Enlarge image ↗</button></div><div class=\"copy\"><div class=\"kicker\">Data Science · Full-Stack Development</div><h3>Interactive Assessment &amp; Learning Analytics Platform</h3><p>A bilingual, browser-based CART assessment platform with individual timers, server-side scoring, near-real-time instructor monitoring and post-assessment feedback.</p><p class=\"role\"><b>My contribution:</b> Project and assessment design, system integration, testing and deployment through AI-assisted development.</p><div aria-label=\"Documented classroom session\" class=\"proof\"><div class=\"metric\"><b>20</b><span>Registered<br/>participants</span></div><div class=\"metric\"><b>10</b><span>Assessment<br/>items</span></div><div class=\"metric\"><b>4</b><span>Perfect<br/>scores</span></div></div><p class=\"proof-note\">Observed in one classroom session; the product demonstration uses a separate test session.</p></div></div><div class=\"stack\"><span class=\"kicker\">Built with</span><span>HTML · CSS · JavaScript</span><span>Node.js</span><span>Netlify Functions</span><span>Supabase Auth</span><span>PostgreSQL · SQL/PLpgSQL</span></div><details class=\"more\"><summary>Technical details</summary><dl><dt>HTML, CSS &amp; JavaScript</dt><dd>Responsive interfaces, timers, bilingual assessment and interactive feedback.</dd><dt>Node.js &amp; Netlify Functions</dt><dd>Serverless API and session management.</dd><dt>Supabase Auth</dt><dd>Role-aware identity and access checks.</dd><dt>PostgreSQL &amp; SQL/PLpgSQL</dt><dd>Relational storage, persistent responses and transactional scoring.</dd><dt>Learning analytics</dt><dd>Polling-based participant monitoring, score distributions and item-level summaries; tied ranks are based on correct answers.</dd><dt>Netlify Hosting &amp; CLI</dt><dd>Web hosting and deployment workflow.</dd><dt>VS Code &amp; PowerShell</dt><dd>Development, integration and deployment tooling.</dd><dt>R, RStudio, Quarto &amp; RPubs</dt><dd>CART instructional materials supporting the practicum.</dd><dt>ChatGPT</dt><dd>AI-assisted coding, debugging and documentation.</dd></dl></details></div></dialog>";popupRoot.append(tpl.content);
let openProject;

(()=>{'use strict';const q=s=>popupRoot.querySelector(s),d=q('#details'),m=q('#media'),cap=q('#caption'),nav=q('#galleryNav'),thumbs=q('#thumbs'),num=q('#number'),full=q('#full'),gt=q('#galleryTitle');
const galleries={system:[[assetBase+'dashboard.webp','Instructor dashboard from the documented classroom session, showing participant status, live leaderboard and score distribution.'],[assetBase+'session-analytics.png','Full session dashboard with item-level analytics and the completed-class podium.'],[assetBase+'final-results.png','Official final-results dialog showing four joint champions with a top score of 10/10.']],classroom:[[assetBase+'classroom-01.webp','The live leaderboard projected at the front of the classroom.'],[assetBase+'classroom-02.webp','Students working through their individual assessment attempts.'],[assetBase+'classroom-03.webp','A closer classroom view of the projected participant leaderboard.'],[assetBase+'classroom-04.webp','A wide view of the Data Science practicum during implementation.']]};let tab='demo',index=0,expanded=false;function setExpanded(value){expanded=value;q('.main').classList.toggle('expanded',value);full.setAttribute('aria-expanded',String(value));full.textContent=value?'Return to project details':'Enlarge image ↗';}
let autoplayTimer=null,autoplayPaused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function stopAutoplay(){if(autoplayTimer!==null){clearInterval(autoplayTimer);autoplayTimer=null}}
function syncAutoplayToggle(){const b=q('#autoplayToggle');if(!b)return;b.textContent=autoplayPaused?'Play slideshow':'Pause slideshow';b.setAttribute('aria-pressed',String(!autoplayPaused));b.setAttribute('aria-label',autoplayPaused?'Play slideshow':'Pause slideshow');cap.setAttribute('aria-live',autoplayPaused?'polite':'off')}
function startAutoplay(){stopAutoplay();if(tab==='demo'||autoplayPaused||!d.open||document.hidden)return;autoplayTimer=setInterval(()=>{if(!d.open||document.hidden)return;index=(index+1)%galleries[tab].length;render()},3500)}
function pause(){m.querySelector('video')?.pause()}
function render(){stopAutoplay();pause();m.replaceChildren();m.className='media '+(tab==='demo'?'video':tab==='classroom'?'classroom':'system');popupRoot.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));nav.hidden=tab==='demo';full.hidden=tab==='demo';thumbs.replaceChildren();if(tab==='demo'){cap.setAttribute('aria-live','polite');const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=assetBase+'video-poster.jpg';v.src=assetBase+'demo.mp4';v.setAttribute('aria-label','U. Live Quiz Arena product demonstration');m.append(v);gt.textContent='Product demonstration';num.textContent='01:20';cap.textContent='Product walkthrough · 80 seconds · Full HD. From session setup and student access to gameplay, live analytics, final results and classroom implementation.';setExpanded(false);return;}const items=galleries[tab];const [src,caption]=items[index];const img=new Image();img.src=src;img.alt=caption;m.append(img);cap.textContent=caption;gt.textContent=tab==='system'?'System documentation':'Classroom in action';num.textContent=String(index+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');items.forEach(([src,caption],i)=>{const b=document.createElement('button');b.type='button';b.className='thumb';b.setAttribute('aria-label','Show image '+(i+1));b.setAttribute('aria-pressed',String(i===index));const t=new Image();t.src=src;t.alt='';b.append(t);b.onclick=()=>{index=i;render();thumbs.children[i]?.focus({preventScroll:true})};thumbs.append(b)});syncAutoplayToggle();startAutoplay()}
function move(step){if(tab==='demo')return;index=(index+step+galleries[tab].length)%galleries[tab].length;render()}
full.onclick=()=>{setExpanded(!expanded);if(expanded){autoplayPaused=true;stopAutoplay();syncAutoplayToggle()}};openProject=()=>{setExpanded(false);autoplayPaused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;tab='demo';index=0;render();d.showModal();d.querySelector('.content').scrollTop=0};q('.close').onclick=()=>d.close();d.addEventListener('close',()=>{pause();stopAutoplay()});q('#prev').onclick=()=>move(-1);q('#next').onclick=()=>move(1);q('#autoplayToggle').onclick=()=>{autoplayPaused=!autoplayPaused;syncAutoplayToggle();if(autoplayPaused)stopAutoplay();else startAutoplay()};document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAutoplay();else startAutoplay()});window.addEventListener('beforeprint',stopAutoplay);window.addEventListener('afterprint',startAutoplay);popupRoot.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{setExpanded(false);tab=b.dataset.tab;index=0;render()});d.addEventListener('keydown',e=>{if(tab!=='demo'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.target.closest('video,summary')){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});let start=null;m.addEventListener('touchstart',e=>{if(tab!=='demo')start=e.changedTouches[0].clientX},{passive:true});m.addEventListener('touchend',e=>{if(start===null)return;const delta=e.changedTouches[0].clientX-start;start=null;if(Math.abs(delta)>45)move(delta<0?1:-1)},{passive:true});d.addEventListener('cancel',()=>{pause();stopAutoplay()});})();
const dialog=popupRoot.querySelector('#details');
// Do not allow the master slide keyboard shortcuts to intercept gallery navigation.
popupHost.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(e.key))e.stopPropagation();});
let returnFocus=null;
function launch(trigger){returnFocus=trigger;const teachDialog=document.getElementById('teachCourseDialog');if(teachDialog?.open)teachDialog.close();openProject();}
dialog.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});
coverRoot.querySelector('#open').addEventListener('click',e=>launch(e.currentTarget));
// Replace only Project Lab's inner cover; preserve master section, nav and pagination.
lab.classList.add('u-arena-integrated');lab.replaceChildren(host);document.body.append(popupHost);
function teachingButton(){const b=document.createElement('button');b.type='button';b.className='teach-pill u-arena-teaching-link';b.textContent='Interactive Learning ↗';b.addEventListener('click',()=>launch(b));return b;}
teachActions.append(teachingButton());
const teachContent=document.getElementById('teachCourseContent');
if(teachContent){const sync=()=>{const title=document.getElementById('teachCourseKicker')?.textContent||'';if(!/DATA SCIENCE/i.test(title)||!teachContent.children.length||teachContent.querySelector('.u-arena-studio-link'))return;const link=document.createElement('div');link.className='u-arena-studio-link';const b=teachingButton();b.textContent='Interactive Learning · Live Quiz Arena ↗';link.append(b);teachContent.prepend(link);};new MutationObserver(sync).observe(teachContent,{childList:true});sync();}
})();
