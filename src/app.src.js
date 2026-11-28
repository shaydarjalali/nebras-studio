(()=>{const L={fa:{dir:'rtl',eyebrow:'استودیوی رسانه و خلاقیت',enter:'وارد جهان',become:' شوید.',intro:'با اسکرول از میان آسمان حرکت کنید و داستان نبراس را ببینید.',hint:'برای ورود اسکرول کنید ↓',sections:[['درباره نبراس','مرز میان تصویر و تجربه را جابه‌جا می‌کنیم.','نبراس یک استودیوی چندزبانه برای هویت بصری، محتوای سینمایی و کمپین‌های خلاق است.'],['توانایی‌های ما','از جرقه اول تا تجربه نهایی.','هویت و استراتژی برند|فیلم و محتوای سینمایی|کمپین و تجربه دیجیتال'],['حوزه‌های منتخب','سه مسیر خلاق برای ساختن تجربه‌ای ماندگار.','works'],['فرآیند ما','یک مسیر روشن برای ساخت اثری ماندگار.','کشف و تحلیل|جهت‌گیری خلاق|تولید و اجرا|انتشار و ارزیابی'],['پلتفرم آینده نبراس','یک پروژه، بهترین تیم، یک مسیر شفاف.','پروژه را تحلیل می‌کنیم، متخصص مناسب را انتخاب می‌کنیم و تا تحویل نهایی همراه می‌مانیم.'],['ارتباط با ما','چیزی بسازیم که نتوان از کنارش عبور کرد.','contact']]},ar:{dir:'rtl',eyebrow:'استوديو الإعلام والإبداع',enter:'ادخل عالم',become:'.',intro:'مرّر عبر السماء واكتشف قصة نبراس.',hint:'مرّر للأسفل للدخول ↓',sections:[['عن نبراس','نغيّر الحدود بين الصورة والتجربة.','نبراس استوديو متعدد اللغات للهوية البصرية والمحتوى السينمائي والحملات الإبداعية.'],['قدراتنا','من الشرارة الأولى إلى التجربة النهائية.','هوية العلامة واستراتيجيتها|الأفلام والمحتوى|الحملات الرقمية'],['مجالات مختارة','ثلاثة مسارات إبداعية لصناعة تجربة باقية.','works'],['منهجنا','مسار واضح لصناعة أثر دائم.','الاكتشاف والتحليل|التوجه الإبداعي|الإنتاج|النشر والتقييم'],['منصة نبراس المستقبلية','مشروع واحد، أفضل فريق، مسار واضح.','نحلل المشروع ونختار المتخصص المناسب ونرافقه حتى التسليم.'],['تواصل معنا','لنصنع شيئاً لا يمكن تجاهله.','contact']]},en:{dir:'ltr',eyebrow:'MEDIA & CREATIVE STUDIO',enter:'Enter the world of',become:'.',intro:'Scroll through the sky and discover the Nbras story.',hint:'Scroll to enter ↓',sections:[['About Nbras','We move the boundary between image and experience.','Nbras is a multilingual studio for visual identity, cinematic content and creative campaigns.'],['Capabilities','From the first spark to the final experience.','Brand identity & strategy|Film & cinematic content|Digital campaigns'],['Selected fields','Three creative paths toward a lasting experience.','works'],['Our process','A clear path toward lasting impact.','Discover & define|Creative direction|Production|Release & evaluation'],['The future platform','One project, the best team, one clear path.','We analyze the project, select the right specialists and guide final delivery.'],['Contact us','Let’s build something impossible to ignore.','contact']]}};const fadeInOnLoad=img=>{if(img.complete&&img.naturalWidth)return;img.style.opacity='0';const show=()=>{img.style.transition='opacity .5s ease';requestAnimationFrame(()=>{img.style.opacity=''})};img.addEventListener('load',show,{once:true});img.addEventListener('error',show,{once:true})};document.querySelectorAll('.clouds img,.clouds-front img,.brand img').forEach(fadeInOnLoad);const angles=[42,94,146,198,250,302],stage=document.querySelector('.stage'),root=document.documentElement,rail=document.querySelector('.rail');const heroTilt=document.querySelector('.hero-tilt');const mobile = matchMedia('(max-width:760px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const heroSpin = document.querySelector('#heroSpin');
const dust = document.querySelector('.dust');
const dots = [];
const panels = angles.map((angle, index) => {
  const panel = document.createElement('article');
  panel.className = 'panel';
  panel.id = 'section-' + (index + 1);
  panel.inert = true;
  stage.append(panel);

  const button = document.createElement('button');
  button.type = 'button';
  button.style.top = (index * 20) + '%';
  button.setAttribute('aria-controls', panel.id);
  button.addEventListener('click', () => {
    const progress = angle * .88 / 316 + .1;
    const height = root.scrollHeight - innerHeight;
    scrollTo({top: progress * height, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  });
  dots.push(button);
  rail.append(button);
  return panel;
});

function createSceneLayers() {
  const layerCount = reducedMotion.matches ? 1 : mobile.matches ? 2 : 5;
  const spacing = mobile.matches ? 7.5 : 3.4;
  const middle = (layerCount - 1) / 2;
  const logo = document.createDocumentFragment();
  for (let i = 0; i < layerCount; i++) {
    const image = document.createElement('img');
    image.src = mobile.matches ? 'assets/logo-mark-192.webp' : 'assets/logo.webp';
    image.alt = '';
    image.decoding = 'async';
    image.style.transform = 'translate(-50%,-50%) translateZ(' + ((middle - i) * spacing) + 'px)';
    logo.append(image);
  }
  heroSpin.querySelectorAll('img').forEach(image => image.remove());
  heroSpin.prepend(logo);

  const particles = document.createDocumentFragment();
  const particleCount = reducedMotion.matches ? 0 : mobile.matches ? 0 : 6;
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

const sectionIcons=['<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 1 1 3 6.2M4 12v5h5"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15 9l-2 6-6 2 2-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg>'];const THEME_ARIA={fa:'تغییر حالت نمایش',ar:'تبديل الوضع',en:'Toggle theme'};const WORKS={fa:[['کلیپ‌های الهام‌بخش','قرآن و نهج‌البلاغه'],['هویت بصری برند','طراحی و روایت'],['کمپین دیجیتال','شبکه‌های اجتماعی']],ar:[['مقاطع ملهمة','القرآن ونهج البلاغة'],['الهوية البصرية','تصميم وسرد'],['حملات رقمية','منصات التواصل']],en:[['Inspirational clips','Qur’an & Nahj al-Balagha'],['Brand identity','Design & storytelling'],['Digital campaigns','Social platforms']]};function setLang(lang){const d=L[lang];root.lang=lang;root.dir=d.dir;
rail.setAttribute('aria-label', {fa:'پیمایش بخش‌ها',ar:'التنقل بين الأقسام',en:'Section navigation'}[lang]);
document.querySelector('.theme').setAttribute('aria-label',THEME_ARIA[lang]);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=d[e.dataset.t]);dots.forEach((dot,i)=>dot.setAttribute('aria-label',d.sections[i][0]));panels.forEach((p,i)=>{const x=d.sections[i];let body=x[2]==='works'?`<div class="works">${WORKS[lang].map((w,n)=>`<article><small>0${n+1}</small><b>${w[0]}</b><small>${w[1]}</small></article>`).join('')}</div>`:x[2]==='contact'?`<div class="socials">
<a href="https://instagram.com/creative_nebras" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'Instagram':lang==='ar'?'انستغرام':'اینستاگرام'}</b></a>
<a href="https://youtube.com/@Nbras_creative" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="M10.3 9.2v5.6l4.9-2.8z" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'YouTube':lang==='ar'?'يوتيوب':'یوتیوب'}</b></a>
<a href="https://t.me/nebras_creative" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg><b>${lang==='en'?'Telegram':lang==='ar'?'تيليغرام':'تلگرام'}</b></a>
<a href="mailto:creative.nebras@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg><b>${lang==='en'?'Email':lang==='ar'?'البريد':'ایمیل'}</b></a>
</div><a class="cta" href="mailto:creative.nebras@gmail.com">${lang==='en'?'Start a project':lang==='ar'?'ابدأ مشروعاً':'شروع همکاری'}</a>`:x[2].includes('|')?`<ul>${x[2].split('|').map(v=>`<li>${v}</li>`).join('')}</ul>`:`<p>${x[2]}</p>`;p.innerHTML=`<div class="panel-head">${sectionIcons[i]}<small>0${i+1} / NBRAS</small></div><h2>${x[0]}</h2><p>${x[1]}</p>${body}`});languageButtons.forEach(button => {
  const active = button.dataset.lang === lang;
  button.classList.toggle('on', active);
  button.setAttribute('aria-pressed', String(active));
});
}
const languageButtons = document.querySelectorAll('[data-lang]');
languageButtons.forEach(button => {
  button.addEventListener('click', () => setLang(button.dataset.lang));
});
document.querySelector('.theme').onclick=e=>{const light=root.dataset.theme==='light';root.dataset.theme=light?'dark':'light';e.currentTarget.textContent=light?'☼':'◐'};(()=>{const mq=matchMedia('(prefers-color-scheme: light)');const applySystem=()=>{root.dataset.theme=mq.matches?'light':'dark';document.querySelector('.theme').textContent=mq.matches?'◐':'☼'};applySystem();mq.addEventListener('change',applySystem)})();let current = 0;
let raf = 0;
let activeDot = -1;
const visiblePanels = new Set();
let drag = null;
let angleOffset = 0;
heroTilt.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag || reducedMotion.matches) return;
  drag = { id: event.pointerId, x: event.clientX, initial: angleOffset };
  heroTilt.setPointerCapture(event.pointerId);
});
heroTilt.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  angleOffset = drag.initial + (event.clientX - drag.x) * .8;
  if (volume && heroSpin.classList.contains('has-volume')) volume.rotate(angleOffset);
  else heroTilt.style.transform = 'rotateY(' + angleOffset + 'deg)';
});
heroTilt.addEventListener('lostpointercapture', () => { drag = null; });

const intro = document.querySelector('.intro');
const hint = document.querySelector('.hint');
const progress = document.querySelector('.progress');
const farClouds = document.querySelector('.cinematic-clouds');
const nearClouds = document.querySelector('.clouds-front');
const closingMark = document.querySelector('.closing-mark');
const header = document.querySelector('header');
let previousOutro = -1;

function renderSections() {
  progress.style.transform = 'scaleX(' + current + ')';
  if (!reducedMotion.matches) {
    farClouds.style.transform = 'translate3d(0,' + (-current * 14) + 'px,0)';
    nearClouds.style.transform = 'translate3d(0,' + (-current * 58) + 'px,0)';
  } else {
    farClouds.style.transform = nearClouds.style.transform = '';
  }
  const introProgress = Math.min(1, current * 8);
  intro.style.opacity = 1 - introProgress;
  intro.style.transform = 'translateY(' + (-10 * introProgress) + 'px)';
  hint.style.opacity = Math.max(0, 1 - current * 12);
  const angle = Math.max(0, (current - .1) / .88 * 316);
  const outroStart = .96;
  const outro = Math.max(0, (current - outroStart) / (1 - outroStart));
  const xAmp = mobile.matches ? 0 : Math.min(130, innerWidth * .18);
  if (previousOutro !== outro) {
    closingMark.style.opacity = outro;
    header.style.opacity = rail.style.opacity = progress.style.opacity = 1 - outro;
    document.body.classList.toggle('outro-end', outro > .97);
    previousOutro = outro;
  }

  panels.forEach((panel, index) => {
    const offset = angles[index] - angle;
    const distance = Math.abs(offset);
    const show = Math.max(0, 1 - distance / 27) * (1 - outro);
    if (show <= 0) {
      if (visiblePanels.delete(panel)) {
        panel.style.visibility = 'hidden';
        panel.style.opacity = '0';
        panel.style.pointerEvents = 'none';
        panel.inert = true;
      }
      return;
    }
    if (!visiblePanels.has(panel)) {
      visiblePanels.add(panel);
      panel.style.visibility = 'visible';
    }
    const focus = Math.min(1, (27 - distance) / 21);
    const interactive = show > .7 && outro < .05;
    panel.inert = !interactive;
    panel.style.pointerEvents = interactive ? 'auto' : 'none';
    panel.style.opacity = show;
    const x = reducedMotion.matches ? 0 : offset / 27 * xAmp;
    const y = reducedMotion.matches ? 0 : (1 - focus) * 18;
    const scale = reducedMotion.matches ? 1 : .9 + .1 * focus;
    const yaw = reducedMotion.matches ? 0 : (offset / 27) * (mobile.matches ? 7 : 13);
    const depth = reducedMotion.matches ? 0 : -95 * (1 - focus);
    panel.style.transform = 'perspective(880px) translate(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px)) translateZ(' + depth.toFixed(1) + 'px) rotateY(' + yaw.toFixed(1) + 'deg) scale(' + scale + ')';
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

function update() {
  if (raf || document.hidden) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    const range = root.scrollHeight - innerHeight;
    current = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    renderSections();
  });
}
function configure() { createSceneLayers(); update(); }
mobile.addEventListener('change', configure);
reducedMotion.addEventListener('change', configure);
document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('is-paused', document.hidden);
  if (!document.hidden) update();
});
addEventListener('scroll', update, {passive:true});
addEventListener('resize', update);
let volume = null;
setLang(root.lang);
configure();
if (window.mountEmblem) window.mountEmblem(heroSpin).then(result => {volume=result}).catch(() => {});
})();
