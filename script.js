const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"USD "+Number(n).toLocaleString("en-US");
function toast(t){const el=$(".toast");if(!el)return;el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
// Theme: persisted preference, animated via CSS.
(function(){const k="viaora_theme";function set(t){document.documentElement.dataset.theme=t;$$("[data-theme-toggle]").forEach(b=>b.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode"))}
set(localStorage.getItem(k)==="dark"?"dark":"light");
document.addEventListener("click",e=>{if(!e.target.closest("[data-theme-toggle]"))return;const n=document.documentElement.dataset.theme==="dark"?"light":"dark";set(n);localStorage.setItem(k,n)})})();
// Mobile menu
document.addEventListener("click",e=>{if(e.target.closest("[data-menu]"))$(".mobile-nav")?.classList.toggle("open")});
// Hero slider
let slide=0;const slides=$$(".hero-slide"),dots=$$(".slide-dot");function go(n){if(!slides.length)return;slide=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle("active",i===slide));dots.forEach((d,i)=>d.classList.toggle("active",i===slide))}
dots.forEach((d,i)=>d.addEventListener("click",()=>go(i)));if(slides.length)setInterval(()=>go(slide+1),6500);
// Reveal on scroll
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));
// Favorites
const favKey="viaora_favorites";function favs(){try{return JSON.parse(localStorage.getItem(favKey)||"[]")}catch{return[]}}
$$("[data-fav]").forEach(b=>{const id=b.dataset.fav;b.classList.toggle("active",favs().includes(id));b.addEventListener("click",()=>{let a=favs();a=a.includes(id)?a.filter(x=>x!==id):[...a,id];localStorage.setItem(favKey,JSON.stringify(a));b.classList.toggle("active",a.includes(id));toast(a.includes(id)?"SAVED TO YOUR WISHLIST":"REMOVED FROM WISHLIST")})});
// Package filters
$$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.filter;$$("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));$$("[data-category]").forEach(c=>c.hidden=!(f==="all"||c.dataset.category===f))}));
// Package details modal
const modal=$(".modal-backdrop");function closeModal(){modal?.classList.remove("open")}
$$("[data-package]").forEach(b=>b.addEventListener("click",()=>{if(!modal)return;const d=JSON.parse(b.dataset.package);$("[data-modal-image]").src=d.image;$("[data-modal-title]").textContent=d.title;$("[data-modal-location]").textContent=d.location;$("[data-modal-description]").textContent=d.description;$("[data-modal-price]").textContent=d.price;modal.classList.add("open")}));
$$("[data-modal-close]").forEach(b=>b.addEventListener("click",closeModal));modal?.addEventListener("click",e=>{if(e.target===modal)closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();$(".lightbox")?.classList.remove("open")}});
// Gallery lightbox
$$("[data-gallery-image]").forEach(b=>b.addEventListener("click",()=>{const lb=$(".lightbox");if(!lb)return;$("[data-lightbox-img]").src=b.querySelector("img").src;lb.classList.add("open")}));$(".lightbox-close")?.addEventListener("click",()=>$(".lightbox").classList.remove("open"));$(".lightbox")?.addEventListener("click",e=>{if(e.target.classList.contains("lightbox"))e.currentTarget.classList.remove("open")});
// Trip search scrolls to packages and applies search string.
$("#trip-search-form")?.addEventListener("submit",e=>{e.preventDefault();const q=$("#destination-input").value.trim().toLowerCase();if(location.pathname.endsWith("packages.html")){const cards=$$("[data-category]");cards.forEach(c=>c.hidden=!!q&&!c.textContent.toLowerCase().includes(q));$("#package-list")?.scrollIntoView({behavior:"smooth"})}else{location.href="packages.html"+(q?"?q="+encodeURIComponent(q):"")}});
// Contact/newsletter demo forms
$$("[data-contact-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();$("[data-form-status]",f).textContent="Thank you! Your message has been prepared in this demo. No message has been sent to a live inbox.";f.reset()}));
$$("[data-news-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();$(".msg",f).textContent="You're on the list — thank you for exploring VIAORA.";f.reset()}));
// Query string filter on packages
if(location.pathname.endsWith("packages.html")){const params=new URLSearchParams(location.search);const q=params.get("q");const category=params.get("category");if(q){$$("[data-category]").forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));}else if(category){$$("[data-category]").forEach(c=>c.hidden=c.dataset.category!==category);$$("[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===category));}}