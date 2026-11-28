(()=>{const onMQ=(q,f)=>q.addEventListener?q.addEventListener('change',f):q.addListener(f);const L={fa:{dir:'rtl',eyebrow:'استودیوی رسانه و خلاقیت',enter:'وارد جهان',become:' شوید.',intro:'با اسکرول از میان آسمان حرکت کنید و داستان نبراس را ببینید.',hint:'برای ورود اسکرول کنید ↓',sections:[['درباره نبراس','مرز میان تصویر و تجربه را جابه‌جا می‌کنیم.','نبراس یک استودیوی چندزبانه برای هویت بصری، محتوای سینمایی و کمپین‌های خلاق است.'],['توانایی‌های ما','از جرقه اول تا تجربه نهایی.','هویت و استراتژی برند|فیلم و محتوای سینمایی|کمپین و تجربه دیجیتال'],['حوزه‌های منتخب','سه مسیر خلاق برای ساختن تجربه‌ای ماندگار.','works'],['فرآیند ما','یک مسیر روشن برای ساخت اثری ماندگار.','کشف و تحلیل|جهت‌گیری خلاق|تولید و اجرا|انتشار و ارزیابی'],['پلتفرم آینده نبراس','یک پروژه، بهترین تیم، یک مسیر شفاف.','پروژه را تحلیل می‌کنیم، متخصص مناسب را انتخاب می‌کنیم و تا تحویل نهایی همراه می‌مانیم.'],['ارتباط با ما','چیزی بسازیم که نتوان از کنارش عبور کرد.','contact']]},ar:{dir:'rtl',eyebrow:'استوديو الإعلام والإبداع',enter:'ادخل عالم',become:'.',intro:'مرّر عبر السماء واكتشف قصة نبراس.',hint:'مرّر للأسفل للدخول ↓',sections:[['عن نبراس','نغيّر الحدود بين الصورة والتجربة.','نبراس استوديو متعدد اللغات للهوية البصرية والمحتوى السينمائي والحملات الإبداعية.'],['قدراتنا','من الشرارة الأولى إلى التجربة النهائية.','هوية العلامة واستراتيجيتها|الأفلام والمحتوى|الحملات الرقمية'],['مجالات مختارة','ثلاثة مسارات إبداعية لصناعة تجربة باقية.','works'],['منهجنا','مسار واضح لصناعة أثر دائم.','الاكتشاف والتحليل|التوجه الإبداعي|الإنتاج|النشر والتقييم'],['منصة نبراس المستقبلية','مشروع واحد، أفضل فريق، مسار واضح.','نحلل المشروع ونختار المتخصص المناسب ونرافقه حتى التسليم.'],['تواصل معنا','لنصنع شيئاً لا يمكن تجاهله.','contact']]},en:{dir:'ltr',eyebrow:'MEDIA & CREATIVE STUDIO',enter:'Enter the world of',become:'.',intro:'Scroll through the sky and discover the Nebras story.',hint:'Scroll to enter ↓',sections:[['About Nebras','We move the boundary between image and experience.','Nebras is a multilingual studio for visual identity, cinematic content and creative campaigns.'],['Capabilities','From the first spark to the final experience.','Brand identity & strategy|Film & cinematic content|Digital campaigns'],['Selected fields','Three creative paths toward a lasting experience.','works'],['Our process','A clear path toward lasting impact.','Discover & define|Creative direction|Production|Release & evaluation'],['The future platform','One project, the best team, one clear path.','We analyze the project, select the right specialists and guide final delivery.'],['Contact us','Let’s build something impossible to ignore.','contact']]}};const fadeInOnLoad=img=>{if(img.complete&&img.naturalWidth)return;img.style.opacity='0';const show=()=>{img.style.transition='opacity .5s ease';requestAnimationFrame(()=>{img.style.opacity=''})};img.addEventListener('load',show,{once:true});img.addEventListener('error',show,{once:true})};document.querySelectorAll('.clouds img,.clouds-front img,.brand img').forEach(fadeInOnLoad);const angles=[42,94,146,198,250,302],stage=document.querySelector('.stage'),root=document.documentElement,rail=document.querySelector('.rail');const heroTilt=document.querySelector('.hero-tilt');const mobile = matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const heroSpin = document.querySelector('#heroSpin');
const dust = document.querySelector('.dust');
const dots = [];
const panels = angles.map((angle, index) => {
  const panel = document.createElement('article');
  panel.className = 'panel';
  panel.id = 'section-' + (index + 1);
  panel.inert = !mobile.matches;
  panel.tabIndex = -1;
  stage.append(panel);

  const button = document.createElement('button');
  button.type = 'button';
  button.style.top = (index * 20) + '%';
  button.setAttribute('aria-controls', panel.id);
  button.addEventListener('click', () => {
    if (mobile.matches) {
      panel.focus({preventScroll: true});
      panel.scrollIntoView({block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth'});
      return;
    }
    const progress = angle * .88 / 316 + .1;
    const height = root.scrollHeight - innerHeight;
    scrollTo({top: progress * height, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  });
  dots.push(button);
  rail.append(button);
  return panel;
});

function createSceneLayers() {
  const layerCount = reducedMotion.matches ? 1 : 11;
  const spacing = 3.4;
  const middle = (layerCount - 1) / 2;
  const logo = document.createDocumentFragment();
  for (let i = 0; i < layerCount; i++) {
    const image = document.createElement('img');
    const edge = Math.min(i, layerCount - 1 - i);
    image.src = 'assets/logo.webp';
    image.alt = '';
    image.decoding = 'async';
    image.style.transform = 'translate(-50%,-50%) translateZ(' + ((middle - i) * spacing) + 'px)';
    image.style.filter = edge === 0
      ? 'brightness(114%) saturate(126%) drop-shadow(0 0 20px #ffe9a8aa)'
      : 'brightness(' + (100 - edge * 13) + '%) saturate(' + (100 - edge * 9) + '%)';
    logo.append(image);
  }
  heroSpin.replaceChildren(logo);

  const particles = document.createDocumentFragment();
  const particleCount = reducedMotion.matches ? 0 : 24;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('i');
    particle.style.cssText = [
      '--x:' + Math.random() * 100 + '%',
      '--y:' + Math.random() * 100 + '%',
      '--s:' + (1 + Math.random() * 2) + 'px',
      '--a:' + (.15 + Math.random() * .4),
      '--t:' + (7 + Math.random() * 10) + 's',
      '--d:' + (-Math.random() * 10) + 's',
    ].join(';');
    particles.append(particle);
  }
  dust.replaceChildren(particles);
}

const sectionIcons=['<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 1 1 3 6.2M4 12v5h5"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15 9l-2 6-6 2 2-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg>'];const THEME_ARIA={fa:'تغییر حالت نمایش',ar:'تبديل الوضع',en:'Toggle theme'};const WORKS={fa:[['کلیپ‌های الهام‌بخش','قرآن و نهج‌البلاغه'],['هویت بصری برند','طراحی و روایت'],['کمپین دیجیتال','شبکه‌های اجتماعی']],ar:[['مقاطع ملهمة','القرآن ونهج البلاغة'],['الهوية البصرية','تصميم وسرد'],['حملات رقمية','منصات التواصل']],en:[['Inspirational clips','Qur’an & Nahj al-Balagha'],['Brand identity','Design & storytelling'],['Digital campaigns','Social platforms']]};const TITLES={fa:'نبراس | استودیوی رسانه و خلاقیت',ar:'نبراس | استوديو الإعلام والإبداع',en:'Nebras | Media & Creative Studio'};const introCopy = document.querySelector('[data-t="intro"]');
const mobileIntro = {
  fa: 'با نبراس، خدمات و مسیر همکاری آشنا شوید.',
  ar: 'تعرّف إلى نبراس وخدماته وطرق التعاون معه.',
  en: 'Explore our studio, services, and ways to work together.',
};
function updateIntro() {
  introCopy.textContent = mobile.matches ? mobileIntro[root.lang] : L[root.lang].intro;
}
function setLang(lang){const d=L[lang];root.lang=lang;root.dir=d.dir;document.title=TITLES[lang];
rail.setAttribute('aria-label', {fa:'پیمایش بخش‌ها',ar:'التنقل بين الأقسام',en:'Section navigation'}[lang]);
document.querySelector('.theme').setAttribute('aria-label',THEME_ARIA[lang]);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=d[e.dataset.t]);updateIntro();dots.forEach((dot,i)=>dot.setAttribute('aria-label',d.sections[i][0]));panels.forEach((p,i)=>{const x=d.sections[i];let body=x[2]==='works'?`<div class="works">${WORKS[lang].map((w,n)=>`<article><small>0${n+1}</small><b>${w[0]}</b><small>${w[1]}</small></article>`).join('')}</div>`:x[2]==='contact'?`<div class="socials">
<a href="https://instagram.com/creative_nebras" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'Instagram':lang==='ar'?'انستغرام':'اینستاگرام'}</b></a>
<a href="https://youtube.com/@Nebras_creative" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="M10.3 9.2v5.6l4.9-2.8z" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'YouTube':lang==='ar'?'يوتيوب':'یوتیوب'}</b></a>
<a href="https://t.me/nebras_creative" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg><b>${lang==='en'?'Telegram':lang==='ar'?'تيليغرام':'تلگرام'}</b></a>
<a href="mailto:creative.nebras@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg><b>${lang==='en'?'Email':lang==='ar'?'البريد':'ایمیل'}</b></a>
</div><a class="cta" href="mailto:creative.nebras@gmail.com">${lang==='en'?'Start a project':lang==='ar'?'ابدأ مشروعاً':'شروع همکاری'}</a>`:x[2].includes('|')?`<ul>${x[2].split('|').map(v=>`<li>${v}</li>`).join('')}</ul>`:`<p>${x[2]}</p>`;p.innerHTML=`<div class="panel-head">${sectionIcons[i]}<small>0${i+1} / NEBRAS</small></div><h2>${x[0]}</h2><p>${x[1]}</p>${body}`});languageButtons.forEach(button => {
  const active = button.dataset.lang === lang;
  button.classList.toggle('on', active);
  button.setAttribute('aria-pressed', String(active));
});
}
const languageButtons = document.querySelectorAll('[data-lang]');
languageButtons.forEach(button => {
  button.addEventListener('click', () => setLang(button.dataset.lang));
});
document.querySelector('.theme').onclick=e=>{const light=root.dataset.theme==='light';root.dataset.theme=light?'dark':'light';e.currentTarget.textContent=light?'☼':'◐'};(()=>{const mq=matchMedia('(prefers-color-scheme: light)');const applySystem=()=>{root.dataset.theme=mq.matches?'light':'dark';document.querySelector('.theme').textContent=mq.matches?'◐':'☼'};applySystem();onMQ(mq,applySystem)})();let target = 0;
let current = 0;
let raf = 0;
let lastFrame = 0;
let logoAngle = 0;
let lastLogoAngle;
let velocity = 0;
let resumeAt = 0;
let drag = null;
let activeDot = -1;
let needsLayout = true;
const visiblePanels = new Set();

function kick() {
  if (!mobile.matches && !raf && !document.hidden) raf = requestAnimationFrame(render);
}

heroTilt.addEventListener('pointerdown', event => {
  if (mobile.matches || reducedMotion.matches || drag || event.button !== 0) return;
  drag = {id: event.pointerId, x: event.clientX, time: performance.now()};
  velocity = 0;
  heroTilt.classList.add('dragging');
  try{heroTilt.setPointerCapture(event.pointerId)}catch(_){}
});
heroTilt.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  const now = performance.now();
  const delta = (event.clientX - drag.x) * .82;
  logoAngle += delta;
  velocity = Math.max(-6, Math.min(6, delta * 16 / Math.max(8, now - drag.time)));
  drag.x = event.clientX;
  drag.time = now;
  kick();
});
function endDrag(event) {
  if (event.pointerId !== drag?.id) return;
  if (event.type !== 'pointerup' || performance.now() - drag.time > 100) velocity = 0;
  drag = null;
  resumeAt = performance.now() + 1100;
  heroTilt.classList.remove('dragging');
  kick();
}
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  heroTilt.addEventListener(type, endDrag);
}

function renderSections() {
  root.style.setProperty('--p', current.toFixed(4));
  const angle = Math.max(0, (current - .1) / .88 * 316);
  const outroStart = .96;
  const outro = Math.max(0, (current - outroStart) / (1 - outroStart));
  const xAmp = Math.min(190, innerWidth * .26);
  root.style.setProperty('--outro', outro.toFixed(3));
  document.body.classList.toggle('outro-end', outro > .97);

  panels.forEach((panel, index) => {
    const offset = angles[index] - angle;
    const distance = Math.abs(offset);
    const show = Math.max(0, 1 - distance / 27) * (1 - outro);
    if (show <= 0) {
      if (visiblePanels.delete(panel)) {
        panel.style.opacity = '0';
        panel.style.pointerEvents = 'none';
        panel.inert = true;
      }
      return;
    }
    visiblePanels.add(panel);
    const focus = Math.min(1, (27 - distance) / 21);
    const interactive = show > .7 && outro < .05;
    panel.inert = !interactive;
    panel.style.pointerEvents = interactive ? 'auto' : 'none';
    panel.style.opacity = show;
    panel.style.setProperty('--reveal', focus.toFixed(3));
    panel.style.filter = mobile.matches || reducedMotion.matches || focus >= .98
      ? 'none' : 'blur(' + ((1 - focus) * 3).toFixed(2) + 'px)';
    const x = reducedMotion.matches ? 0 : offset / 27 * xAmp;
    const y = reducedMotion.matches ? 0 : (1 - focus) * 18;
    const scale = reducedMotion.matches ? 1 : .9 + .1 * focus;
    panel.style.transform = 'translate(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px)) scale(' + scale + ')';
  });

  const nextDot = panels.findIndex(panel => !panel.inert);
  if (nextDot === activeDot) return;
  if (activeDot >= 0) {
    dots[activeDot].classList.remove('on');
    dots[activeDot].removeAttribute('aria-current');
  }
  if (nextDot >= 0) {
    dots[nextDot].classList.add('on');
    dots[nextDot].setAttribute('aria-current', 'location');
  }
  activeDot = nextDot;
}

function render(now) {
  raf = 0;
  if (mobile.matches || document.hidden) return;
  const delta = lastFrame ? Math.min(40, now - lastFrame) : 16;
  lastFrame = now;
  if (needsLayout || current !== target) {
    const remaining = target - current;
    current = reducedMotion.matches || Math.abs(remaining) <= .00015
      ? target : current + remaining * (1 - Math.pow(.94, delta / 16));
    renderSections();
    needsLayout = false;
  }

  const autoRotate = !mobile.matches && !reducedMotion.matches && visiblePanels.size === 0;
  if (!drag && !reducedMotion.matches) {
    logoAngle += velocity * delta / 16;
    const desired = autoRotate && now >= resumeAt ? .18 : 0;
    velocity += (desired - velocity) * (1 - Math.pow(desired ? .965 : .92, delta / 16));
    if (Math.abs(velocity) < .003) velocity = 0;
  }
  if (reducedMotion.matches) {
    velocity = 0;
    logoAngle = 0;
  }
  if (logoAngle !== lastLogoAngle) {
    heroSpin.style.setProperty('--logo-angle', logoAngle.toFixed(2) + 'deg');
    lastLogoAngle = logoAngle;
  }
  if (current !== target || autoRotate || (velocity !== 0 && !drag)) kick();
  else lastFrame = 0;
}

function update() {
  if (mobile.matches) return;
  const height = root.scrollHeight - innerHeight;
  target = height > 0 ? Math.max(0, Math.min(1, scrollY / height)) : 0;
  kick();
}

const cloudLayers = [
  [document.querySelector('.cinematic-clouds'), 3],
  [document.querySelector('.clouds-front'), 2],
];
let desktopFonts;
let desktopReady = false;

function updateScenePreferences() {
  updateIntro();
  if (mobile.matches) {
    removeEventListener('scroll', update);
    if (raf) cancelAnimationFrame(raf);
    raf = lastFrame = velocity = 0;
    drag = null;
    heroTilt.classList.remove('dragging');
    root.style.removeProperty('--p');
    root.style.removeProperty('--outro');
    document.body.classList.remove('outro-end');
    rail.style.removeProperty('opacity');
    stage.insertBefore(rail, panels[0]);
    panels.forEach(panel => {
      panel.removeAttribute('style');
      panel.inert = false;
    });
    dots.forEach(button => {
      button.classList.remove('on');
      button.removeAttribute('aria-current');
    });
    activeDot = -1;
    visiblePanels.clear();
    heroSpin.replaceChildren();
    dust.replaceChildren();
    cloudLayers.forEach(([layer]) => layer.replaceChildren());
    desktopReady = false;
    return;
  }

  addEventListener('scroll', update, {passive: true});
  document.querySelector('.progress').after(rail);
  if (!desktopReady) {
    panels.forEach(panel => { panel.inert = true; });
    cloudLayers.forEach(([layer, count]) => {
      for (let index = 0; index < count; index++) {
        const image = new Image();
        image.alt = '';
        image.decoding = 'async';
        if (!index && layer.classList.contains('cinematic-clouds')) image.fetchPriority = 'high';
        image.src = 'assets/cloud-cinematic-v1.webp';
        fadeInOnLoad(image);
        layer.append(image);
      }
    });
    if (!desktopFonts) {
      desktopFonts = document.createElement('link');
      desktopFonts.rel = 'stylesheet';
      desktopFonts.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@500;600&family=El+Messiri:wght@400;500;600;700&family=Vazirmatn:wght@400;500;600&display=swap';
      document.head.append(desktopFonts);
    }
    desktopReady = true;
  }
  createSceneLayers();
  needsLayout = true;
  update();
  current = target;
}
onMQ(mobile, updateScenePreferences);
onMQ(reducedMotion, updateScenePreferences);
(()=>{const fine=matchMedia('(pointer:fine)');const clouds=document.querySelector('.clouds'),dust=document.querySelector('.dust'),cursorEl=document.querySelector('.cursor-glow');let mx=0,my=0,cx=0,cy=0,praf=0;addEventListener('mousemove',e=>{if(mobile.matches||reducedMotion.matches||!fine.matches)return;mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5);cursorEl.style.left=e.clientX+'px';cursorEl.style.top=e.clientY+'px';cursorEl.classList.add('show');if(!praf)praf=requestAnimationFrame(ptick)});document.documentElement.addEventListener('mouseleave',()=>cursorEl.classList.remove('show'));document.addEventListener('mouseover',e=>{if(e.target.closest('a,button,.rail button,.hero-tilt'))cursorEl.classList.add('big')});document.addEventListener('mouseout',e=>{if(e.target.closest('a,button,.rail button,.hero-tilt'))cursorEl.classList.remove('big')});function ptick(){praf=0;if(mobile.matches||reducedMotion.matches||!fine.matches){clouds.style.transform='';dust.style.transform='';cx=cy=0;return}cx+=(mx-cx)*.06;cy+=(my-cy)*.06;clouds.style.transform=`translate(${(-cx*22).toFixed(1)}px,${(-cy*14).toFixed(1)}px)`;dust.style.transform=`translate(${(-cx*38).toFixed(1)}px,${(-cy*26).toFixed(1)}px)`;if(Math.abs(mx-cx)>.001||Math.abs(my-cy)>.001)praf=requestAnimationFrame(ptick)}})();document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('is-paused', document.hidden);
  if (document.hidden && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  lastFrame = 0;
  if (!document.hidden) update();
});

addEventListener('resize', () => {
  needsLayout = true;
  update();
});
setLang(root.lang);
updateScenePreferences();
})();
