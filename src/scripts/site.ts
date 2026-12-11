
const menu=document.querySelector<HTMLDetailsElement>('.mobile-menu');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}});
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false;}));
document.querySelectorAll<HTMLDetailsElement>('[data-provider]').forEach(details=>details.addEventListener('toggle',()=>{if(!details.open||details.querySelector('iframe')||location.protocol!=='https:')return;const frame=document.createElement('iframe');frame.src=details.dataset.provider!;frame.title=details.dataset.title||'Growing Kids inquiry form';frame.className='provider-frame inquiry';frame.loading='lazy';details.append(frame);}));
const search=document.querySelector<HTMLInputElement>('#faq-search');if(search){search.closest<HTMLElement>('.filter-control')!.hidden=false;search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase();let count=0;document.querySelectorAll<HTMLDetailsElement>('[data-faq]').forEach(d=>{d.hidden=!d.textContent?.toLocaleLowerCase().includes(q);if(!d.hidden)count++;});document.querySelectorAll<HTMLElement>('.faq-group').forEach(g=>{g.hidden=!g.querySelector('[data-faq]:not([hidden])');});document.querySelector('#faq-status')!.textContent=`${count} answers found`;});}
const filter=document.querySelector<HTMLSelectElement>('#review-center');if(filter)filter.closest<HTMLElement>('.filter-control')!.hidden=false;filter?.addEventListener('change',()=>{let count=0;document.querySelectorAll<HTMLElement>('[data-review-center]').forEach(r=>{r.hidden=!!filter.value&&r.dataset.reviewCenter!==filter.value;if(!r.hidden)count++;});document.querySelector('#review-status')!.textContent=count?`${count} parent comment${count===1?'':'s'}`:`No comments match this selection. Choose another center or explore the family videos below.`;});
document.addEventListener('click',event=>{const a=(event.target as Element).closest<HTMLAnchorElement>('a[href]');if(!a)return;const h=a.getAttribute('href')||'';const name=a.dataset.event|| (h.startsWith('tel:')?'tel_click':h.startsWith('/book-a-tour/')?'cta_tour_click':h.startsWith('/request-information/')?'cta_info_click':h.startsWith('/pre-register/')?'cta_preregister_click':null);if(name){const w=window as typeof window&{dataLayer?:unknown[]};(w.dataLayer??=[]).push({event:name,page:location.pathname,center:a.dataset.center||document.body.dataset.center||null});}});

document.querySelectorAll<HTMLElement>('[data-provider-embed]').forEach(host=>{if(location.protocol!=='https:')return;const frame=document.createElement('iframe');frame.src=host.dataset.providerEmbed!;frame.title=host.dataset.title||'Growing Kids secure form';frame.className=host.dataset.frameClass||'provider-frame';frame.loading='lazy';host.append(frame);});
if(search)document.querySelectorAll<HTMLAnchorElement>('a[href^="#faq-"]').forEach(a=>a.addEventListener('click',()=>{search.value='';search.dispatchEvent(new Event('input'));}));

// Video lightbox: every video opens enlarged over the page and closes back to where the visitor was.
let lightbox: HTMLDialogElement | null = null;
let lightboxOpener: HTMLElement | null = null;
function getLightbox() {
  if (lightbox) return lightbox;
  const dialog = document.createElement('dialog');
  dialog.className = 'video-lightbox';
  dialog.innerHTML = '<div class="lightbox-inner"><div class="lightbox-bar"><p class="lightbox-title"></p><button class="lightbox-close" type="button"><span>Close</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="lightbox-stage"></div></div>';
  dialog.querySelector('.lightbox-close')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    dialog.querySelector('.lightbox-stage')!.replaceChildren();
    lightboxOpener?.focus();
    lightboxOpener = null;
  });
  document.body.append(dialog);
  lightbox = dialog;
  return dialog;
}
function openLightbox(opener: HTMLElement, title: string, media: HTMLElement) {
  const dialog = getLightbox();
  if (typeof dialog.showModal !== 'function') return false;
  lightboxOpener = opener;
  dialog.setAttribute('aria-label', title);
  dialog.querySelector('.lightbox-title')!.textContent = title;
  dialog.querySelector('.lightbox-stage')!.replaceChildren(media);
  dialog.showModal();
  return true;
}
function embedFrame(src: string, title: string) {
  const frame = document.createElement('iframe');
  frame.src = src;
  frame.title = title;
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  return frame;
}

document.querySelectorAll<HTMLButtonElement>('[data-video]').forEach(button => button.addEventListener('click', () => {
  const title = (button.getAttribute('aria-label') || 'Growing Kids parent video').replace(/^Play /, '');
  const frame = embedFrame(`https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`, title);
  if (!openLightbox(button, title, frame)) button.replaceWith(frame);
}));

document.querySelectorAll<HTMLAnchorElement>('[data-vimeo]').forEach(link => link.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const title = 'Growing Kids 30th anniversary video';
  const frame = embedFrame(`https://player.vimeo.com/video/${link.dataset.vimeo}?autoplay=1&dnt=1&playsinline=1&texttrack=en-x-autogen`, title);
  if (openLightbox(link, title, frame)) event.preventDefault();
}));

document.querySelectorAll<HTMLElement>('.shoot-video').forEach(figure => {
  const inline = figure.querySelector('video');
  const source = inline?.querySelector('source')?.src;
  if (!inline || !source || typeof HTMLDialogElement === 'undefined') return;
  const title = inline.getAttribute('aria-label') || 'Growing Kids video';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'shoot-play';
  button.setAttribute('aria-label', `Play video: ${title}`);
  button.innerHTML = '<span class="video-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Play video</span>';
  inline.removeAttribute('controls');
  inline.tabIndex = -1;
  inline.after(button);
  figure.classList.add('is-enhanced');
  button.addEventListener('click', () => {
    const player = document.createElement('video');
    player.src = source;
    player.controls = true;
    player.autoplay = true;
    player.muted = true;
    player.playsInline = true;
    player.setAttribute('aria-label', title);
    openLightbox(button, title, player);
  });
});
