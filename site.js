(function(){
  var root=document.documentElement,b=document.getElementById('theme'),vi=root.lang==='vi';
  var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
  if(saved==='dark')root.setAttribute('data-theme','dark');
  function label(){if(b)b.textContent=root.getAttribute('data-theme')==='dark'?(vi?'Chế độ sáng':'Light mode'):(vi?'Chế độ tối':'Dark mode')}
  if(b){b.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';if(n==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');try{localStorage.setItem('theme',n)}catch(e){}label()});label()}
  // Cookie-free analytics: Cloudflare Web Analytics. Empty token = no tracking and no network requests. Do Not Track is respected.
  var CF='796fca474ff540d9a3492e6be94ea6b8';
  var dnt=(navigator.doNotTrack==='1'||window.doNotTrack==='1');
  if(CF&&!dnt){var g=document.createElement('script');g.defer=true;g.src='https://static.cloudflareinsights.com/beacon.min.js';g.setAttribute('data-cf-beacon',JSON.stringify({token:CF}));document.head.appendChild(g)}
})();
