
const menu=document.querySelector<HTMLDetailsElement>('.mobile-menu');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}});
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false;}));
document.querySelectorAll<HTMLDetailsElement>('[data-provider]').forEach(details=>details.addEventListener('toggle',()=>{if(!details.open||details.querySelector('iframe')||location.protocol!=='https:')return;const frame=document.createElement('iframe');frame.src=details.dataset.provider!;frame.title=details.dataset.title||'Growing Kids inquiry form';frame.className='provider-frame inquiry';frame.loading='lazy';details.append(frame);}));
const search=document.querySelector<HTMLInputElement>('#faq-search');if(search){search.closest<HTMLElement>('.filter-control')!.hidden=false;search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase();let count=0;document.querySelectorAll<HTMLDetailsElement>('[data-faq]').forEach(d=>{d.hidden=!d.textContent?.toLocaleLowerCase().includes(q);if(!d.hidden)count++;});document.querySelectorAll<HTMLElement>('.faq-group').forEach(g=>{g.hidden=!g.querySelector('[data-faq]:not([hidden])');});document.querySelector('#faq-status')!.textContent=`${count} answers found`;});}
const filter=document.querySelector<HTMLSelectElement>('#review-center');if(filter)filter.closest<HTMLElement>('.filter-control')!.hidden=false;filter?.addEventListener('change',()=>{let count=0;document.querySelectorAll<HTMLElement>('[data-review-center]').forEach(r=>{r.hidden=!!filter.value&&r.dataset.reviewCenter!==filter.value;if(!r.hidden)count++;});document.querySelector('#review-status')!.textContent=count?`${count} parent comment${count===1?'':'s'}`:`No comments match this selection. Choose another center or explore the family videos below.`;});
document.addEventListener('click',event=>{const a=(event.target as Element).closest<HTMLAnchorElement>('a[href]');if(!a)return;const h=a.getAttribute('href')||'';const name=a.dataset.event|| (h.startsWith('tel:')?'tel_click':h.startsWith('/book-a-tour/')?'cta_tour_click':h.startsWith('/request-information/')?'cta_info_click':h.startsWith('/pre-register/')?'cta_preregister_click':null);if(name){const w=window as typeof window&{dataLayer?:unknown[]};(w.dataLayer??=[]).push({event:name,page:location.pathname,center:a.dataset.center||document.body.dataset.center||null});}});

document.querySelectorAll<HTMLElement>('[data-provider-embed]').forEach(host=>{if(location.protocol!=='https:')return;const frame=document.createElement('iframe');frame.src=host.dataset.providerEmbed!;frame.title=host.dataset.title||'Growing Kids secure form';frame.className=host.dataset.frameClass||'provider-frame';frame.loading='lazy';host.append(frame);});
if(search)document.querySelectorAll<HTMLAnchorElement>('a[href^="#faq-"]').forEach(a=>a.addEventListener('click',()=>{search.value='';search.dispatchEvent(new Event('input'));}));

document.querySelectorAll<HTMLButtonElement>('[data-video]').forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.src=`https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;frame.title=button.getAttribute('aria-label')||'Growing Kids parent video';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.allowFullscreen=true;button.replaceWith(frame);}));

document.querySelectorAll<HTMLAnchorElement>('[data-vimeo]').forEach(link=>link.addEventListener('click',event=>{
 if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const frame=document.createElement('iframe');
 frame.src=`https://player.vimeo.com/video/${link.dataset.vimeo}?autoplay=1&dnt=1&playsinline=1&texttrack=en-x-autogen`;
 frame.title='Growing Kids 30th anniversary video';
 frame.allow='autoplay; fullscreen; picture-in-picture';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.tabIndex=0;
 link.replaceWith(frame);
 frame.focus();
}));
