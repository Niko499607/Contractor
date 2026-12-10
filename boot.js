'use strict';
async function boot(){ try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}  buildShell(); seedPrice(); document.title=t('Foreman'); if(!location.hash||location.hash==='#')location.hash='#/home'; render(); }
(async()=>{
  setLang(lang); applyTheme(); document.title=t('Foreman');
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
  if(await resume()) boot(); else showAuth();
})();
window.addEventListener('error',e=>{try{toast('⚠ '+e.message)}catch(_){}});
