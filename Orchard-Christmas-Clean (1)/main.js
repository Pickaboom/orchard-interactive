const cfg = window.ORCHARD_CONFIG || {};
document.querySelectorAll('[data-link]').forEach(a => { if (cfg[a.dataset.link]) a.href = cfg[a.dataset.link]; });
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const sky = document.createElement('div');
sky.className = 'meteors'; sky.setAttribute('aria-hidden','true'); sky.innerHTML = '<i></i><i></i>'; document.body.append(sky);
const viewer = document.querySelector('#viewer');
if(viewer){
 document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const photo = button.querySelector('img'); const full = viewer.querySelector('img');
  full.src = photo.src; full.alt = photo.alt; viewer.querySelector('p').textContent = button.innerText; viewer.showModal();
 }));
 viewer.querySelector('button').addEventListener('click', () => viewer.close());
 viewer.addEventListener('click', e => {if(e.target===viewer && !viewer.getBoundingClientRect().toJSON) return; if(e.target===viewer){const r=viewer.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
}
const december = new Intl.DateTimeFormat('en-AU', {timeZone:'Australia/Brisbane', month:'numeric'}).format(new Date()) === '12';
if (december) {
 document.documentElement.classList.add('christmas');
}
