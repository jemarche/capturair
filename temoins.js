// CapturAir : Google Analytics ne se charge qu'après un « oui ». Partagé par toutes les pages.
(function(){
  var ID='G-44EB1JEJ2C',CLE='capturair_temoins',choix=null;
  try{choix=localStorage.getItem(CLE);}catch(e){}
  function charger(){
    window['ga-disable-'+ID]=false;
    if(document.getElementById('ga-script'))return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());window.gtag('config',ID);
    var s=document.createElement('script');s.id='ga-script';s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function arreter(){
    window['ga-disable-'+ID]=true;
    var h=location.hostname.replace(/^www\./,'');
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();if(!/^_ga/.test(n))return;
      ['','; domain='+h,'; domain=.'+h].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;});
    });
  }
  function decider(v){
    try{localStorage.setItem(CLE,v);}catch(e){}
    var b=document.getElementById('bandeau-temoins');if(b)b.remove();
    if(v==='oui')charger();else arreter();
  }
  function afficher(){
    if(document.getElementById('bandeau-temoins'))return;
    var b=document.createElement('div');b.id='bandeau-temoins';b.setAttribute('role','region');b.setAttribute('aria-label','Choix des témoins');
    b.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:1000;max-width:500px;margin:0 auto;background:#111827;color:#E8EEF5;border:1px solid rgba(58,171,239,.35);border-radius:12px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,0,0,.4);font:400 12px/1.45 "DM Sans",Arial,sans-serif;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;';
    b.innerHTML='<div style="flex:1 1 270px;">Avec votre accord, Google Analytics mesure les visites à l’aide de témoins (cookies). <a href="confidentialite.html" style="color:#3AABEF;">En savoir plus</a></div>';
    var st='flex:0 0 auto;background:#1A6FA8;color:#fff;border:0;border-radius:7px;padding:8px 14px;font:500 12px "DM Sans",Arial,sans-serif;cursor:pointer;';
    [['Refuser','non'],['Accepter','oui']].forEach(function(x){var a=document.createElement('button');a.type='button';a.textContent=x[0];a.style.cssText=st;a.onclick=function(){decider(x[1]);};b.appendChild(a);});
    document.body.appendChild(b);
  }
  window.gererTemoins=function(e){if(e)e.preventDefault();afficher();};
  function demarrer(){if(choix==='oui')charger();else if(choix!=='non')afficher();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);else demarrer();
})();
