(function(){
var $=function(q){return document.querySelector(q)};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
/* ---------- mobile menu ---------- */
var sheet=$("#sheet"),mb=$("#menuBtn");
function closeMenu(){sheet.classList.remove("is-open");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-label","Open menu");mb.firstElementChild.firstElementChild.setAttribute("href","#i-menu");document.body.style.overflow=""}
mb.addEventListener("click",function(){
  var o=!sheet.classList.contains("is-open");
  sheet.classList.toggle("is-open",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");
  mb.firstElementChild.firstElementChild.setAttribute("href",o?"#i-x":"#i-menu");document.body.style.overflow=o?"hidden":"";
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMenu()}});

/* ---------- theme ---------- */
var tb=$("#themeBtn");
function paintTheme(){
  var d=document.documentElement.classList.contains("dark");
  tb.setAttribute("aria-label",d?"Switch to light theme":"Switch to dark theme");
  tb.firstElementChild.firstElementChild.setAttribute("href",d?"#i-sun":"#i-moon");
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?"#0B1020":"#F6F3EC";
}
tb.addEventListener("click",function(){var d=document.documentElement.classList.toggle("dark");store("theme",d?"dark":"light");paintTheme()});
paintTheme();

$("#year").textContent=new Date().getFullYear();
})();
document.addEventListener("click",function(e){var b=e.target.closest("#codeCopy");if(!b)return;function done(x){b.textContent=x;setTimeout(function(){b.textContent="Copy code"},1800)}
if(navigator.clipboard)navigator.clipboard.writeText(document.querySelector(".repo__code").textContent).then(function(){done("Copied")},function(){done("Select and copy")});else done("Select and copy")});
document.querySelectorAll(".glist .more a").forEach(function(a){if(/154/.test(a.textContent))a.firstChild.nodeValue="See all projects "});
