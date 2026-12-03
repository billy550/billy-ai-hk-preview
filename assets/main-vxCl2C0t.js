import{N as x,m as I,S as k,w as E,D as B,g as S,o as G,a as R,b as T}from"./dialogs-M0mqFmFM.js";function D(o){return[o.mapX*10,o.mapY*4.4]}function b(o,t,l=-28){const a=(o[0]+t[0])/2,s=(o[1]+t[1])/2+l;return`M ${o[0].toFixed(1)} ${o[1].toFixed(1)} Q ${a.toFixed(1)} ${s.toFixed(1)} ${t[0].toFixed(1)} ${t[1].toFixed(1)}`}function K(o){const t=r=>{const e=o.get(r);return e?D(e):[500,220]},l=t("n1"),a=t("n2"),s=t("n3"),p=t("lm1"),c=t("lm2"),n=t("lm3"),y=t("lm4"),g=t("p1"),$=t("p2"),i=t("p3"),u=t("p4"),f=`M ${l[0]} ${l[1]} C ${l[0]+95} ${l[1]-32}, ${a[0]-105} ${a[1]-10}, ${a[0]} ${a[1]} C ${a[0]+105} ${a[1]-10}, ${s[0]-95} ${s[1]-32}, ${s[0]} ${s[1]}`;return`
    <svg class="map-svg" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="oceanGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E0F4FF"/>
          <stop offset="52%" stop-color="#BAE6FD"/>
          <stop offset="100%" stop-color="#CCFBF1"/>
        </linearGradient>
        <linearGradient id="islandGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A7F3D0"/>
          <stop offset="52%" stop-color="#6EE7B7"/>
          <stop offset="100%" stop-color="#86EFAC"/>
        </linearGradient>
        <radialGradient id="lagoonGlowA" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55"/>
          <stop offset="70%" stop-color="#5EEAD4" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0"/>
        </radialGradient>
        <pattern id="mapGridA" width="50" height="44" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 44" fill="none" stroke="rgba(2, 132, 199, 0.08)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect width="1000" height="440" fill="url(#oceanGradA)"/>
      <rect width="1000" height="440" fill="url(#mapGridA)"/>
      <ellipse cx="500" cy="220" rx="468" ry="198" fill="url(#lagoonGlowA)"/>

      <!-- Outer lagoon wave halo -->
      <path d="M 68 226 C 60 120, 178 52, 365 46 C 562 40, 778 44, 892 108 C 964 154, 960 298, 886 350 C 772 418, 535 414, 340 408 C 162 402, 76 328, 68 226 Z"
        fill="rgba(56, 189, 248, 0.22)" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="7 7"/>

      <!-- Warm golden sandy shore rim -->
      <path d="M 86 226 C 78 130, 192 64, 370 58 C 562 52, 764 58, 874 120 C 940 160, 938 290, 868 338 C 760 400, 534 396, 344 390 C 174 384, 94 318, 86 226 Z"
        fill="#FEF3C7" stroke="#F59E0B" stroke-opacity="0.55" stroke-width="1.8"/>

      <!-- Lush emerald meadow mainland -->
      <path d="M 102 226 C 94 142, 204 78, 376 72 C 562 66, 752 72, 858 130 C 920 168, 918 282, 852 326 C 748 384, 532 380, 348 374 C 186 368, 110 310, 102 226 Z"
        fill="url(#islandGradA)" stroke="#10B981" stroke-width="2.2"/>

      <!-- Verdant elevation terrace & central sunlit ridge -->
      <path d="M 152 226 C 150 166, 244 124, 412 120 C 580 116, 736 126, 814 170 C 858 196, 856 262, 806 290 C 718 330, 520 334, 358 326 C 220 318, 154 282, 152 226 Z"
        fill="rgba(74, 222, 128, 0.35)" stroke="#059669" stroke-opacity="0.28" stroke-width="1.4"/>
      <path d="M 184 226 C 192 188, 324 176, 500 174 C 676 172, 804 192, 816 226 C 806 262, 668 278, 500 276 C 332 274, 194 262, 184 226 Z"
        fill="rgba(255, 255, 255, 0.32)" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.4" stroke-dasharray="5 6"/>

      <text x="26" y="422" fill="rgba(14, 116, 144, 0.68)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" letter-spacing="2">HK · 22°19'N 114°09'E // COMMANDER ISLAND</text>

      <!-- Route group: Free resource warm amber arcs -->
      <g class="route-group route-free">
        <path d="${b(p,l,-8)}" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b(c,a,-14)}" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b(n,a,-14)}" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b(y,s,-8)}" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6 5"/>
      </g>

      <!-- Route group: Content pillar ocean-blue branches -->
      <g class="route-group route-side">
        <path d="${b(g,l,10)}" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b($,a,14)}" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b(i,a,14)}" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="${b(u,s,10)}" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="6 5"/>
      </g>

      <!-- Route group: Core mainline rich emerald highway -->
      <g class="route-group route-main">
        <path d="${f}" fill="none" stroke="rgba(16, 185, 129, 0.34)" stroke-width="9" stroke-linecap="round"/>
        <path d="${f}" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </svg>
  `}function N(o){const t=n=>{const y=o.get(n);return y?D(y):[500,220]},l=t("c1"),a=t("c2"),s=t("c3"),p=t("c4"),c=`M ${l[0]} ${l[1]} C ${l[0]+65} ${l[1]+75}, ${a[0]-80} ${a[1]-5}, ${a[0]} ${a[1]} C ${a[0]+95} ${a[1]+5}, ${s[0]-90} ${s[1]+5}, ${s[0]} ${s[1]} C ${s[0]+60} ${s[1]-5}, ${p[0]-60} ${p[1]-75}, ${p[0]} ${p[1]}`;return`
    <svg class="map-svg" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="oceanGradB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#DBEAFE"/>
          <stop offset="50%" stop-color="#CCFBF1"/>
          <stop offset="100%" stop-color="#E0F2FE"/>
        </linearGradient>
        <linearGradient id="islandGradB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A7F3D0"/>
          <stop offset="52%" stop-color="#6EE7B7"/>
          <stop offset="100%" stop-color="#99F6E4"/>
        </linearGradient>
        <linearGradient id="corpHighway" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#16A34A"/>
          <stop offset="35%" stop-color="#D97706"/>
          <stop offset="70%" stop-color="#2563EB"/>
          <stop offset="100%" stop-color="#7C3AED"/>
        </linearGradient>
        <pattern id="mapGridB" width="50" height="44" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 44" fill="none" stroke="rgba(14, 116, 144, 0.08)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect width="1000" height="440" fill="url(#oceanGradB)"/>
      <rect width="1000" height="440" fill="url(#mapGridB)"/>

      <!-- Outer lagoon ripple & warm sandy shoreline -->
      <path d="M 76 172 C 76 86, 206 54, 345 70 C 460 84, 540 86, 650 66 C 796 44, 922 94, 928 202 C 936 324, 822 384, 662 376 C 550 370, 465 384, 355 384 C 178 384, 76 300, 76 172 Z"
        fill="rgba(56, 189, 248, 0.22)" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 7"/>
      <path d="M 96 174 C 98 102, 214 70, 348 86 C 462 98, 542 100, 650 82 C 782 62, 900 108, 906 204 C 912 310, 808 366, 658 358 C 546 352, 466 366, 358 366 C 192 366, 94 288, 96 174 Z"
        fill="#FEF3C7" stroke="#F59E0B" stroke-opacity="0.55" stroke-width="1.8"/>

      <!-- Corporate twin-lobe archipelago mainland -->
      <path d="M 114 176 C 116 112, 220 84, 348 98 C 462 110, 542 112, 650 94 C 776 74, 886 118, 892 204 C 898 302, 800 354, 658 346 C 546 340, 466 354, 358 354 C 200 354, 112 282, 114 176 Z"
        fill="url(#islandGradB)" stroke="#10B981" stroke-width="2.2"/>

      <!-- Soft localized color halos behind hubs -->
      <ellipse cx="${l[0]}" cy="${l[1]}" rx="120" ry="72" fill="rgba(22, 163, 74, 0.16)"/>
      <ellipse cx="${a[0]}" cy="${a[1]}" rx="125" ry="72" fill="rgba(245, 158, 11, 0.18)"/>
      <ellipse cx="${s[0]}" cy="${s[1]}" rx="120" ry="72" fill="rgba(37, 99, 235, 0.15)"/>
      <ellipse cx="${p[0]}" cy="${p[1]}" rx="120" ry="72" fill="rgba(124, 58, 237, 0.14)"/>

      <text x="26" y="422" fill="rgba(15, 118, 110, 0.68)" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" letter-spacing="2">SPARKDEMY.AI // ENTERPRISE TRANSFORMATION ARCHIPELAGO</text>

      <!-- Vibrant 4-color corporate highway connecting c1 -> c2 -> c3 -> c4 -->
      <path d="${c}" fill="none" stroke="rgba(255, 255, 255, 0.65)" stroke-width="9" stroke-linecap="round"/>
      <path d="${c}" fill="none" stroke="url(#corpHighway)" stroke-width="3.6" stroke-linecap="round"/>
    </svg>
  `}function O(o){return o.code.startsWith("MAIN ")?`M${o.code.slice(-2)}`:o.code.includes("支柱")?o.code.replace(" 支柱",""):o.code}function H(o){const{container:t,onSelectNode:l,onHoverNode:a}=o,s=new Map;x.forEach(i=>s.set(i.key,i));let p="A",c=new Set,n=null,y=[];function g(){const i=new Set;c.forEach(u=>{const f=s.get(u);f&&i.add(f.kind)}),t.dataset.activeKinds=Array.from(i).join(","),y.forEach(u=>{const f=u.dataset.key||"",r=c.size===0||c.has(f),e=n===f;u.classList.toggle("pin-active",r),u.classList.toggle("on",e)})}function $(i){p=i,t.dataset.island=i;const u=x.filter(e=>e.island===i&&e.kind!=="more"),f=i==="A"?K(s):N(s),r=u.map(e=>{const h=e.mapX<=22?"align-left":e.mapX>=78?"align-right":"",w=e.key==="lm1"||e.key==="lm3"?"pill-top":"pill-bottom",d=e.kind==="city"?`city-${e.key}`:"";return`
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
          </button>`}).join("");t.innerHTML=`<div class="map-board">${f}<div class="map-pins">${r}</div></div>`,y=Array.from(t.querySelectorAll(".map-pin")),y.forEach(e=>{const h=e.dataset.key||"",w=s.get(h);w&&(e.addEventListener("click",()=>l(w)),e.addEventListener("pointerenter",()=>{n=h,g(),a==null||a(h)}),e.addEventListener("pointerleave",()=>{n=null,g(),a==null||a(null)}),e.addEventListener("focus",()=>{n=h,g(),a==null||a(h)}),e.addEventListener("blur",()=>{n=null,g(),a==null||a(null)}))}),g()}return{setIsland(i){(p!==i||!t.firstElementChild)&&$(i)},setActiveKeys(i){c=new Set(i),g()},focusKey(i){n=i,g()},destroy(){t.innerHTML="",y=[]}}}function M(o){if(o.action==="about"){G();return}if(o.action==="lead"&&o.leadId){const t=R(o.leadId);if(t){T(t);return}}o.href&&(o.href.startsWith("http")?window.open(o.href,"_blank","noopener,noreferrer"):window.location.href=E(o.href))}function q(o){const t=S(o);if(!t)return"";const l=t.kind==="main"?`主線 · ${t.code}`:t.kind==="free"?`免費資源 · ${t.code}`:t.kind==="side"?`內容支柱 · ${t.code}`:t.kind==="city"?`企業島 · ${t.code}`:t.code,a=!!(t.href&&t.href.startsWith("http")),s=t.href?E(t.href):"#",p=a?' target="_blank" rel="noopener noreferrer"':"",c=t.leadId?` data-lead-id="${t.leadId}"`:"",n=t.action==="about"?" data-about":"";return`
    <a class="rc rc-kind-${t.kind}" data-key="${t.key}" href="${s}"${p}${c}${n}>
      <span class="rc-img"><img src="${E(t.img)}" alt="${t.title}" decoding="async" /></span>
      <span class="rc-body">
        <span class="rc-chip">${l}</span>
        <b class="rc-t">${t.title}</b>
        <span class="rc-q">${t.shortDesc}</span>
      </span>
    </a>`}function Z(){const o=document.getElementById("row-foot");if(!o)return;const t=k.socials.map(l=>`<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("");o.innerHTML=`
    <div class="row row-foot">
      <div class="rf-col">
        <b>Collaborate</b>
        <a href="mailto:${k.email}">${k.email}</a><br />
        <a href="${k.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ${k.whatsappDisplay}</a>
      </div>
      <div class="rf-col rf-wide">
        <b>${k.location}</b>
        <p>${k.mission}</p>
      </div>
      <div class="rf-col">
        <b>Follow</b>
        <span class="rf-links">${t}</span>
      </div>
      <div class="rf-legal">
        <span>${k.office}</span>
        <a href="${E("/resources/")}">免費資源</a>
        <a href="${E("/webinars/")}">直播場次</a>
        <a href="${E("/work/")}">自研產品</a>
        <a href="${E("/corporate/")}">Sparkdemy 企業轉型</a>
        <span>${k.copyright}</span>
      </div>
    </div>`}function j(o,t){o&&(t==="A"?o.innerHTML=`
      <span class="leg-item leg-free"><i aria-hidden="true"></i>免費資源</span>
      <span class="leg-item leg-main"><i aria-hidden="true"></i>核心主線</span>
      <span class="leg-item leg-side"><i aria-hidden="true"></i>內容支柱</span>
    `:o.innerHTML=`
      <span class="leg-item leg-city"><i aria-hidden="true"></i>Sparkdemy 企業島 4 大核心方案</span>
    `)}function L(){I(),Z();const o=document.getElementById("row-tabs"),t=document.getElementById("row-stack"),l=document.getElementById("map2d"),a=document.getElementById("map-legend"),s=document.getElementById("isle-switch");let p=location.hash==="#sparkdemy"?"B":"A",c=0,n=null;function y(r){t.querySelectorAll(".rc").forEach(e=>{e.classList.toggle("on",!!(r&&e.dataset.key===r))})}function g(r){const e=B[r];t.innerHTML=e.map((d,m)=>`<div class="row" data-row="${m}">${d.keys.map(q).join("")}</div>`).join("");const h=document.getElementById("row-foot");if(h!=null&&h.content.firstElementChild){const d=h.content.firstElementChild.cloneNode(!0);d.dataset.row=String(e.length),t.appendChild(d)}const w=e.length>1?e.map((d,m)=>`<button class="row-tab" type="button" data-row="${m}">${d.name}</button>`).join("")+`<button class="row-tab" type="button" data-row="${e.length}">聯絡與社媒</button><span class="row-hint">點選分區或直接點擊上方 2D 地圖地標</span>`:`<button class="row-tab" type="button" data-row="0">${e[0].name}</button><button class="row-tab" type="button" data-row="1">聯絡與社媒</button><span class="row-hint">Sparkdemy 企業方案入口</span>`;o.innerHTML=w,o.querySelectorAll(".row-tab").forEach(d=>{d.addEventListener("click",()=>{$(Number(d.dataset.row||"0"))})}),t.querySelectorAll(".rc").forEach(d=>{d.addEventListener("click",m=>{var F;const C=Number(((F=d.parentElement)==null?void 0:F.dataset.row)||"0");if(C!==c){m.preventDefault(),$(C);return}const v=d.dataset.key||"",A=S(v);A&&(A.action==="about"||A.action==="lead")&&(m.preventDefault(),M(A))}),d.addEventListener("pointerenter",()=>{d.parentElement&&Number(d.parentElement.dataset.row)===c&&(n==null||n.focusKey(d.dataset.key||null))}),d.addEventListener("pointerleave",()=>{n==null||n.focusKey(null)})}),$(0)}function $(r){const e=Array.from(t.children),h=Math.max(0,e.length-1);c=Math.max(0,Math.min(h,r));const w=parseFloat(getComputedStyle(document.querySelector(".row-view")||document.body).getPropertyValue("--row-h")||"258"),d=c*(w+12);t.style.transform=`translateY(-${d}px)`,e.forEach((C,v)=>{C.classList.toggle("dim",v===c+1),C.classList.toggle("gone",v<c||v>c+1)}),o.querySelectorAll(".row-tab").forEach(C=>{C.classList.toggle("on",Number(C.dataset.row)===c)});const m=B[p][c];n==null||n.setActiveKeys(m?m.keys:[])}function i(r){p=r,document.querySelectorAll(".hud-tabs .tab").forEach(e=>{e.classList.toggle("on",e.dataset.isl===r)}),s&&(s.textContent=r==="A"?"Sparkdemy 企業島 →":"← AI 指揮官島"),j(a,r),r==="B"?history.replaceState(null,"","#sparkdemy"):location.hash==="#sparkdemy"&&history.replaceState(null,"",location.pathname),n==null||n.setIsland(r),g(r)}document.querySelectorAll(".hud-tabs .tab").forEach(r=>{r.addEventListener("click",()=>{const e=r.dataset.isl||"A";i(e)})}),s==null||s.addEventListener("click",()=>{i(p==="A"?"B":"A")});let u=0;const f=document.getElementById("rows");f==null||f.addEventListener("wheel",r=>{if(Math.abs(r.deltaY)<=Math.abs(r.deltaX)||Math.abs(r.deltaY)<18)return;r.preventDefault();const e=performance.now();e-u<260||(u=e,$(c+(r.deltaY>0?1:-1)))},{passive:!1}),n=H({container:l,onSelectNode:M,onHoverNode:y}),i(p)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",L):L();
