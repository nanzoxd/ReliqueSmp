(function(){
  // ---------- config ----------
  var CLASSES=['Sword','Axe','Trident','Shield','Bow','Crossbow','Mace','Spear','Armor'];
  // classification by Elo (adjust the thresholds any time)
  var LADDER=[['Rookie',700],['Combat Novice',950],['Combat Cadet',1200],['Combat Specialist',1450],['Combat Ace',1700],['Combat Master',1950],['Combat Grandmaster',1950]];
  var COLORS=['#b9c1c9','#ffb84d','#93dc5c','#4fe0cc','#8fcaf2','#c99cff','#ff5c7a'];
  // ---------- server link: URL of the Relique Online API plugin (see plugin config.yml port) ----------
  var API_URL='/relique'; // same-site path; vercel.json forwards it to the plugin
  var API_KEY='';window.RQ_API_URL=API_URL;window.RQ_API_KEY=API_KEY; // the Server Health page reads these // only if you set api-key in the plugin config
  var SITES=[
    {k:'mc',n:'MCTiers',u:'https://mctiers.com/rankings/overall',modes:['Sword','SMP','Axe','Mace','Pot','UHC','NethOP','Vanilla'],t:['HT','LT']},
    {k:'sub',n:'SubTiers',u:'https://subtiers.net/ranking/overall',optional:true}
  ];
  var TCLS=function(t){return t.charAt(0)==='R'?'rt':t.charAt(0)==='H'?'ht':t.charAt(0)==='M'?'mt':'lt'};

  // ---------- live data from the server plugin ----------
  var P=[];
  function rankIdx(name,elo){for(var i=0;i<LADDER.length;i++)if(LADDER[i][0]===name)return i;var k=0;for(var j=0;j<6;j++)if(elo>=LADDER[j][1])k=j;return k}
  function apiGet(path){
    var o={cache:'no-store',headers:{Accept:'application/json'}};if(API_KEY)o.headers['X-Api-Key']=API_KEY;
    var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},8000);
    if(ctl)o.signal=ctl.signal;
    return fetch(API_URL+path+(path.indexOf('?')<0?'?':'&')+'_='+Date.now(),o).then(function(r){clearTimeout(tm);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()},function(e){clearTimeout(tm);throw e});
  }
  var CACHE_KEY='relique-stats-cache',staleNote='',EVENTS=[],TEAMS={available:false,teams:[]},RANKED={available:false,players:[],ranks:[]};
  var JOINED_PAGE=1,JOINED_PER_PAGE=24;
  function ago(t){var m=Math.max(1,Math.round((Date.now()-t)/60000));if(m<60)return m+' min ago';var h=Math.round(m/60);return h<48?h+' h ago':Math.round(h/24)+' days ago'}
  function buildPlayers(list,on){
    P=(list||[]).map(function(x){
      var elo=Math.round(x.elo);
      return{n:x.name,uuid:x.uuid,elo:elo,k:x.kills||0,d:x.deaths||0,kd:x.kd!=null?x.kd:(x.deaths?x.kills/x.deaths:x.kills),h:(x.playtime_seconds||0)/3600,bm:x.blocks_mined||0,fj:x.first_joined||0,rk:rankIdx(x.rank,elo),on:!!on[x.name.toLowerCase()],tiers:{},f:[],raw:x};
    });
    P.sort(function(a,b){return b.elo-a.elo});
    P.forEach(function(p,i){p.pos=i+1});
    var byName={};P.forEach(function(p){byName[p.n.toLowerCase()]=p});
    (list||[]).forEach(function(x){if(x.skin)SKINS[String(x.name).toLowerCase()]=String(x.skin).replace(/^http:/,'https:')});
    (list||[]).forEach(function(x){
      var me=byName[String(x.name).toLowerCase()];if(!me)return;
      me.f=(x.recent_fights||[]).map(function(f){
        var d=new Date(f.time),o=byName[String(f.opponent).toLowerCase()],c=Math.round(f.elo_change||0);
        function z(n){return('0'+n).slice(-2)}
        return[f.opponent,o?o.elo:null,f.result==='win'?1:0,c?(c>0?'+'+c:String(c)):'',z(d.getDate())+'/'+z(d.getMonth()+1)+'/'+d.getFullYear(),z(d.getHours())+':'+z(d.getMinutes()),o?RN(o):'',f.time];
      });
    });
    document.getElementById('on-ct').textContent=P.filter(function(p){return p.on}).length;
    render();rkSync();if(window.RQ_ppRender)RQ_ppRender();
  }
  function timeAgo(t){var m=Math.round((Date.now()-t)/60000);if(m<1)return'just now';if(m<60)return m+' min ago';var h=Math.round(m/60);return h<48?h+' h ago':Math.round(h/24)+' days ago'}
  function evWho(name,chg,cls){
    var w=el('span','ev-who');w.append(av(name),el('b',null,name));
    if(chg)w.append(el('em',cls,(chg>0?'+':'\u2212')+Math.abs(chg)+' Elo'));
    return w;
  }
  function evRow(e){
    var r=el('div','ev-row '+(e.type==='pvp'?'pvp':'env')),line=el('div','ev-line');
    line.append(evWho(e.victim,e.type==='pvp'?e.victim_elo:0,'loss'));
    if(e.type==='pvp'&&e.killer){
      line.append(el('span','ev-txt','died '+e.cause+' by'),evWho(e.killer,e.killer_elo,'gain'));
    }else line.append(el('span','ev-txt',e.cause||'died'));
    r.append(line,el('span','ev-t',timeAgo(e.time)));
    return r;
  }
  function renderEvents(){
    var q=state.q,list=EVENTS.filter(function(e){return !q||String(e.victim).toLowerCase().indexOf(q)>-1||String(e.killer||'').toLowerCase().indexOf(q)>-1});
    metaEl.textContent=(list.length?'Recent events \u2014 latest '+list.length:'Recent events')+(staleNote?' \u00b7 '+staleNote:'');
    evEl.replaceChildren();
    if(!list.length){evEl.append(el('p','lv-hint',q?'No events for that player.':'No events yet. Kills and deaths will show up here.'));return}
    list.forEach(function(e){evEl.append(evRow(e))});
  }
  // ---------- Teams tab (live data from the Teams plugin, via /api/teams) ----------
  function rankWeight(r){return r==='OWNER'?2:r==='ADMIN'?1:0}
  var CROWN_IMG='/assets/img/embedded-257407ef.png',STAR_IMG='/assets/img/embedded-be358c13.png';
  var TEAM_SORT='online',TEAM_ICON_HEART='/assets/img/embedded-ce2f8cd1.png',TEAM_ICON_MEDAL='/assets/img/embedded-544a0a1d.png';
  function teamScore(t){
    var ks=['score','points','teamScore','team_score','teamPoints','team_points','pts','value','total'];
    for(var i=0;i<ks.length;i++){var v=t[ks[i]];if(v==null||v==='')continue;
      var n=typeof v==='number'?v:parseFloat(String(v).replace(/[^0-9.\-]/g,''));
      if(!isNaN(n))return n}
    return 0}
  function fmtPlay(sec){sec=+sec||0;var d=Math.floor(sec/86400),h=Math.floor(sec%86400/3600),m=Math.floor(sec%3600/60);return d>0?d+'d '+h+'h':h>0?h+'h '+m+'m':m+'m'}
  /* Team Top: everything the Teams plugin measures a team by */
  function teamMeasures(t){
    var w=el('div','tm-measures');
    [['Score',teamScore(t).toLocaleString()],['Kills',(+t.kills||0).toLocaleString()],['Deaths',(+t.deaths||0).toLocaleString()],['K/D',(+t.kd||0).toFixed(2)],['Playtime',fmtPlay(t.playtime_seconds)]].forEach(function(p){
      var c=el('div','tm-m');c.append(el('b','tm-mv',p[1]),el('span','tm-ml',p[0]));w.append(c)});
    return w}
  function teamCard(t,rank){
    var members=(t.members||[]).slice().sort(function(a,b){return (b.online-a.online)||(rankWeight(b.rank)-rankWeight(a.rank))||String(a.name).localeCompare(b.name)});
    var online=members.filter(function(m){return m.online}).length;
    var card=el('div','tm-card');
    var head=el('div','tm-head');
    var left=el('div','tm-title');
    if(rank)left.append(el('span','tm-rank'+(rank<=3?' r'+rank:''),'#'+rank));
    left.append(el('h3','tm-name',t.name));
    if(t.tag)left.append(el('span','tm-tag','['+t.tag+']'));
    var lim=+t.limit||0;
    head.append(left,el('span','tm-ct',lim>0?members.length+'/'+lim:members.length+(members.length===1?' member':' members')));
    card.append(head);
    var stat=el('div','tm-stat');
    var on=el('span','tm-on');on.append(el('i','tm-sd'),document.createTextNode(online+' online'));
    var off=el('span','tm-off');off.append(el('i','tm-sd'),document.createTextNode((members.length-online)+' offline'));
    stat.append(on,off);
    if(!rank)stat.append(el('span','tm-score','Score '+teamScore(t).toLocaleString()));
    card.append(stat);
    if(rank)card.append(teamMeasures(t));
    var mem=el('div','tm-members');
    members.forEach(function(m){
      var chip=el('span','tm-chip'+(m.online?' on':''));
      chip.append(avw({n:m.name,on:m.online},true));
      var nm=el('span','tm-chip-n',m.name);
      if(m.rank==='OWNER'||m.rank==='ADMIN'){var bi=el('img','tm-badge-img');bi.src=m.rank==='OWNER'?CROWN_IMG:STAR_IMG;bi.alt=m.rank==='OWNER'?'Owner':'Admin';bi.title=bi.alt;bi.width=14;bi.height=14;nm.append(bi)}
      chip.append(nm);
      mem.append(chip);
    });
    card.append(mem);
    return card;
  }
  function renderTeams(){
    tmEl.replaceChildren();
    if(!TEAMS.available){
      metaEl.textContent='Teams';
      tmEl.append(el('p','lv-hint','Teams aren\u2019t available right now \u2014 the server needs the Teams plugin installed and enabled.'));
      return;
    }
    var top=TEAM_SORT==='top';
    var src=(TEAMS.teams||[]),ord=new Map();src.forEach(function(t,i){ord.set(t,i)});
    function tpos(t){var v=t.position!=null?t.position:t.top!=null?t.top:t.place;v=+v;return v>0?v:0}
    var teams=src.slice().sort(function(a,b){
      if(top){
        /* Team Top = same order as the Teams plugin /team top: server position if sent, else score, then kills, ties keep server order */
        var pa=tpos(a),pb=tpos(b);if(pa&&pb&&pa!==pb)return pa-pb;
        var d=teamScore(b)-teamScore(a);if(d)return d;var kd=(+b.kills||0)-(+a.kills||0);if(kd)return kd;
        return ord.get(a)-ord.get(b);
      }
      var ao=(a.members||[]).filter(function(m){return m.online}).length,bo=(b.members||[]).filter(function(m){return m.online}).length;
      return bo-ao||(b.members||[]).length-(a.members||[]).length||String(a.name).localeCompare(b.name);
    });
    metaEl.textContent=teams.length+(teams.length===1?' player team':' player teams')+(staleNote?' \u00b7 '+staleNote:'');
    var bar=el('div','tm-sort');
    [['online','Online team',TEAM_ICON_HEART],['top','Team Top',TEAM_ICON_MEDAL]].forEach(function(o){
      var b=el('button','tm-sort-b'+(TEAM_SORT===o[0]?' on':''));b.type='button';
      var ic=el('img','tm-sort-ic');ic.src=o[2];ic.alt='';ic.width=18;ic.height=18;
      b.append(ic,document.createTextNode(o[1]));
      b.addEventListener('click',function(){TEAM_SORT=o[0];renderTeams()});
      bar.append(b);
    });
    tmEl.append(bar);
    if(!teams.length){tmEl.append(el('p','lv-hint','No player teams yet.'));return}
    if(top&&!teams.some(function(t){return teamScore(t)>0}))tmEl.append(el('p','lv-hint','No team scores yet \u2014 teams appear here once they earn score.'));
    var grid=el('div','tm-grid');
    teams.forEach(function(t,i){grid.append(teamCard(t,top?i+1:0))});
    tmEl.append(grid);
  }

  // ---------- Joined tab (small player cards, newest join first, auto-paginated) ----------
  function joinedCard(p){
    var card=el('button','jn-card');card.type='button';
    card.append(av(p.n),el('b','jn-n',p.n));
    var st=el('div','jn-stats');
    st.append(el('span','jn-s',fmt(p.k)+' K'),el('span','jn-s',fmt(p.d)+' D'),el('span','jn-s jn-elo',fmt(p.elo)));
    card.append(st);
['pointerenter','pointerdown','focus'].forEach(function(ev){card.addEventListener(ev,function(){window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n,ev==='pointerenter')})});    card.addEventListener('click',function(){openCard(p,card)});
    return card;
  }
  function renderJoined(){
    var list=P.slice().sort(function(a,b){return (b.fj||0)-(a.fj||0)});
    var total=list.length,pages=Math.max(1,Math.ceil(total/JOINED_PER_PAGE));
    if(JOINED_PAGE>pages)JOINED_PAGE=pages;if(JOINED_PAGE<1)JOINED_PAGE=1;
    metaEl.textContent=total+(total===1?' player has':' players have')+' joined the server'+(pages>1?' \u2014 page '+JOINED_PAGE+' of '+pages:'');
    jnEl.replaceChildren();
    if(!total){jnEl.append(el('p','lv-hint','No players yet.'));return}
    var start=(JOINED_PAGE-1)*JOINED_PER_PAGE;
    var grid=el('div','jn-grid');
    list.slice(start,start+JOINED_PER_PAGE).forEach(function(p){grid.append(joinedCard(p))});
    jnEl.append(grid);
    if(pages>1){
      var pager=el('div','jn-pager');
      var prev=el('button','jn-pg','\u2039 Prev');prev.type='button';prev.disabled=JOINED_PAGE<=1;
      prev.addEventListener('click',function(){JOINED_PAGE--;renderJoined()});
      var next=el('button','jn-pg','Next \u203a');next.type='button';next.disabled=JOINED_PAGE>=pages;
      next.addEventListener('click',function(){JOINED_PAGE++;renderJoined()});
      pager.append(prev,el('span','jn-pg-lbl','Page '+JOINED_PAGE+' of '+pages),next);
      jnEl.append(pager);
    }
  }

  var retryT=null;
  function readCache(){var c=null;try{c=JSON.parse(localStorage.getItem(CACHE_KEY)||'null')}catch(e){}return c}
  function loadLive(){
    if(!API_URL||API_URL.indexOf('YOUR-API-URL')>-1){metaEl.textContent='Leaderboard not connected: set API_URL in the site script.';return}
    var old=readCache();
    Promise.all([
      apiGet('/api/stats?sort=elo'),
      apiGet('/api/online').catch(function(){return{players:[]}}),
      apiGet('/api/events?limit=50').catch(function(){return null}),
      apiGet('/api/teams').catch(function(){return null}),
      apiGet('/api/ranked').catch(function(){return null})
    ]).then(function(res){
      // a server that just restarted can answer with an empty list: treat that as "not ready", not as real data
      if(!res[0]||!res[0].players||!res[0].players.length)throw new Error('stats not ready');
      var on={};(res[1].players||[]).forEach(function(x){on[x.name.toLowerCase()]=1});
      staleNote='';
      if(res[2]&&res[2].events)EVENTS=res[2].events;else if(!EVENTS.length)EVENTS=(old&&old.events)||[];
      if(res[3]&&typeof res[3]==='object')TEAMS=res[3];else if(!TEAMS.available)TEAMS=(old&&old.teams)||TEAMS;
      if(res[4]&&typeof res[4]==='object')RANKED=res[4];else if(!RANKED.available)RANKED=(old&&old.ranked)||RANKED;
      try{localStorage.setItem(CACHE_KEY,JSON.stringify({t:Date.now(),players:res[0].players,events:EVENTS,teams:TEAMS,ranked:RANKED}))}catch(e){}
      buildPlayers(res[0].players,on);
    }).catch(function(){
      // server/plugin is restarting or off: keep what is already on screen, else the last saved stats
      if(P.length){staleNote='server restarting \u2014 showing the last known stats';render();return}
      var c=readCache();
      if(c&&c.players&&c.players.length){staleNote='server offline \u2014 saved stats from '+ago(c.t);EVENTS=c.events||[];TEAMS=c.teams||{available:false,teams:[]};RANKED=c.ranked||RANKED;buildPlayers(c.players,{})}
      else metaEl.textContent='Server is restarting or offline and there are no saved stats yet. This page retries automatically.';
      clearTimeout(retryT);retryT=setTimeout(loadLive,8000); // keep trying until the server is back
    });
  }

  // ---------- helpers ----------
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
  var SKINS=window.RQ_SKINS={}; // lower-case name -> skin texture URL from the server (works for cracked players with SkinsRestorer)
  function skinHead(url,name){
    var c=document.createElement('canvas');c.className='av';c.width=c.height=64;c.setAttribute('role','img');c.setAttribute('aria-label',name);
    var g=c.getContext('2d');g.imageSmoothingEnabled=false;
    var img=new Image();
    img.onload=function(){g.drawImage(img,8,8,8,8,0,0,64,64);g.drawImage(img,40,8,8,8,0,0,64,64)}; // face + hat layer
    img.onerror=function(){var f=new Image();f.onload=function(){g.drawImage(f,0,0,64,64)};f.src='https://mc-heads.net/avatar/'+encodeURIComponent(name)+'/64'};
    img.src=url;
    return c;
  }
  function av(name){
    var sk=SKINS[String(name).toLowerCase()];if(sk)return skinHead(sk,name);
    var i=new Image();i.className='av';i.alt='';i.loading='lazy';i.draggable=false;
    i.src='https://mc-heads.net/avatar/'+encodeURIComponent(name)+'/96';
    i.addEventListener('error',function(){
      var f=el('div','av fb',name.charAt(0).toUpperCase());f.style.background='hsl('+hue(name)+' 45% 38%)';
      if(i.parentNode)i.parentNode.replaceChild(f,i);
    },{once:true});
    return i;
  }
  function avw(p,dot){var w=el('span','avw');w.append(av(p.n));if(dot&&p.on)w.append(el('i','dot'));return w}
  var fmt=function(n){return n.toLocaleString('en-US')};
  var play=function(h){var m=Math.round(h*60);return Math.floor(m/60)+'h '+('0'+m%60).slice(-2)+'m'};
  var RN=function(p){return LADDER[p.rk][0]};

  // ---------- list / podium ----------
  var CATS=[
    {k:'elo',n:'Top Elo',sub:'Elo rating',val:function(p){return fmt(p.elo)},cmp:function(a,b){return b.elo-a.elo}},
    {k:'kills',n:'Top Kills',sub:'Kills',val:function(p){return fmt(p.k)},cmp:function(a,b){return b.k-a.k||b.elo-a.elo}},
    {k:'play',n:'Top Playtime',sub:'Playtime',val:function(p){return play(p.h)},cmp:function(a,b){return b.h-a.h||b.elo-a.elo}},
    {k:'blocks',n:'Top Blocks Mined',sub:'Blocks mined',val:function(p){return fmt(p.bm)},cmp:function(a,b){return b.bm-a.bm||b.elo-a.elo}}
  ];
  var state={tab:'top',q:'',cat:0};
  var catsEl=document.getElementById('lb-cats');
  CATS.forEach(function(c,i){var b=el('button','lb-tab',c.n);b.type='button';b.setAttribute('role','tab');b.addEventListener('click',function(){state.cat=i;render()});catsEl.append(b)});
  var podEl=document.getElementById('lb-podium'),rowsEl=document.getElementById('lb-rows'),emptyEl=document.getElementById('lb-empty'),metaEl=document.getElementById('lb-meta'),headEl=document.querySelector('#lb-table .lb-head');
  var tabTop=document.getElementById('tab-top'),tabOn=document.getElementById('tab-on'),tabEv=document.getElementById('tab-ev'),evEl=document.getElementById('ev'),qEl=document.getElementById('lb-q');
  var tabTeams=document.getElementById('tab-teams'),tmEl=document.getElementById('tm'),tabJoined=document.getElementById('tab-joined'),jnEl=document.getElementById('jn');var tabPulse=document.getElementById('tab-pulse'),lbpEl=document.getElementById('lbp');
  document.getElementById('on-ct').textContent=P.filter(function(p){return p.on}).length;


  var MEDALS={1:'/assets/img/embedded-fca85b32.png',2:'/assets/img/embedded-cf760dae.png',3:'/assets/img/embedded-133fc837.png'};
  window.RK_MEDALS=MEDALS;
  function sitReady(cb,t){t=t||0;if(window.RQ_Sit&&RQ_Sit.skin)return cb(!!RQ_Sit.ok());if(t>150)return cb(false);setTimeout(function(){sitReady(cb,t+1)},100)}
  var SITC=new Map(),SITM=new Map();
  function addShine(c,key){var wr=c.parentNode,mk=SITM.get(key);if(!mk||!wr||!wr.classList||!wr.classList.contains('sitw')||wr.classList.contains('shine'))return;wr.style.setProperty('--blk',mk);wr.style.setProperty('--sd','-'+(Math.random()*3.6).toFixed(2)+'s');wr.classList.add('shine')}
  function sitCanvas(p,block){
    var W=192,H=224,c=document.createElement('canvas');c.className='sit';c.width=W;c.height=H;c.setAttribute('role','img');c.setAttribute('aria-label',p.n);
    var key=p.n.toLowerCase()+'|'+block,hit=SITC.get(key);
    if(hit){c.getContext('2d').drawImage(hit,0,0);c.classList.add('on');return c}
    function fb(){if(c.parentNode){var a=av(p.n);a.classList.add('sit-fb');c.parentNode.replaceChild(a,c)}}
    function start(){sitReady(function(k){if(!k)return fb();RQ_Sit.skin(p.n,function(sk){
      if(!RQ_Sit.render(sk,block,W,H,c))return fb();
      var s=document.createElement('canvas');s.width=W;s.height=H;s.getContext('2d').drawImage(c,0,0);SITC.set(key,s);if(SITC.size>80)SITC.delete(SITC.keys().next().value);c.classList.add('on');if(block==='coal'){try{var mc=RQ_Sit.render(sk,block,W,H,null,'mask');if(mc)SITM.set(key,'url('+mc.toDataURL()+')');addShine(c,key)}catch(e){}}})})}
    if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();start()}},{rootMargin:'250px'});io.observe(c)}else start();
    return c}
  function sitWrap(p){var w=el('span','sitw');var sc=sitCanvas(p,'coal');w.append(sc);if(sc.classList.contains('on'))addShine(sc,p.n.toLowerCase()+'|coal');if(p.on)w.append(el('i','dot'));return w}
  function podRk(n){var r=el('span','rk');var i=el('img','rk-medal');i.src=MEDALS[n]||MEDALS[3];i.alt='';i.setAttribute('aria-hidden','true');r.append(i,document.createTextNode((n===1?'1ST':n===2?'2ND':'3RD')+' PLACE'));return r}
  var hofSig='';
  function countUp(node,txt){
    if(!/^[\d,]+$/.test(txt)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){node.textContent=txt;return}
    var to=parseInt(txt.replace(/,/g,''),10),t0=0,dl=900;node.textContent='0';
    setTimeout(function(){requestAnimationFrame(function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-k,4);node.textContent=fmt(Math.round(to*e));if(k<1)requestAnimationFrame(f)})},dl)}
  function podium(top3){
    var C=CATS[state.cat],sig=C.k+'|'+top3.map(function(p){return p.n+':'+C.val(p)+':'+(p.on?1:0)}).join(',');
    if(sig===hofSig&&podEl.firstChild)return;hofSig=sig;
    podEl.replaceChildren();
    var bg=el('div','hof-bg');bg.append(el('i','hof-floor'));
    for(var i=0;i<9;i++){var sp=el('i','hof-sp');sp.style.left=(34+Math.random()*32)+'%';sp.style.top=(12+Math.random()*50)+'%';sp.style.animationDelay=(1.2+Math.random()*4)+'s';sp.style.animationDuration=(3.5+Math.random()*3)+'s';bg.append(sp)}
    var row=el('div','hof-row');
    [1,0,2].forEach(function(idx){
      var p=top3[idx];if(!p){row.append(el('div'));return}
      var b=el('button','hof-s p'+p.vp);b.type='button';b.setAttribute('aria-label',p.n+', rank '+p.vp+', '+C.sub+' '+C.val(p));
      var m=el('div','hof-m');
      var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.width=360;cv.height=420;
      var fallback=function(){if(cv.parentNode===m)m.replaceChild(av(p.n),cv)};
      sitReady(function(k){if(!k)return fallback();RQ_Sit.skin(p.n,function(sk){if(!RQ_Sit.render(sk,RQ_Sit.blockFor(p.vp),360,420,cv))fallback()})});
      m.append(cv);
      var pl=el('div','hof-pl'),v=el('span','hof-v');
      pl.append(podRk(p.vp),el('b','hof-n',p.n),rkSm(p),el('span','hof-l',C.sub),v);
      countUp(v,C.val(p));
      b.append(m,pl);
      b.addEventListener('click',function(){openCard(p,b)});['pointerenter','pointerdown','focus'].forEach(function(ev){b.addEventListener(ev,function(){window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n,ev==='pointerenter')})});
      row.append(b);
    });
    podEl.append(bg,el('div','hof-title','Hall of Fame \u00b7 '+C.n),row);
  }
  function row(p){
    var r=el('button','lb-row');r.type='button';r.setAttribute('role','row');
    var who=el('span','who'),nm=el('span','nm');nm.append(el('b',null,p.n),rkSm(p));who.append(sitWrap(p),nm);
    r.append(el('span','pos',p.vp),who,el('span','n c-k',fmt(p.k)),el('span','n c-d',fmt(p.d)),el('span','n kd',p.kd.toFixed(2)),el('span','n c-p',play(p.h)),el('span','elo',fmt(p.elo)));
['pointerenter','pointerdown','focus'].forEach(function(ev){r.addEventListener(ev,function(){window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n,ev==='pointerenter')})});    r.addEventListener('click',function(){openCard(p,r)});return r;
  }
  var tableEl=document.getElementById('lb-table'),searchEl=document.querySelector('.lb-search');
  function render(){
    var isTop=state.tab==='top';
    var V=P.slice().sort((isTop?CATS[state.cat]:CATS[0]).cmp);V.forEach(function(p,i){p.vp=i+1});
    var evs=state.tab==='events';
    var teamsTab=state.tab==='teams';
    var joinedTab=state.tab==='joined';
    var pulseTab=state.tab==='pulse';
    closeSug();
    catsEl.hidden=!isTop;Array.prototype.forEach.call(catsEl.children,function(b,i){b.setAttribute('aria-selected',i===state.cat)});
    tabTop.setAttribute('aria-selected',state.tab==='top');tabOn.setAttribute('aria-selected',state.tab==='on');
    tabEv.setAttribute('aria-selected',evs);tabTeams.setAttribute('aria-selected',teamsTab);tabJoined.setAttribute('aria-selected',joinedTab);tabPulse.setAttribute('aria-selected',pulseTab);
    tableEl.hidden=evs||teamsTab||joinedTab||pulseTab;evEl.hidden=!evs;tmEl.hidden=!teamsTab;jnEl.hidden=!joinedTab;lbpEl.hidden=!pulseTab;
    if(pulseTab){podEl.hidden=true;metaEl.textContent='';return}
    if(evs){podEl.hidden=true;renderEvents();return}
    if(teamsTab){podEl.hidden=true;renderTeams();return}
    if(joinedTab){podEl.hidden=true;renderJoined();return}
    var list,pod=false,meta;
    if(isTop){
      pod=P.length>=1;list=V.slice(3,20);meta=P.length?CATS[state.cat].n+' \u2014 top '+Math.min(20,P.length)+' of '+P.length+' players':'Loading server stats\u2026';
    }else{
      list=V.filter(function(p){return p.on});
      meta=list.length+(list.length===1?' player':' players')+' online now';
    }
    metaEl.textContent=meta+(staleNote?' \u00b7 '+staleNote:'');
    podEl.hidden=!pod;if(pod)podium(V.slice(0,3));
    rowsEl.replaceChildren();list.forEach(function(p){rowsEl.append(row(p))});
    var none=!list.length&&!pod;emptyEl.hidden=!none;headEl.hidden=none;tableEl.hidden=!list.length&&pod;
    if(none){
      emptyEl.replaceChildren(document.createTextNode(state.tab==='on'?'Nobody is online right now.':'No players found.'));
    }
  }
  tabEv.addEventListener('click',function(){state.tab='events';state.q=qEl.value.trim().toLowerCase();render()});
  tabTop.addEventListener('click',function(){state.tab='top';state.q=qEl.value.trim().toLowerCase();render()});
  tabOn.addEventListener('click',function(){state.tab='on';state.q=qEl.value.trim().toLowerCase();render()});
  tabTeams.addEventListener('click',function(){state.tab='teams';render()});
  tabJoined.addEventListener('click',function(){state.tab='joined';JOINED_PAGE=1;render()});
  tabPulse.addEventListener('click',function(){state.tab='pulse';render()});
  // ---------- search suggestions (type a few letters, pick a player, their card opens) ----------
  var sugEl=document.getElementById('lb-sug'),sugItems=[],sugIdx=-1;
  function closeSug(){sugEl.hidden=true;sugEl.replaceChildren();sugItems=[];sugIdx=-1;qEl.setAttribute('aria-expanded','false')}
  function hlSug(i){
    if(!sugItems.length)return;
    sugIdx=(i+sugItems.length)%sugItems.length;
    sugItems.forEach(function(it,j){it.b.classList.toggle('on',j===sugIdx);it.b.setAttribute('aria-selected',j===sugIdx)});
    sugItems[sugIdx].b.scrollIntoView({block:'nearest'});
  }
  function addSug(b,fn){b.type='button';b.setAttribute('role','option');b.addEventListener('mousedown',function(e){e.preventDefault()});b.addEventListener('click',fn);sugEl.append(b);sugItems.push({b:b,fn:fn})}
  function showSug(){
    var raw=qEl.value.trim(),q=raw.toLowerCase();
    if(!q){closeSug();return}
    var starts=[],has=[],byElo=function(a,b){return b.elo-a.elo};
    P.forEach(function(p){var n=p.n.toLowerCase(),i=n.indexOf(q);if(i===0)starts.push(p);else if(i>-1)has.push(p)});
    var list=starts.sort(byElo).concat(has.sort(byElo)).slice(0,7);
    sugEl.replaceChildren();sugItems=[];sugIdx=-1;
    list.forEach(function(p){
      var b=el('button','sug-i');
      b.append(avw(p,true),el('span','sug-n',p.n),rkSm(p));
      addSug(b,function(){closeSug();qEl.blur();openCard(p,qEl)});
    });
    if(!list.length){
      sugEl.append(el('div','sug-none','No players found'));
    }
    sugEl.hidden=false;qEl.setAttribute('aria-expanded','true');
  }
  qEl.addEventListener('input',function(){state.q=qEl.value.trim().toLowerCase();showSug()});
  qEl.addEventListener('focus',showSug);
  qEl.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'){if(sugEl.hidden)showSug();else hlSug(sugIdx+1);e.preventDefault()}
    else if(e.key==='ArrowUp'){if(!sugEl.hidden){hlSug(sugIdx<0?-1:sugIdx-1);e.preventDefault()}}
    else if(e.key==='Enter'){if(sugItems.length){e.preventDefault();sugItems[sugIdx<0?0:sugIdx].fn()}}
    else if(e.key==='Escape'){closeSug()}
  });
  document.addEventListener('click',function(e){if(!searchEl.contains(e.target))closeSug()});
  render();
  loadLive();
  setInterval(function(){if(!document.hidden)loadLive()},15000); // live: refresh every 15s while the page is open
  document.addEventListener('visibilitychange',function(){if(!document.hidden)loadLive()});
  window.addEventListener('focus',loadLive);

  // ---------- Ranked SMP: every ranked player (page #ranked) + the extra block on the player card ----------
  var RK={view:'info',f:'all',q:'',list:[]},RK_KEY='relique-rank-track';
  var rkOv=document.getElementById('rk-overview'),rkPl=document.getElementById('rk-players'),
      rkRowsEl=document.getElementById('rk-rows'),rkEmpty=document.getElementById('rk-empty'),rkMeta=document.getElementById('rk-meta'),
      rkTabInfo=document.getElementById('rk-tab-info'),rkTabPl=document.getElementById('rk-tab-players'),rkCt=document.getElementById('rk-ct'),
      rkQ=document.getElementById('rk-q'),rkF={all:document.getElementById('rk-f-all'),on:document.getElementById('rk-f-on'),risk:document.getElementById('rk-f-risk')};
  function rkDur(ms){ms=Math.max(0,ms);var m=Math.floor(ms/60000),h=Math.floor(m/60),d=Math.floor(h/24);if(d>=1)return d+'d '+(h%24)+'h';if(h>=1)return h+'h '+(m%60)+'m';return Math.max(1,m)+'m'}
  function rkInfo(n){var a=RANKED.ranks||[];for(var i=0;i<a.length;i++)if(a[i].rank===n)return a[i];return null}
  // The API only says who holds a rank now. If the plugin sends prev_rank we use it; otherwise the change is
  // tracked from what this browser last saw (kept in localStorage), so up/down shows after the next change.
  function rkTrack(list){
    var s={};try{s=JSON.parse(localStorage.getItem(RK_KEY)||'{}')||{}}catch(e){}
    list.forEach(function(x){
      if(x.prev_rank>0){x.delta=x.prev_rank-x.rank;x.from=x.prev_rank;return}
      var k=String(x.uuid||x.name).toLowerCase(),o=s[k];
      if(!o)o=s[k]={r:x.rank,d:0,f:0,t:0};
      else if(o.r!==x.rank){o.d=o.r-x.rank;o.f=o.r;o.r=x.rank;o.t=Date.now()}
      x.delta=o.d;x.from=o.f;
    });
    try{localStorage.setItem(RK_KEY,JSON.stringify(s))}catch(e){}
  }
  // inactivity state of one holder: text for the table, class for the colour, f = how much of the limit is used
  function rkInact(x){
    var I=RANKED.inactivity||{},after=I.after_ms||RANKED.inactive_after_ms||0,ls=x.last_seen||0;
    if(x.online)return{t:'Online',c:'ok',f:0,after:after};
    if(x.exempt)return{t:'Exempt',c:'ex',f:0,after:after};
    if(!ls)return{t:'Unknown',c:'na',f:0,after:after};
    var off=Date.now()-ls,left=after-off;
    if(after&&left<=0)return{t:'Inactive',c:'bad',f:1,off:off,left:0,after:after};
    return{t:after?rkDur(left)+' left':rkDur(off)+' away',c:after&&left<after*.25?'warn':'ok',f:after?Math.min(1,off/after):0,off:off,left:left,after:after};
  }
  function rkTrend(x){
    var s=el('span','rk-tr');
    if(x.delta>0){s.className+=' up';s.textContent='\u25b2 '+x.delta;s.title='Moved up from #'+x.from}
    else if(x.delta<0){s.className+=' dn';s.textContent='\u25bc '+(-x.delta);s.title='Moved down from #'+x.from}
    else{s.className+=' eq';s.textContent='\u2014';s.title='No rank change seen yet'}
    return s;
  }
  function rkPerkCell(n){
    var r=rkInfo(n),c=el('span','n c-perk');
    if(!r){c.textContent='\u2014';return c}
    c.append(el('span','pk',(+r.hearts)+' \u2665 \u00b7 XP '+(+r.xp).toFixed(2)+'\u00d7'),el('span','pk s',(+r.potion).toFixed(2)+'\u00d7 potion'+(r.slots!=null?' \u00b7 '+r.slots+' slots':'')));
    return c;
  }
  function rkRow(p){
    var x=p.rsmp,r=el('button','lb-row rk-row');r.type='button';r.setAttribute('role','row');
    var who=el('span','who'),nm=el('span','nm'),inc=rkInact(x);
    nm.append(el('b',null,p.n),p.stub?el('small','rkn',x.online?'Online now':'Offline'):rkSm(p),el('small','rk-ms '+inc.c,inc.t));
    who.append(sitWrap(p),nm);
    r.append(el('span','pos',x.rank),who,rkPerkCell(x.rank),el('span','n c-p',p.stub?'N/A':play(p.h)),el('span','rk-in c-in '+inc.c,inc.t),rkTrend(x));
    ['pointerenter','pointerdown','focus'].forEach(function(ev){r.addEventListener(ev,function(){window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n,ev==='pointerenter')})});
    r.addEventListener('click',function(){openCard(p,r)});
    return r;
  }
  function rkRender(){
    if(!rkPl)return;
    var ok=!!(RANKED&&RANKED.available),all=RK.list,on=all.filter(function(p){return p.rsmp.online}).length;
    rkCt.textContent=ok?all.length:0;
    var risk=function(p){var i=rkInact(p.rsmp);return i.c==='warn'||i.c==='bad'};
    var list=all.filter(function(p){
      if(RK.f==='on'&&!p.rsmp.online)return false;
      if(RK.f==='risk'&&!risk(p))return false;
      return !RK.q||p.n.toLowerCase().indexOf(RK.q)>-1||('#'+p.rsmp.rank)===RK.q||String(p.rsmp.rank)===RK.q;
    });
    Object.keys(rkF).forEach(function(k){rkF[k].setAttribute('aria-selected',k===RK.f)});
    var I=RANKED.inactivity||{};
    rkMeta.textContent=(ok?all.length+(all.length===1?' ranked player':' ranked players')+' \u00b7 '+on+' online'+(I.enabled&&I.after_ms?' \u00b7 a rank is lost after '+rkDur(I.after_ms)+' offline':''):'Ranked SMP')+(staleNote?' \u00b7 '+staleNote:'');
    rkRowsEl.replaceChildren();
    var empty=!list.length;
    document.querySelector('#rk-table .lb-head').hidden=empty;
    rkEmpty.hidden=!empty;
    if(empty){
      rkEmpty.textContent=!ok?'Ranked data isn\u2019t available right now. The server needs RankedSMPX running with the ranked option on.':
        !all.length?'No ranked players yet.':RK.f==='on'?'No ranked player is online right now.':RK.f==='risk'?'Nobody is close to losing a rank.':'No ranked players found.';
      return;
    }
    list.forEach(function(p){rkRowsEl.append(rkRow(p))});
  }
  function rkSync(){
    var R=RANKED;
    if(!R||!R.available){RK.list=[];rkRender();return}
    var byU={},byN={};
    P.forEach(function(p){p.rsmp=null;if(p.uuid)byU[String(p.uuid).toLowerCase()]=p;byN[p.n.toLowerCase()]=p});
    var players=(R.players||[]).filter(function(x){return x&&x.rank>0});
    rkTrack(players);
    RK.list=players.sort(function(a,b){return a.rank-b.rank}).map(function(x){
      var p=byU[String(x.uuid).toLowerCase()]||byN[String(x.name).toLowerCase()];
      if(!p)p={n:x.name,uuid:x.uuid,elo:0,k:0,d:0,kd:0,h:0,bm:0,fj:0,rk:0,on:!!x.online,tiers:{},f:[],pos:'\u2013',stub:true};
      p.rsmp=x;return p;
    });
    rkRender();
  }
  function rkView(v){
    RK.view=v;
    if(rkOv)rkOv.hidden=v!=='info';
    if(rkPl)rkPl.hidden=v!=='players';
    if(rkTabInfo)rkTabInfo.setAttribute('aria-selected',v==='info');
    if(rkTabPl)rkTabPl.setAttribute('aria-selected',v==='players');
    if(v==='players')rkRender();
  }
  if(rkPl&&rkTabInfo&&rkTabPl){
    rkTabInfo.addEventListener('click',function(){rkView('info')});
    rkTabPl.addEventListener('click',function(){rkView('players')});
    Object.keys(rkF).forEach(function(k){rkF[k].addEventListener('click',function(){RK.f=k;rkRender()})});
    rkQ.addEventListener('input',function(){RK.q=rkQ.value.trim().toLowerCase().replace(/^#/,'');rkRender()});
  }
  // ---------- vanilla item icons (textures/atlas.png, built from the texture pack) ----------
  var TIERIMG=["/assets/img/embedded-3ccc303a.png", "/assets/img/embedded-fec2c8d0.png", "/assets/img/embedded-aa508df8.png", "/assets/img/embedded-5cc5a10f.png", "/assets/img/embedded-ae461f28.png", "/assets/img/embedded-64a6417c.png", "/assets/img/embedded-889c3e6b.png"],TIERCOL=['#b9c1c9','#ffb84d','#93dc5c','#4fe0cc','#8fcaf2','#c99cff','#ffd23a'];
  function rkSm(p){var q=document.createElement('small');q.className='rkn k'+p.rk;q.append(tIc(p.rk,.7),document.createTextNode(RN(p)));return q}
  var RUNES=['/assets/ranks/rookie.png','/assets/ranks/novice.png','/assets/ranks/cadet.png','/assets/ranks/specialist.png','/assets/ranks/ace.png','/assets/ranks/master.png','/assets/ranks/grandmaster.png'];
  function tIc(i,k){var m=document.createElement('img'),r=RUNES[i];m.className='tic';m.alt='';m.src=r||TIERIMG[i];m.style.width=((r?24:21)*(k||1))+'px';m.style.height=((r?24:25)*(k||1))+'px';return m}
  var AT=null,TIER_ICON=['wooden_sword','stone_sword','iron_sword','diamond_sword','netherite_sword','mace','dragon_head'];
  function mcPaint(s){
    if(!AT||!s.dataset.id)return;
    var pos=AT.icons[s.dataset.id];if(!pos)return;
    var z=+s.dataset.z||32;
    s.style.backgroundImage='url(/assets/textures/atlas.png)';
    s.style.backgroundSize=(AT.cols*z)+'px '+(AT.rows*z)+'px';
    s.style.backgroundPosition='-'+(pos[0]*z)+'px -'+(pos[1]*z)+'px';
    s.classList.add('on');
  }
  function mci(id,z){var s=el('span','mci');z=z||32;s.dataset.id=id;s.dataset.z=z;s.style.width=s.style.height=z+'px';s.setAttribute('aria-hidden','true');mcPaint(s);return s}
  fetch('/assets/textures/index.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(j){AT=j;Array.prototype.forEach.call(document.querySelectorAll('.mci'),mcPaint)}}).catch(function(){});

  // ---------- helpers for the profile views (everything shown comes from the plugin's /api/stats) ----------
  var PF_RED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pfCount(b,to,dec){
    if(PF_RED||!(to>0)||!window.requestAnimationFrame)return;
    var t0=0,d=700;b.textContent=dec?(0).toFixed(dec):'0';
    requestAnimationFrame(function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3),v=to*e;
      b.textContent=dec?v.toFixed(dec):fmt(Math.round(v));if(k<1)requestAnimationFrame(f)})}
  function ppHref(n){return '#player/'+encodeURIComponent(n)}
  function tierInfo(p){ // progress towards the next classification
    var nx=p.rk<5?LADDER[p.rk+1]:null,from=LADDER[p.rk][1];
    var pct=nx?Math.max(0,Math.min(1,(p.elo-from)/(nx[1]-from))):1;
    var text=nx?fmt(Math.max(0,nx[1]-p.elo))+' Elo to '+nx[0]:p.rk===5?'Top 2 players earn Combat Grandmaster':'Highest classification reached';
    return{nx:nx,pct:pct,text:text};
  }
  function formDots(f,n){
    var d=el('div','pf-dots');(f||[]).slice(0,n).forEach(function(x){var i=el('i',x[2]?'w':'l');i.title=(x[2]?'Win':'Loss')+' vs '+x[0];d.append(i)});return d}

  // ---------- quick card (opens from the leaderboard; "View full stats" goes to the player's own page) ----------
  var M=document.getElementById('pf-modal'),last=null;
  function pfCard(p){
    var col=COLORS[p.rk],ti=tierInfo(p);
    var tr=document.getElementById('pf-tier');tr.replaceChildren();tr.style.setProperty('--c',col);
    var bd=el('span','pf-tb');bd.append(tIc(p.rk,.8),document.createTextNode(RN(p)));
    var top=el('div','pf-trow');top.append(bd,el('span','pf-tn',ti.nx?'Next \u00b7 '+ti.nx[0]:p.rk===5?'Next \u00b7 Combat Grandmaster':'Top tier'));
    var bar=el('div','pf-tbar'),fill=el('i');bar.append(fill);
    var cap=el('div','pf-tcap');cap.append(el('span',null,ti.text),el('b',null,fmt(p.elo)+(ti.nx?' / '+fmt(ti.nx[1]):'')));
    tr.append(top,bar,cap);
    if(PF_RED)fill.style.width=Math.round(ti.pct*100)+'%';else{fill.style.width='0';requestAnimationFrame(function(){requestAnimationFrame(function(){fill.style.width=Math.round(ti.pct*100)+'%'})})}
    var es=document.getElementById('pf-ess');es.replaceChildren();
    function tile(label,val,icon){var c=el('div','pfc');c.append(el('span','pfl',label),mci(icon,24),el('b',null,val));return c}
    es.append(tile('Playtime',play(p.h),'clock'),tile('Blocks mined',fmt(p.bm),'diamond_pickaxe'));
    var rec=(p.f||[]).slice(0,5),w=rec.filter(function(f){return f[2]}).length;
    var fm=el('div','pfc pfc-form');fm.append(el('span','pfl','Recent form'),el('b',null,rec.length?w+'W \u00b7 '+(rec.length-w)+'L':'No fights'));
    if(rec.length)fm.append(formDots(rec,5));es.append(fm);
    document.getElementById('pf-full').href=ppHref(p.n);
  }
  function openCard(p,from){
    last=from;window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n);
    document.getElementById('pf-av').replaceChildren(av(p.n));
    var tag=document.getElementById('pf-tag');tag.className='pf-tag k'+p.rk;tag.textContent='';tag.append(tIc(p.rk,.7),document.createTextNode(' '+RN(p)));
    document.getElementById('pf-name').textContent=p.n;
    var seen=document.getElementById('pf-seen');seen.replaceChildren();
    seen.append(el('i',p.on?'on':''),document.createTextNode(p.on?'Online now':'Offline'),el('span',null,'\u00b7 #'+p.pos+' on the leaderboard'));
    var st=document.getElementById('pf-stats');st.replaceChildren();
    [['Elo',p.elo,'gold',0],['K/D',p.kd,'',2],['Kills',p.k,'',0],['Deaths',p.d,'',0]].forEach(function(x){
      var c=el('div','pf-st '+x[2]),b=el('b',null,x[3]?(+x[1]).toFixed(x[3]):fmt(x[1]));pfCount(b,+x[1],x[3]);c.append(b,el('span',null,x[0]));st.append(c);
    });
    pfCard(p);
    M.hidden=false;document.body.style.overflow='hidden';
    document.getElementById('pf-full').focus({preventScroll:true});M.querySelector('.pf-card').scrollTop=0;
  }
  function closeCard(){M.hidden=true;document.body.style.overflow='';if(last&&last.offsetParent)last.focus()}
  document.getElementById('pf-x').addEventListener('click',closeCard);
  document.getElementById('pf-full').addEventListener('click',function(){document.body.style.overflow='';M.hidden=true});
  M.addEventListener('click',function(e){if(e.target===M)closeCard()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!M.hidden)closeCard()});
  window.addEventListener('hashchange',function(){if(!M.hidden){M.hidden=true;document.body.style.overflow=''}});

  // ---------- full player page: #player/<name> ----------
  var PP_SIG='',PP_TITLE=document.title;
  function ppName(){var h=location.hash;if(h.indexOf('#player/')!==0)return null;var n=h.slice(8);try{n=decodeURIComponent(n)}catch(e){}return n}
  function findP(n){n=String(n).toLowerCase();for(var i=0;i<P.length;i++)if(P[i].n.toLowerCase()===n)return P[i];return null}
  function dateLong(t){return t?new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'\u2014'}
  function rankOf(p,key){var n=1;P.forEach(function(x){if(x!==p&&x[key]>p[key])n++});return n}
  function ppStat(icon,label,val,sub){
    var c=el('div','pp-stat');c.append(mci(icon,32));
    var t=el('div','pp-stat-t');t.append(el('span','pp-stat-l',label),el('b',null,val));if(sub)t.append(el('small',null,sub));
    c.append(t);return c}
  function ppLadder(p){
    var ti=tierInfo(p),box=el('section','pp-sec glass pp-in');
    var h=el('div','pp-sec-h');h.append(el('h2',null,'Classification'),el('span','pp-muted',RN(p)));box.append(h);
    var pos=Math.min(LADDER.length-1,p.rk+(ti.nx?ti.pct:0));
    var lad=el('ol','pp-lad');lad.style.setProperty('--c',TIERCOL[p.rk]);
    LADDER.forEach(function(l,i){
      var li=el('li',i===p.rk?'now':i<p.rk?'done':'');li.style.setProperty('--c',TIERCOL[i]);
      var ib=el('span','ib');ib.append(tIc(i,2));
      li.append(ib,el('i','d'),el('span','nm',l[0].replace('Combat ','')));lad.append(li);
    });
    box.append(lad);
    var cap=el('div','pp-cap');cap.append(el('span',null,ti.text),el('b',null,fmt(p.elo)+(ti.nx?' / '+fmt(ti.nx[1]):'')+' Elo'));
    box.append(cap);
    requestAnimationFrame(function(){requestAnimationFrame(function(){lad.style.setProperty('--f',(pos/(LADDER.length-1)).toFixed(4))})});
    return box}
  function ppFights(p){
    var F=(p.f||[]).slice(0,20),box=el('section','pp-sec glass pp-in');
    var wins=F.filter(function(f){return f[2]}).length,losses=F.length-wins,net=0;
    F.forEach(function(f){net+=parseInt(f[3],10)||0});
    var h=el('div','pp-sec-h');h.append(el('h2',null,'Recent fights'),el('span','pp-muted',F.length?'Latest '+F.length+(F.length===1?' fight':' fights'):''));box.append(h);
    if(!F.length){
      var em=el('div','pp-empty');em.append(mci('iron_sword',48),el('b',null,'No PvP fights yet'),el('span',null,'Fights show up here after this player kills or dies to another player.'));
      box.append(em);return box}
    var sum=el('div','pp-sum');
    [['Wins',wins,'w'],['Losses',losses,'l'],['Win rate',Math.round(wins/F.length*100)+'%',''],['Net Elo',(net>0?'+':net<0?'\u2212':'')+Math.abs(net),net>0?'w':net<0?'l':'']].forEach(function(x){
      var c=el('div','pp-sum-c '+x[2]);c.append(el('b',null,x[1]),el('span',null,x[0]));sum.append(c)});
    box.append(sum);
    // Elo change per fight, oldest -> newest
    var max=1;F.forEach(function(f){max=Math.max(max,Math.abs(parseInt(f[3],10)||0))});
    var chart=el('div','pp-chart');chart.setAttribute('role','img');chart.setAttribute('aria-label','Elo change in each of the last '+F.length+' fights');
    F.slice().reverse().forEach(function(f){
      var v=parseInt(f[3],10)||0,col=el('div','pp-col'),t=el('div','pp-h t'),bt=el('div','pp-h b'),b=el('i',v>=0?'up':'dn');
      b.style.height=Math.max(8,Math.round(Math.abs(v)/max*100))+'%';(v>=0?t:bt).append(b);
      col.title=(f[2]?'Win':'Loss')+' vs '+f[0]+(f[3]?' ('+f[3]+' Elo)':'');col.append(t,bt);chart.append(col)});
    box.append(chart);
    var list=el('div','pp-fl');
    F.forEach(function(f,i){
      var o=findP(f[0]),r=el(o?'a':'div','pp-ft '+(f[2]?'win':'loss'));r.style.setProperty('--i',i);
      if(o)r.href=ppHref(o.n);
      var who=el('div','pp-ft-who'),t=el('div');
      t.append(el('b',null,f[0]),el('small',null,o?RN(o)+' \u00b7 '+fmt(o.elo)+' Elo':'Elo unknown'));
      who.append(av(f[0]),t);
      var res=el('div','pp-ft-res');res.append(el('em',null,f[2]?'WIN':'LOSS'));
      if(f[3])res.append(el('span',null,f[3].replace('-','\u2212')+' Elo'));
      var when=el('div','pp-ft-t',f[7]?timeAgo(f[7]):f[4]);when.title=f[4]+' '+f[5];
      r.append(who,res,when);list.append(r)});
    box.append(list);
    return box}
  function ppRender(){
    var n=ppName(),root=document.getElementById('pp-root');if(!root)return;
    if(n==null){PP_SIG='';document.title=PP_TITLE;return}
    var p=findP(n),sig=n.toLowerCase()+'|'+(p?[p.elo,p.k,p.d,p.bm,Math.floor(p.h*60),p.on?1:0,p.rk,(p.f||[]).length,(p.f&&p.f[0]&&p.f[0][7])||0,P.length].join(','):P.length?'none':'load');
    if(sig===PP_SIG)return;PP_SIG=sig;
    var page=el('div','pp');
    var back=el('a','pp-back');back.href='#leaderboard';back.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';back.append(el('span',null,'Activity'));
    page.append(back);
    if(!p){
      var box=el('div','pp-sec glass pp-empty pp-state');
      if(!P.length){box.append(mci('clock',48),el('b',null,'Loading player stats\u2026'),el('span',null,'Fetching the latest data from the server.'))}
      else{box.append(mci('barrier',48),el('b',null,'No player named \u201c'+n+'\u201d'),el('span',null,'The server has no stats for this name. Check the spelling or search for the player on the Activity page.'));
        var go=el('a','btn primary sm','Back to Activity');go.href='#leaderboard';box.append(go)}
      page.append(box);root.replaceChildren(page);document.title=(P.length?'Player not found':'Loading')+' \u00b7 Relique SMP';return}
    document.title=p.n+' \u00b7 Relique SMP';window.RQ_prefetchSkin&&RQ_prefetchSkin(p.n);
    var col=COLORS[p.rk];
    // hero
    var hero=el('header','pp-hero glass pp-in');hero.style.setProperty('--c',col);
    var face=el('div','pp-face');face.append(av(p.n));if(p.on)face.append(el('i','pp-dot'));
    var id=el('div','pp-id');id.append(el('h1',null,p.n));
    var chips=el('div','pp-chips');
    var cls=el('span','pp-chip pp-class');cls.append(tIc(p.rk,.8),document.createTextNode(RN(p)));
    var stt=el('span','pp-chip '+(p.on?'on':''));stt.append(el('i'),document.createTextNode(p.on?'Online now':'Offline'));
    chips.append(cls,stt);
    if(p.fj)chips.append(el('span','pp-chip','Joined '+dateLong(p.fj)));
    id.append(chips);
    var cp=el('button','pp-copy','Copy link');cp.type='button';
    cp.addEventListener('click',function(){
      var done=function(){cp.textContent='Link copied';setTimeout(function(){cp.textContent='Copy link'},1600)};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(location.href).then(done,done);else done()});
    id.append(cp);
    var elo=el('div','pp-elo');elo.append(mci('nether_star',44));
    var eb=el('b',null,fmt(p.elo));elo.append(eb,el('span',null,'Elo rating'),el('small',null,'#'+p.pos+' of '+P.length+' players'));
    pfCount(eb,p.elo,0);
    hero.append(face,id,elo);page.append(hero);
    // stats
    var g=el('div','pp-stats pp-in');
    g.append(
      ppStat('diamond_sword','Kills',fmt(p.k),'#'+rankOf(p,'k')+' in kills'),
      ppStat('bone','Deaths',fmt(p.d)),
      ppStat('totem_of_undying','K/D ratio',p.kd.toFixed(2),'#'+rankOf(p,'kd')+' in K/D'),
      ppStat('clock','Playtime',play(p.h),'#'+rankOf(p,'h')+' in playtime'),
      ppStat('diamond_pickaxe','Blocks mined',fmt(p.bm),'#'+rankOf(p,'bm')+' in blocks mined'),
      ppStat('recovery_compass','First joined',dateLong(p.fj),p.fj?timeAgo(p.fj):''));
    page.append(g,ppLadder(p),ppFights(p));
    root.replaceChildren(page);
    var lad=page.querySelector('.pp-lad'),nowT=lad&&lad.querySelector('.now');if(nowT)lad.scrollLeft=nowT.offsetLeft-(lad.clientWidth-nowT.offsetWidth)/2;
  }
  window.RQ_ppRender=ppRender;
  window.addEventListener('hashchange',function(){PP_SIG='';ppRender()});
  ppRender();
})();
