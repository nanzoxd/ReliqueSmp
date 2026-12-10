(function(){
var T=[
["Bolt","bolt","c","#ffd84a","Fires rapid lightning charges. Each hit briefly stuns the target.",[["16s","cooldown"],["2","damage"],["5","charges"]]],
["Coast","coast","m","#4fd1ff","Sends a crashing wave of water rolling ahead of you.",[["25s","cooldown"],["2","damage"]]],
["Dune","dune","c","#e6b86a","A crossbow loaded with dynamite. Fast to reload, so keep firing.",[["3s","cooldown"],["3","damage"]],"dynamite_crossbow"],
["Eye","eye","c","#b36bff","Shoots a focused laser beam straight from your eyes.",[["30s","cooldown"],["1","damage"]]],
["Flow","flow","m","#6fe0c4","Climb into a bubble and ride it like a mount.",[["24s","cooldown"],["4","damage"]]],
["Host","host","u","#ff8fb1","Rename armor to a player's name, then disguise as them. Your tab name follows.",[["Disguise","type"]]],
["Raiser","raiser","c","#ff7a5c","A quick charged strike you can fire again and again.",[["5s","cooldown"],["4","damage"]]],
["Rib","rib","c","#e8e2d0","Launches rib rods. The hardest hitter among the quick trims.",[["20s","cooldown"],["6","damage"]],"rib_rod"],
["Sentry","sentry","c","#ff5e5e","Ride a Ravager and lead a raid party into the fight.",[["20s","cooldown"],["8","damage"]]],
["Shaper","shaper","u","#9fd37a","Grow and shrink by looking up or down and pressing Use Ability.",[["1.75x","big size"],["0.5x","small size"],["40 / 20 / 10","health"]]],
["Silence","silence","c","#3a8f9a","Become a Warden for a short time with a huge health pool.",[["25s","cooldown"],["6","damage"],["500","warden hp"]],"warden_ears_1"],
["Snout","snout","c","#ffb08a","Quick axe swings with a very short cooldown.",[["3.5s","cooldown"],["2","damage"]],"snout_axe"],
["Spire","spire","m","#c7a8ff","A high-impact move held back by a long cooldown.",[["40s","cooldown"]]],
["Tide","tide","u","#5aa9ff","Water-themed utility to control the fight.",[["25s","cooldown"]]],
["Vex","vex","c","#9ad6ff","Vex-powered attack that hits hard.",[["24s","cooldown"],["8","damage"]],"soul_fire_charge"],
["Ward","ward","u","#7fe28a","Warden ears give you passive buffs while worn.",[["2","strength"],["3","speed"],["1","resistance"]],"warden_ears_1"],
["Wayfinder","wayfinder","u","#ffffff","A compass on your crosshair points at every nearby player. Goes invisible when it matters.",[["30s","battery"],["32s","invisible"]]],
["Wild","wild","m","#7ed957","Swing around on a vine hook. Poison vines punish whoever gets tangled.",[["8s","cooldown"]],"vine_segment"]
];
var CAT={all:"All",c:"Combat",m:"Mobility",u:"Utility"},cur=0,flt="all";
var $=function(i){return document.getElementById(i)},R=$("bzR"),S=$("bzS"),F=$("bzF");
var IMG={"bolt": "/assets/img/embedded-59e39027.png", "coast": "/assets/img/embedded-8607a975.png", "dune": "/assets/img/embedded-60ed3629.png", "eye": "/assets/img/embedded-22c40877.png", "flow": "/assets/img/embedded-a8f8cd93.png", "host": "/assets/img/embedded-acc33598.png", "raiser": "/assets/img/embedded-d21f6aa9.png", "rib": "/assets/img/embedded-15567e7e.png", "sentry": "/assets/img/embedded-26ab6f16.png", "shaper": "/assets/img/embedded-a89611d5.png", "silence": "/assets/img/embedded-217a50e6.png", "snout": "/assets/img/embedded-fc77a796.png", "spire": "/assets/img/embedded-a44364c1.png", "tide": "/assets/img/embedded-c5f753f7.png", "vex": "/assets/img/embedded-2f705c40.png", "ward": "/assets/img/embedded-d9018f1b.png", "wayfinder": "/assets/img/embedded-e20291eb.png", "wild": "/assets/img/embedded-65113fea.png"};
function gl(t){return '<img src="'+IMG[t[1]]+'" alt="">'}
function pick(i,ev){cur=i;var t=T[i],tb=R.children[i];
[].forEach.call(R.children,function(b,j){b.setAttribute("aria-selected",j==i)});
S.style.setProperty("--bzc",t[3]);
S.innerHTML='<div class="big">'+gl(t)+'</div><div><h3 class="tn">'+t[0]+'</h3><span class="tg">'+CAT[t[2]]+'</span><p class="td">'+t[4]+'</p><div class="ss">'+t[5].map(function(s){return'<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join("")+'</div></div>';
if(!ev)return;
S.classList.remove("go");void S.offsetWidth;S.classList.add("go");
var rm0=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!rm0)[].forEach.call(S.querySelectorAll(".ss b"),function(b){var m=/^(\d+(?:\.\d+)?)(.*)$/.exec(b.textContent);if(!m||m[2].indexOf("/")>-1)return;var to=parseFloat(m[1]),d=(m[1].split(".")[1]||"").length,t0=0;
requestAnimationFrame(function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/800),v=to*(1-Math.pow(1-k,4));b.textContent=v.toFixed(d)+m[2];if(k<1)requestAnimationFrame(f)})});
var q=S.getBoundingClientRect(),rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
if(q.top>innerHeight*.6||q.bottom<80)S.scrollIntoView({behavior:rm?"auto":"smooth",block:"center"})}
T.forEach(function(t,i){var b=document.createElement("button");b.type="button";b.className="tb";b.setAttribute("role","tab");b.dataset.c=t[2];b.style.setProperty("--bzc",t[3]);b.innerHTML='<span class="gl">'+gl(t)+'</span>'+t[0];b.onclick=function(e){pick(i,e)};R.appendChild(b)});
Object.keys(CAT).forEach(function(k){var b=document.createElement("button");b.type="button";b.textContent=CAT[k];b.setAttribute("aria-pressed",k=="all");b.onclick=function(){flt=k;[].forEach.call(F.children,function(x){x.setAttribute("aria-pressed",x===b)});[].forEach.call(R.children,function(x){x.hidden=k!="all"&&x.dataset.c!=k})};F.appendChild(b)});
R.addEventListener("pointermove",function(e){var t=e.target.closest&&e.target.closest(".tb");if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty("--mx",(e.clientX-r.left)+"px");t.style.setProperty("--my",(e.clientY-r.top)+"px")});
S.addEventListener("pointermove",function(e){var b=e.target.closest&&e.target.closest(".big");if(!b||e.pointerType=="touch")return;var r=b.getBoundingClientRect();b.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*10+"deg");b.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*10+"deg")});
S.addEventListener("pointerleave",function(){var b=S.querySelector(".big");if(b){b.style.setProperty("--rx","0deg");b.style.setProperty("--ry","0deg")}});
pick(0);
})();
