(function(){
"use strict";
var B=document.body,EMAIL=B.dataset.email,DOMAIN=B.dataset.domain,MID=B.dataset.metrika;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* меню услуг */
var dd=$("#dd"),db=dd&&dd.querySelector("button"),mn=$("#mnav"),bu=$("#burger"),hdr=$("#hdr");
if(db){db.addEventListener("click",function(e){e.stopPropagation();var o=dd.classList.toggle("open");db.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!dd.contains(e.target)){dd.classList.remove("open");db.setAttribute("aria-expanded",false)}})}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){dd&&dd.classList.remove("open");mn&&mn.classList.remove("open")}});
if(bu&&mn){bu.addEventListener("click",function(){mn.classList.add("open");bu.setAttribute("aria-expanded",true)});
$("#mclose").addEventListener("click",function(){mn.classList.remove("open");bu.setAttribute("aria-expanded",false)});
$$("a",mn).forEach(function(a){a.addEventListener("click",function(){mn.classList.remove("open")})})}
/* шапка поверх фото и параллакс */
var hz=$(".hz"),rm=matchMedia("(prefers-reduced-motion: reduce)").matches,open=function(){return mn&&mn.classList.contains("open")};
if(hz){var bk=$(".back",hz),fr=$(".front",hz),ti=$(".title",hz),bo=$(".bot",hz);
 var hs=function(){var y=scrollY,h=innerHeight;hdr.classList.toggle("over",y<h*.82&&!open());
  if(!rm&&y<h*1.1){bk.style.transform="translateY("+y*.12+"px)";ti.style.transform="translateY("+y*.32+"px)";ti.style.opacity=Math.max(0,1-y/(h*.5));fr.style.transform="translateY("+y*.04+"px)";bo.style.opacity=Math.max(0,1-y/(h*.3))}};
 addEventListener("scroll",hs,{passive:true});hs()}
else if($(".dark-top")){var h2=function(){hdr.classList.toggle("over",scrollY<60&&!open())};addEventListener("scroll",h2,{passive:true});h2()}
else if(hdr)hdr.classList.remove("over");
/* строка разделов */
var jl=$$(".jump a");if(jl.length){var secs=jl.map(function(a){return document.querySelector(a.getAttribute("href"))});
addEventListener("scroll",function(){var k=0;secs.forEach(function(x,i){if(x&&x.getBoundingClientRect().top<200)k=i});jl.forEach(function(a,i){a.classList.toggle("on",i===k)})},{passive:true})}
/* форма заявки: проверка и письмо */
var f=$("#req"),err=$("#reqErr");
if(f){f.addEventListener("submit",function(e){e.preventDefault();
 var d=new FormData(f),clean=function(v){return String(v||"").replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,1000)};
 var name=clean(d.get("name")),phone=clean(d.get("phone")),digits=phone.replace(/\D/g,"");
 var msg="";if(!name)msg="Укажите имя.";else if(digits.length<10||digits.length>15)msg="Проверьте номер телефона.";else if(!f.agree.checked)msg="Нужно согласие на обработку персональных данных.";
 if(msg){err.textContent=msg;err.hidden=false;return}err.hidden=true;
 var b="Имя: "+name+"\nТелефон: "+phone+"\nОрганизация: "+clean(d.get("org"))+"\nРабота: "+clean(d.get("svc"))+"\nСогласие на обработку ПДн: да\n\n"+clean(d.get("msg"));
 location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Заявка с сайта "+DOMAIN+": "+clean(d.get("svc")))+"&body="+encodeURIComponent(b)})}
/* cookie: Метрика только после согласия */
var KEY="ep_cookie_v1",ck=$("#ck");
function metrika(){if(!MID||window.ym)return;(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
 window.ym(+MID,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true})}
var choice=null;try{choice=localStorage.getItem(KEY)}catch(e){}
if(choice==="all")metrika();else if(!choice&&ck)ck.hidden=false;
$$("[data-ck]").forEach(function(b){b.addEventListener("click",function(){var v=b.getAttribute("data-ck");try{localStorage.setItem(KEY,v)}catch(e){}ck.hidden=true;if(v==="all")metrika()})});
$$(".ck-open").forEach(function(b){b.addEventListener("click",function(){ck.hidden=false})});
})();
