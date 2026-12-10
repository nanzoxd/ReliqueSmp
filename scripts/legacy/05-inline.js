(function(){
  var D=[[20.0,3.0,2.0,54],[19.5,2.93,1.97,52],[19.5,2.87,1.94,51],[19.0,2.8,1.91,49],[19.0,2.74,1.88,47],[18.5,2.67,1.84,46],[18.0,2.61,1.81,44],[18.0,2.54,1.78,42],[17.5,2.48,1.75,41],[17.0,2.41,1.72,39],[17.0,2.34,1.69,37],[16.5,2.28,1.66,36],[16.5,2.21,1.63,34],[16.0,2.15,1.6,32],[15.5,2.08,1.57,31],[15.5,2.02,1.53,29],[15.0,1.95,1.5,28],[14.5,1.89,1.47,26],[14.5,1.82,1.44,24],[14.0,1.76,1.41,23],[14.0,1.69,1.38,21],[13.5,1.62,1.35,19],[13.0,1.56,1.32,18],[13.0,1.49,1.29,16],[12.5,1.43,1.26,14],[12.0,1.36,1.22,13],[12.0,1.3,1.19,11],[11.5,1.23,1.16,9],[11.5,1.17,1.13,8],[11.0,1.1,1.1,6]], rng=document.getElementById('rk-range'), root=document.getElementById('rk-root'), scr=document.getElementById('rk-screen');
  if(!rng||!scr)return;
  var st={a:{hc:'/assets/img/embedded-dd8e46e7.png',hf:'/assets/img/embedded-84722005.png',hh:'/assets/img/embedded-2eeac4ba.png',gui:'/assets/img/embedded-58d9c632.png',hotbar:'/assets/img/embedded-6bac1800.png',xpbg:'/assets/img/embedded-6e4971e5.png',xpfg:'/assets/img/embedded-e5830cdf.png',effbg:'/assets/img/embedded-d60934bc.png',speed:'/assets/img/embedded-94c31cb3.png',ttbg:'/assets/img/embedded-397d117c.png',ttfr:'/assets/img/embedded-6f04a57f.png',mace:'/assets/img/embedded-fa6d8b9b.png',spear:'/assets/img/embedded-3e0ae439.png',egg:'/assets/img/embedded-f98bd985.png',barrier:'/assets/img/embedded-119fede4.png'}};
  st.a.bg='/assets/img/embedded-469ab218.jpg';Object.keys(st.a).forEach(function(k){root.style.setProperty('--a-'+k,'url('+st.a[k]+')')});
  var $=function(i){return document.getElementById(i)};
  var grid=$('rk-grid'),hearts=$('rk-hearts'),i;
  for(i=0;i<54;i++){var b=document.createElement('b');b.innerHTML='<i></i>';grid.appendChild(b)}
  for(i=0;i<20;i++){var h=document.createElement('i');h.style.left='calc(var(--u)*'+(i%10)*8+')';h.style.top='calc(var(--u)*'+((i<10)?10:0)+')';h.hidden=true;hearts.appendChild(h)}
  var jump=$('rk-jump');[1,5,10,15,20,25,30].forEach(function(n){var bt=document.createElement('button');bt.type='button';bt.textContent='#'+n;bt.dataset.n=n;bt.onclick=function(){rng.value=n;upd()};jump.appendChild(bt)});
  function fmtT(s){s=Math.round(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function r2(n){return (Math.round(n*100)/100).toString()}
  function upd(){
    var n=+rng.value,d=D[n-1],hp=d[0],xp=d[1],po=d[2],sl=d[3];
    $('rk-n').textContent='#'+n;
    $('rk-tag').innerHTML='[#'+n+'] <em>Steve</em>';
    rng.setAttribute('aria-valuetext','Rank '+n+': '+r2(hp)+' hearts, '+sl+' extra slots');
    rng.style.setProperty('--p',((n-1)/29*100)+'%');
    Array.prototype.forEach.call(jump.children,function(bt){bt.setAttribute('aria-pressed',+bt.dataset.n===n?'true':'false')});
    $('f-h').textContent=r2(hp);$('f-hs').innerHTML='<b>+'+r2(hp-10)+(hp-10===1?' heart':' hearts')+'</b> over unranked, '+r2(hp*2)+' HP in total';
    $('f-x').textContent=xp.toFixed(2)+'x';$('f-xs').innerHTML='<b>+'+Math.round((xp-1)*100)+'%</b> XP compared with unranked';
    $('f-p').textContent=po.toFixed(2)+'x';$('f-ps').innerHTML='A 3:00 potion lasts <b>'+fmtT(180*po)+'</b>';
    $('f-s').textContent=sl+' / 54';$('f-ss').innerHTML=sl===54?'<b>Every slot</b> is unlocked':'<b>'+(54-sl)+' slots</b> stay locked';
    Array.prototype.forEach.call(grid.children,function(c,k){c.className=k<sl?'':'x'});
    var full=Math.floor(hp),half=hp-full>=.5;
    Array.prototype.forEach.call(hearts.children,function(el,k){
      if(k<full){el.hidden=false;el.className='f'}else if(k===full&&half){el.hidden=false;el.className='h'}else{el.hidden=true}
    });
    $('rk-xpf').style.width=(xp/3*100)+'%';
    $('rk-xpl').textContent='XP x'+xp.toFixed(2);
    $('rk-efft').textContent=fmtT(180*po);
  }
  function fit(){
    var w=scr.clientWidth-24; if(w<=0)return;
    var raw=w/182, u=raw>=2?Math.min(3,Math.floor(raw)):Math.max(1,raw);
    scr.style.setProperty('--u',(Math.floor(u*100)/100)+'px');
  }
  var sb=$('rk-search'),sm=$('rk-sm');
  function find(){
    var v=sb.value.replace(/[^0-9]/g,'');
    if(!v){sm.className='rk-sm';sm.textContent='Type a rank number to jump to it, or use the slider.';return}
    var n=parseInt(v,10);
    if(n<1||n>30){sm.className='rk-sm bad';sm.textContent='Ranks run from 1 to 30.';return}
    sm.className='rk-sm';sm.textContent='Showing rank #'+n+'.';rng.value=n;upd(true);
  }
  sb.addEventListener('input',find);
  sb.addEventListener('keydown',function(e){if(e.key==='Enter')find()});
  $('rk-go').addEventListener('click',find);
  rng.addEventListener('input',function(){sb.value=rng.value;sm.className='rk-sm';sm.textContent='Showing rank #'+rng.value+'.'});
  jump.addEventListener('click',function(){sb.value=rng.value;sm.className='rk-sm';sm.textContent='Showing rank #'+rng.value+'.'});
  rng.addEventListener('input',upd);
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(scr);else addEventListener('resize',fit);
  fit();upd();
})();
