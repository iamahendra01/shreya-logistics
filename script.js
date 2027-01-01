
const n=document.querySelector('.top'),b=document.getElementById('burger');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
document.querySelectorAll('.zoom').forEach(i=>i.onclick=()=>{const d=document.createElement('div');d.id='box';d.innerHTML=`<img src="${i.src}" alt="">`;d.onclick=()=>d.remove();document.body.append(d)});
const q=document.getElementById('q');
if(q)q.onsubmit=e=>{e.preventDefault();const t=[...new FormData(q)].map(x=>x.join(': ')).join('\n');location.href='https://wa.me/919508862653?text='+encodeURIComponent('Quote request\n'+t)};
const dt=document.querySelector('[type=date]');if(dt)dt.min=new Date().toLocaleDateString('en-CA');
const sl=[...document.querySelectorAll('.sl')],dt2=[...document.querySelectorAll('.dots button')];
if(sl.length){let c=0,t;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=i=>{c=i;sl.forEach((e,n)=>e.classList.toggle('on',n===i));dt2.forEach((e,n)=>e.classList.toggle('on',n===i));document.querySelector('.slider h1').textContent=sl[i].dataset.h;document.querySelector('.slider p').textContent=sl[i].dataset.p;clearTimeout(t);if(!calm)t=setTimeout(()=>go((c+1)%sl.length),5000)};
dt2.forEach((e,n)=>e.onclick=()=>go(n));go(0)}
const r=document.getElementById('r');
if(r)r.onsubmit=e=>{e.preventDefault();const m=[...new FormData(r)].map(x=>x.join(': ')).join(String.fromCharCode(10));location.href='https://wa.me/919508862653?text='+encodeURIComponent('Rate enquiry'+String.fromCharCode(10)+m)};
const items = document.querySelectorAll(
  'section h2, section .lead, section p, article, .tiles > div, .split img, .g4 img, .full, details, form'
);
const watcher = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      watcher.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

items.forEach(el => {
  if (el.closest('article, .tiles > div, form, details') &&
      !el.matches('article, .tiles > div, form, details')) return;
  el.classList.add('sr');
  watcher.observe(el);
});
