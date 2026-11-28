(()=>{
const root = document.documentElement;
const rail = document.querySelector('.rail');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const story = document.querySelector('.story');
const dots = [];
const panels = Array.from({length:6}, (_,i) => {
  const panel = document.createElement('article');
  panel.className = 'panel';
  panel.id = 'section-' + (i+1);
  panel.tabIndex = -1;
  story.append(panel);
  const link = document.createElement('a');
  link.href = '#' + panel.id;
  rail.append(link);
  dots.push(link);
  return panel;
});
const L={fa:{dir:'rtl',eyebrow:'استودیوی رسانه و خلاقیت',enter:'وارد جهان',become:' شوید.',intro:'با اسکرول از میان آسمان حرکت کنید و داستان نبراس را ببینید.',hint:'برای ورود اسکرول کنید ↓',sections:[['درباره نبراس','مرز میان تصویر و تجربه را جابه‌جا می‌کنیم.','نبراس یک استودیوی چندزبانه برای هویت بصری، محتوای سینمایی و کمپین‌های خلاق است.'],['توانایی‌های ما','از جرقه اول تا تجربه نهایی.','هویت و استراتژی برند|فیلم و محتوای سینمایی|کمپین و تجربه دیجیتال'],['حوزه‌های منتخب','سه مسیر خلاق برای ساختن تجربه‌ای ماندگار.','works'],['فرآیند ما','یک مسیر روشن برای ساخت اثری ماندگار.','کشف و تحلیل|جهت‌گیری خلاق|تولید و اجرا|انتشار و ارزیابی'],['پلتفرم آینده نبراس','یک پروژه، بهترین تیم، یک مسیر شفاف.','پروژه را تحلیل می‌کنیم، متخصص مناسب را انتخاب می‌کنیم و تا تحویل نهایی همراه می‌مانیم.'],['ارتباط با ما','چیزی بسازیم که نتوان از کنارش عبور کرد.','contact']]},ar:{dir:'rtl',eyebrow:'استوديو الإعلام والإبداع',enter:'ادخل عالم',become:'.',intro:'مرّر عبر السماء واكتشف قصة نبراس.',hint:'مرّر للأسفل للدخول ↓',sections:[['عن نبراس','نغيّر الحدود بين الصورة والتجربة.','نبراس استوديو متعدد اللغات للهوية البصرية والمحتوى السينمائي والحملات الإبداعية.'],['قدراتنا','من الشرارة الأولى إلى التجربة النهائية.','هوية العلامة واستراتيجيتها|الأفلام والمحتوى|الحملات الرقمية'],['مجالات مختارة','ثلاثة مسارات إبداعية لصناعة تجربة باقية.','works'],['منهجنا','مسار واضح لصناعة أثر دائم.','الاكتشاف والتحليل|التوجه الإبداعي|الإنتاج|النشر والتقييم'],['منصة نبراس المستقبلية','مشروع واحد، أفضل فريق، مسار واضح.','نحلل المشروع ونختار المتخصص المناسب ونرافقه حتى التسليم.'],['تواصل معنا','لنصنع شيئاً لا يمكن تجاهله.','contact']]},en:{dir:'ltr',eyebrow:'MEDIA & CREATIVE STUDIO',enter:'Enter the world of',become:'.',intro:'Scroll through the sky and discover the Nbras story.',hint:'Scroll to enter ↓',sections:[['About Nbras','We move the boundary between image and experience.','Nbras is a multilingual studio for visual identity, cinematic content and creative campaigns.'],['Capabilities','From the first spark to the final experience.','Brand identity & strategy|Film & cinematic content|Digital campaigns'],['Selected fields','Three creative paths toward a lasting experience.','works'],['Our process','A clear path toward lasting impact.','Discover & define|Creative direction|Production|Release & evaluation'],['The future platform','One project, the best team, one clear path.','We analyze the project, select the right specialists and guide final delivery.'],['Contact us','Let’s build something impossible to ignore.','contact']]}};const sectionIcons=['<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 1 1 3 6.2M4 12v5h5"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15 9l-2 6-6 2 2-6z"/></svg>','<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg>'];const THEME_ARIA={fa:'تغییر حالت نمایش',ar:'تبديل الوضع',en:'Toggle theme'};const WORKS={fa:[['کلیپ‌های الهام‌بخش','قرآن و نهج‌البلاغه'],['هویت بصری برند','طراحی و روایت'],['کمپین دیجیتال','شبکه‌های اجتماعی']],ar:[['مقاطع ملهمة','القرآن ونهج البلاغة'],['الهوية البصرية','تصميم وسرد'],['حملات رقمية','منصات التواصل']],en:[['Inspirational clips','Qur’an & Nahj al-Balagha'],['Brand identity','Design & storytelling'],['Digital campaigns','Social platforms']]};const TITLES={fa:'نبراس | استودیوی رسانه و خلاقیت',ar:'نبراس | استوديو الإعلام والإبداع',en:'Nbras | Media & Creative Studio'};function setLang(lang){const d=L[lang];root.lang=lang;root.dir=d.dir;document.title=TITLES[lang];
rail.setAttribute('aria-label', {fa:'پیمایش بخش‌ها',ar:'التنقل بين الأقسام',en:'Section navigation'}[lang]);
document.querySelector('.theme').setAttribute('aria-label',THEME_ARIA[lang]);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=d[e.dataset.t]);dots.forEach((dot,i)=>dot.setAttribute('aria-label',d.sections[i][0]));panels.forEach((p,i)=>{const x=d.sections[i];let body=x[2]==='works'?`<div class="works">${WORKS[lang].map((w,n)=>`<article><b>${w[0]}</b><small>${w[1]}</small></article>`).join('')}</div>`:x[2]==='contact'?`<div class="socials">
<a href="https://instagram.com/creative_nebras" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'Instagram':lang==='ar'?'انستغرام':'اینستاگرام'}</b></a>
<a href="https://youtube.com/@Nbras_creative" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="M10.3 9.2v5.6l4.9-2.8z" fill="currentColor" stroke="none"/></svg><b>${lang==='en'?'YouTube':lang==='ar'?'يوتيوب':'یوتیوب'}</b></a>
<a href="https://t.me/nebras_creative" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M21 4 3 11.5l6 2.1M21 4 15.4 20l-6.4-6.4M21 4 8.7 13.6"/></svg><b>${lang==='en'?'Telegram':lang==='ar'?'تيليغرام':'تلگرام'}</b></a>
<a href="mailto:creative.nebras@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg><b>${lang==='en'?'Email':lang==='ar'?'البريد':'ایمیل'}</b></a>
</div><a class="cta" href="mailto:creative.nebras@gmail.com">${lang==='en'?'Start a project':lang==='ar'?'ابدأ مشروعاً':'شروع همکاری'}</a>`:x[2].includes('|')?`<ul>${x[2].split('|').map(v=>`<li>${v}</li>`).join('')}</ul>`:`<p>${x[2]}</p>`;p.innerHTML=`<div class="panel-head">${sectionIcons[i]}</div><h2>${x[0]}</h2><p>${x[1]}</p>${body}`});const signature = document.createElement('img');
signature.src = 'assets/studio-signature.webp';
signature.className = 'signature';
signature.alt = 'نبراس';
signature.width = 550;
signature.height = 300;
signature.loading = 'lazy';
panels[0].append(signature);
document.querySelector('.enter').setAttribute('aria-label',d.sections[0][0]);
languageButtons.forEach(button => {
  const active = button.dataset.lang === lang;
  button.classList.toggle('on', active);
  button.setAttribute('aria-pressed', String(active));
});
}
const languageButtons = document.querySelectorAll('[data-lang]');
languageButtons.forEach(button => {
  button.addEventListener('click', () => setLang(button.dataset.lang));
});

const theme = document.querySelector('.theme');
const preference = matchMedia('(prefers-color-scheme: light)');
let manual = false;
function applyTheme(light) {
  root.dataset.theme = light ? 'light' : 'dark';
  theme.textContent = light ? '◐' : '☼';
  theme.setAttribute('aria-pressed', String(light));
}
theme.onclick = () => {manual = true; applyTheme(root.dataset.theme !== 'light')};
preference.addEventListener('change', e => {if(!manual) applyTheme(e.matches)});
applyTheme(preference.matches);
setLang(root.lang);

const observer = new IntersectionObserver(entries => {
  entries.forEach(({target,isIntersecting}) => {
    if (!isIntersecting) return;
    target.classList.add('arrived');
    observer.unobserve(target);
  });
}, {threshold:0});
panels.forEach(panel => observer.observe(panel));
const locations = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    dots.forEach((link,i) => {
      if (panels[i] === entry.target) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
}, {rootMargin:'-30% 0px -30% 0px'});
panels.forEach(panel => locations.observe(panel));

const handle = document.querySelector('.emblem');
let pointer = null;
let offset = 0;
handle.addEventListener('pointerdown', event => {
  if (event.button !== 0 || reduced.matches || pointer) return;
  pointer = {id:event.pointerId, x:event.clientX, initial:offset};
  handle.setPointerCapture(event.pointerId);
});
handle.addEventListener('pointermove', event => {
  if (pointer?.id !== event.pointerId) return;
  offset = pointer.initial + (event.clientX - pointer.x) * .8;
  handle.style.setProperty('--offset',offset+'deg');
});
handle.addEventListener('lostpointercapture', () => {pointer=null});
})();
