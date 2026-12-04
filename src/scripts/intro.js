(function(){
var h=document.documentElement,o=document.getElementById("intro"),v=o&&o.querySelector("video"),fatto=false,tA,tB;
if(!o||!v||!h.classList.contains("intro"))return;
function fine(rapido){
if(fatto)return;fatto=true;clearTimeout(tA);clearTimeout(tB);
if(rapido)o.classList.add("rapido");
o.classList.add("chiaro");v.classList.add("svanisce");
setTimeout(function(){
h.classList.add("intro-rev");h.classList.remove("intro");
setTimeout(function(){h.classList.remove("intro-rev");if(o.parentNode)o.parentNode.removeChild(o)},1600);
},rapido?500:1700);
}
v.muted=true;
v.addEventListener("timeupdate",function(){if(v.currentTime>1.3)o.classList.add("chiaro")});
v.addEventListener("ended",function(){fine(false)});
v.addEventListener("error",function(){fine(true)});
o.addEventListener("click",function(){fine(true)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"||e.key==="Enter"||e.key===" ")fine(true)});
try{var pr=v.play();if(pr&&pr.catch)pr.catch(function(){fine(true)})}catch(e){fine(true)}
tA=setTimeout(function(){if(!v.currentTime)fine(true)},6000);
tB=setTimeout(function(){fine(true)},16000);
})()
