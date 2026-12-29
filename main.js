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

// Keep existing links and bookmarks usable when the site is served over HTTP.
function updateOrchardLinks() {
  if (!/^https?:$/.test(location.protocol)) return;
  const cleanPath = path => path.replace(/\/index\.html$/i, '/')
    .replace(/\/(support|terms|privacy-policy)\.html$/i, '/$1/');
  for (const a of document.querySelectorAll('a[href]')) {
    if (a.origin === location.origin && cleanPath(a.pathname) !== a.pathname) {
      a.pathname = cleanPath(a.pathname);
    }
  }
  if (/\/index\.html$/i.test(location.pathname)) {
    history.replaceState(history.state, '', cleanPath(location.pathname) + location.search + location.hash);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateOrchardLinks, { once: true });
} else {
  updateOrchardLinks();
}
