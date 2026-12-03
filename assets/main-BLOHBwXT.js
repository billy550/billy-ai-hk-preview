import{N as B,m as D,S as y,w as E,D as M,g as I,o as F,a as R,b as T}from"./dialogs-cmMHjN5k.js";function G(o){return[o.mapX*10,o.mapY*4.4]}function C(o,t,n=-28){const a=(o[0]+t[0])/2,s=(o[1]+t[1])/2+n;return`M ${o[0].toFixed(1)} ${o[1].toFixed(1)} Q ${a.toFixed(1)} ${s.toFixed(1)} ${t[0].toFixed(1)} ${t[1].toFixed(1)}`}function K(o){const t=r=>{const e=o.get(r);return e?G(e):[500,220]},n=t("n1"),a=t("n2"),s=t("n3"),c=t("lm1"),p=t("lm2"),l=t("lm3"),m=t("lm4"),$=t("p1"),k=t("p2"),i=t("p3"),u=t("p4"),f=`M ${n[0]} ${n[1]} C ${n[0]+100} ${n[1]-42}, ${a[0]-110} ${a[1]-12}, ${a[0]} ${a[1]} C ${a[0]+110} ${a[1]+12}, ${s[0]-100} ${s[1]-42}, ${s[0]} ${s[1]}`;return`
    <svg class="map-svg" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="oceanGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#05130E"/>
          <stop offset="55%" stop-color="#071C15"/>
          <stop offset="100%" stop-color="#061613"/>
        </linearGradient>
        <linearGradient id="islandGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0B2E20"/>
          <stop offset="52%" stop-color="#11412E"/>
          <stop offset="100%" stop-color="#0C3123"/>
        </linearGradient>
        <radialGradient id="islandGlowA" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#5BE3A8" stop-opacity="0.18"/>
          <stop offset="65%" stop-color="#199E67" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#06140F" stop-opacity="0"/>
        </radialGradient>
        <pattern id="mapGridA" width="50" height="44" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 44" fill="none" stroke="rgba(91, 227, 168, 0.065)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect width="1000" height="440" fill="url(#oceanGradA)"/>
      <rect width="1000" height="440" fill="url(#mapGridA)"/>
      <ellipse cx="500" cy="220" rx="460" ry="196" fill="url(#islandGlowA)"/>

      <!-- Outer reef & island silhouette -->
      <path d="M 74 226 C 66 124, 180 56, 365 50 C 560 44, 775 48, 886 112 C 958 156, 954 294, 882 346 C 770 412, 535 410, 340 404 C 166 398, 82 326, 74 226 Z"
        fill="rgba(16, 78, 54, 0.24)" stroke="rgba(91, 227, 168, 0.22)" stroke-width="1.5" stroke-dasharray="6 7"/>
      <path d="M 96 226 C 88 138, 198 74, 372 68 C 562 62, 756 68, 864 128 C 928 166, 926 286, 858 332 C 752 390, 532 388, 344 382 C 180 376, 104 314, 96 226 Z"
        fill="url(#islandGradA)" stroke="#5BE3A8" stroke-opacity="0.42" stroke-width="2"/>

      <!-- Mid-elevation terrace & central highland ridge -->
      <path d="M 148 226 C 146 164, 240 120, 410 116 C 580 112, 738 122, 818 168 C 864 196, 862 266, 810 296 C 722 338, 520 342, 355 334 C 216 326, 150 286, 148 226 Z"
        fill="rgba(22, 88, 61, 0.45)" stroke="rgba(123, 240, 188, 0.24)" stroke-width="1.2"/>
      <path d="M 176 226 C 184 188, 320 174, 500 172 C 680 170, 810 192, 824 226 C 814 264, 672 282, 500 280 C 328 278, 186 264, 176 226 Z"
        fill="rgba(91, 227, 168, 0.08)" stroke="rgba(91, 227, 168, 0.28)" stroke-width="1.2" stroke-dasharray="4 6"/>

      <!-- Cartography watermark coordinates -->
      <text x="26" y="422" fill="rgba(123, 240, 188, 0.42)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">HK · 22°19'N 114°09'E // COMMANDER ISLAND</text>

      <!-- Route group: Free resource gold feeder arcs -->
      <g class="route-group route-free">
        <path d="${C(c,n,-10)}" fill="none" stroke="#F5B942" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(p,a,-16)}" fill="none" stroke="#F5B942" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(l,a,-16)}" fill="none" stroke="#F5B942" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(m,s,-10)}" fill="none" stroke="#F5B942" stroke-width="2.2" stroke-dasharray="6 5"/>
      </g>

      <!-- Route group: Content pillar sky-cyan branches -->
      <g class="route-group route-side">
        <path d="${C($,n,12)}" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(k,a,16)}" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(i,a,16)}" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="${C(u,s,12)}" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-dasharray="6 5"/>
      </g>

      <!-- Route group: Core mainline emerald-mint highway -->
      <g class="route-group route-main">
        <path d="${f}" fill="none" stroke="rgba(91, 227, 168, 0.34)" stroke-width="7" stroke-linecap="round"/>
        <path d="${f}" fill="none" stroke="#5BE3A8" stroke-width="2.8" stroke-linecap="round"/>
      </g>
    </svg>
  `}function N(o){const t=p=>{const l=o.get(p);return l?G(l):[500,220]},n=t("c1"),a=t("c2"),s=t("c3"),c=t("c4");return`
    <svg class="map-svg" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="oceanGradB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#051411"/>
          <stop offset="50%" stop-color="#082019"/>
          <stop offset="100%" stop-color="#071922"/>
        </linearGradient>
        <linearGradient id="islandGradB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0C3123"/>
          <stop offset="50%" stop-color="#134532"/>
          <stop offset="100%" stop-color="#103642"/>
        </linearGradient>
        <linearGradient id="corpHighway" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#25D366"/>
          <stop offset="35%" stop-color="#F5B942"/>
          <stop offset="70%" stop-color="#60A5FA"/>
          <stop offset="100%" stop-color="#5BE3A8"/>
        </linearGradient>
        <pattern id="mapGridB" width="50" height="44" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 44" fill="none" stroke="rgba(91, 227, 168, 0.065)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect width="1000" height="440" fill="url(#oceanGradB)"/>
      <rect width="1000" height="440" fill="url(#mapGridB)"/>

      <!-- Localized hub color glows -->
      <ellipse cx="${n[0]}" cy="${n[1]}" rx="140" ry="90" fill="rgba(37, 211, 102, 0.14)"/>
      <ellipse cx="${a[0]}" cy="${a[1]}" rx="145" ry="90" fill="rgba(245, 185, 66, 0.13)"/>
      <ellipse cx="${s[0]}" cy="${s[1]}" rx="140" ry="90" fill="rgba(96, 165, 250, 0.14)"/>
      <ellipse cx="${c[0]}" cy="${c[1]}" rx="140" ry="90" fill="rgba(91, 227, 168, 0.14)"/>

      <!-- Corporate twin-lobe archipelago contour -->
      <path d="M 92 172 C 92 94, 210 62, 345 78 C 460 92, 540 94, 650 74 C 788 52, 910 100, 916 202 C 924 316, 815 376, 662 368 C 550 362, 465 376, 355 376 C 185 376, 92 296, 92 172 Z"
        fill="rgba(16, 78, 54, 0.24)" stroke="rgba(245, 185, 66, 0.28)" stroke-width="1.5" stroke-dasharray="6 7"/>
      <path d="M 114 176 C 116 112, 220 84, 348 98 C 462 110, 542 112, 650 94 C 776 74, 886 118, 892 204 C 898 302, 800 354, 658 346 C 546 340, 466 354, 358 354 C 200 354, 112 282, 114 176 Z"
        fill="url(#islandGradB)" stroke="#5BE3A8" stroke-opacity="0.45" stroke-width="2"/>

      <text x="26" y="422" fill="rgba(245, 185, 66, 0.48)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">SPARKDEMY.AI // ENTERPRISE TRANSFORMATION ARCHIPELAGO</text>

      <!-- Gradient highway connecting c1 -> c2 -> c3 -> c4 -->
      <path d="M ${n[0]} ${n[1]} C ${n[0]+100} ${n[1]+20}, ${a[0]-90} ${a[1]-10}, ${a[0]} ${a[1]} C ${a[0]+95} ${a[1]+10}, ${s[0]-95} ${s[1]+20}, ${s[0]} ${s[1]} C ${s[0]+95} ${s[1]-20}, ${c[0]-90} ${c[1]-10}, ${c[0]} ${c[1]}"
        fill="none" stroke="rgba(91, 227, 168, 0.26)" stroke-width="8" stroke-linecap="round"/>
      <path d="M ${n[0]} ${n[1]} C ${n[0]+100} ${n[1]+20}, ${a[0]-90} ${a[1]-10}, ${a[0]} ${a[1]} C ${a[0]+95} ${a[1]+10}, ${s[0]-95} ${s[1]+20}, ${s[0]} ${s[1]} C ${s[0]+95} ${s[1]-20}, ${c[0]-90} ${c[1]-10}, ${c[0]} ${c[1]}"
        fill="none" stroke="url(#corpHighway)" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `}function O(o){return o.code.startsWith("MAIN ")?`M${o.code.slice(-2)}`:o.code.includes("支柱")?o.code.replace(" 支柱",""):o.code}function H(o){const{container:t,onSelectNode:n,onHoverNode:a}=o,s=new Map;B.forEach(i=>s.set(i.key,i));let c="A",p=new Set,l=null,m=[];function $(){const i=new Set;p.forEach(u=>{const f=s.get(u);f&&i.add(f.kind)}),t.dataset.activeKinds=Array.from(i).join(","),m.forEach(u=>{const f=u.dataset.key||"",r=p.size===0||p.has(f),e=l===f;u.classList.toggle("pin-active",r),u.classList.toggle("on",e)})}function k(i){c=i,t.dataset.island=i;const u=B.filter(e=>e.island===i&&e.kind!=="more"),f=i==="A"?K(s):N(s),r=u.map(e=>{const h=e.mapX<=19?"align-left":e.mapX>=80?"align-right":"",w=e.kind==="free"||e.kind==="side"?"pill-top":"pill-bottom",d=e.kind==="city"?`city-${e.key}`:"";return`
          <button type="button"
            class="${["map-pin",`kind-${e.kind}`,w,h,d].filter(Boolean).join(" ")}"
            data-key="${e.key}"
            style="left:${e.mapX}%;top:${e.mapY}%;"
            aria-label="${e.code} ${e.title}：${e.shortDesc}"
            title="${e.title}｜${e.shortDesc}">
            <span class="pin-anchor" aria-hidden="true">
              <span class="pin-pulse"></span>
              <span class="pin-dot"></span>
            </span>
            <span class="pin-pill">
              <span class="pin-code">${O(e)}</span>
              <span class="pin-name">${e.title}</span>
            </span>
          </button>`}).join("");t.innerHTML=`<div class="map-board">${f}<div class="map-pins">${r}</div></div>`,m=Array.from(t.querySelectorAll(".map-pin")),m.forEach(e=>{const h=e.dataset.key||"",w=s.get(h);w&&(e.addEventListener("click",()=>n(w)),e.addEventListener("pointerenter",()=>{l=h,$(),a==null||a(h)}),e.addEventListener("pointerleave",()=>{l=null,$(),a==null||a(null)}),e.addEventListener("focus",()=>{l=h,$(),a==null||a(h)}),e.addEventListener("blur",()=>{l=null,$(),a==null||a(null)}))}),$()}return{setIsland(i){(c!==i||!t.firstElementChild)&&k(i)},setActiveKeys(i){p=new Set(i),$()},focusKey(i){l=i,$()},destroy(){t.innerHTML="",m=[]}}}function L(o){if(o.action==="about"){F();return}if(o.action==="lead"&&o.leadId){const t=R(o.leadId);if(t){T(t);return}}o.href&&(o.href.startsWith("http")?window.open(o.href,"_blank","noopener,noreferrer"):window.location.href=E(o.href))}function q(o){const t=I(o);if(!t)return"";const n=t.kind==="main"?`主線 · ${t.code}`:t.kind==="free"?`免費資源 · ${t.code}`:t.kind==="side"?`內容支柱 · ${t.code}`:t.kind==="city"?`企業島 · ${t.code}`:t.code,a=!!(t.href&&t.href.startsWith("http")),s=t.href?E(t.href):"#",c=a?' target="_blank" rel="noopener noreferrer"':"",p=t.leadId?` data-lead-id="${t.leadId}"`:"",l=t.action==="about"?" data-about":"";return`
    <a class="rc rc-kind-${t.kind}" data-key="${t.key}" href="${s}"${c}${p}${l}>
      <span class="rc-img"><img src="${E(t.img)}" alt="${t.title}" decoding="async" /></span>
      <span class="rc-body">
        <span class="rc-chip">${n}</span>
        <b class="rc-t">${t.title}</b>
        <span class="rc-q">${t.shortDesc}</span>
      </span>
    </a>`}function j(){const o=document.getElementById("row-foot");if(!o)return;const t=y.socials.map(n=>`<a href="${n.url}" target="_blank" rel="noopener noreferrer">${n.label}</a>`).join("");o.innerHTML=`
    <div class="row row-foot">
      <div class="rf-col">
        <b>Collaborate</b>
        <a href="mailto:${y.email}">${y.email}</a><br />
        <a href="${y.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ${y.whatsappDisplay}</a>
      </div>
      <div class="rf-col rf-wide">
        <b>${y.location}</b>
        <p>${y.mission}</p>
      </div>
      <div class="rf-col">
        <b>Follow</b>
        <span class="rf-links">${t}</span>
      </div>
      <div class="rf-legal">
        <span>${y.office}</span>
        <a href="${E("/resources/")}">免費資源</a>
        <a href="${E("/webinars/")}">直播場次</a>
        <a href="${E("/work/")}">自研產品</a>
        <a href="${E("/corporate/")}">Sparkdemy 企業轉型</a>
        <span>${y.copyright}</span>
      </div>
    </div>`}function Y(o,t){o&&(t==="A"?o.innerHTML=`
      <span class="leg-item leg-free"><i aria-hidden="true"></i>免費資源</span>
      <span class="leg-item leg-main"><i aria-hidden="true"></i>核心主線</span>
      <span class="leg-item leg-side"><i aria-hidden="true"></i>內容支柱</span>
    `:o.innerHTML=`
      <span class="leg-item leg-city"><i aria-hidden="true"></i>Sparkdemy 企業島 4 大核心方案</span>
    `)}function S(){D(),j();const o=document.getElementById("row-tabs"),t=document.getElementById("row-stack"),n=document.getElementById("map2d"),a=document.getElementById("map-legend"),s=document.getElementById("isle-switch");let c=location.hash==="#sparkdemy"?"B":"A",p=0,l=null;function m(r){t.querySelectorAll(".rc").forEach(e=>{e.classList.toggle("on",!!(r&&e.dataset.key===r))})}function $(r){const e=M[r];t.innerHTML=e.map((d,g)=>`<div class="row" data-row="${g}">${d.keys.map(q).join("")}</div>`).join("");const h=document.getElementById("row-foot");if(h!=null&&h.content.firstElementChild){const d=h.content.firstElementChild.cloneNode(!0);d.dataset.row=String(e.length),t.appendChild(d)}const w=e.length>1?e.map((d,g)=>`<button class="row-tab" type="button" data-row="${g}">${d.name}</button>`).join("")+`<button class="row-tab" type="button" data-row="${e.length}">聯絡與社媒</button><span class="row-hint">點選分區或直接點擊上方 2D 地圖地標</span>`:`<button class="row-tab" type="button" data-row="0">${e[0].name}</button><button class="row-tab" type="button" data-row="1">聯絡與社媒</button><span class="row-hint">Sparkdemy 企業方案入口</span>`;o.innerHTML=w,o.querySelectorAll(".row-tab").forEach(d=>{d.addEventListener("click",()=>{k(Number(d.dataset.row||"0"))})}),t.querySelectorAll(".rc").forEach(d=>{d.addEventListener("click",g=>{var x;const b=Number(((x=d.parentElement)==null?void 0:x.dataset.row)||"0");if(b!==p){g.preventDefault(),k(b);return}const v=d.dataset.key||"",A=I(v);A&&(A.action==="about"||A.action==="lead")&&(g.preventDefault(),L(A))}),d.addEventListener("pointerenter",()=>{d.parentElement&&Number(d.parentElement.dataset.row)===p&&(l==null||l.focusKey(d.dataset.key||null))}),d.addEventListener("pointerleave",()=>{l==null||l.focusKey(null)})}),k(0)}function k(r){const e=Array.from(t.children),h=Math.max(0,e.length-1);p=Math.max(0,Math.min(h,r));const w=parseFloat(getComputedStyle(document.querySelector(".row-view")||document.body).getPropertyValue("--row-h")||"258"),d=p*(w+12);t.style.transform=`translateY(-${d}px)`,e.forEach((b,v)=>{b.classList.toggle("dim",v===p+1),b.classList.toggle("gone",v<p||v>p+1)}),o.querySelectorAll(".row-tab").forEach(b=>{b.classList.toggle("on",Number(b.dataset.row)===p)});const g=M[c][p];l==null||l.setActiveKeys(g?g.keys:[])}function i(r){c=r,document.querySelectorAll(".hud-tabs .tab").forEach(e=>{e.classList.toggle("on",e.dataset.isl===r)}),s&&(s.textContent=r==="A"?"Sparkdemy 企業島 →":"← AI 指揮官島"),Y(a,r),r==="B"?history.replaceState(null,"","#sparkdemy"):location.hash==="#sparkdemy"&&history.replaceState(null,"",location.pathname),l==null||l.setIsland(r),$(r)}document.querySelectorAll(".hud-tabs .tab").forEach(r=>{r.addEventListener("click",()=>{const e=r.dataset.isl||"A";i(e)})}),s==null||s.addEventListener("click",()=>{i(c==="A"?"B":"A")});let u=0;const f=document.getElementById("rows");f==null||f.addEventListener("wheel",r=>{if(Math.abs(r.deltaY)<=Math.abs(r.deltaX)||Math.abs(r.deltaY)<18)return;r.preventDefault();const e=performance.now();e-u<260||(u=e,k(p+(r.deltaY>0?1:-1)))},{passive:!1}),l=H({container:n,onSelectNode:L,onHoverNode:m}),i(c)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",S):S();
