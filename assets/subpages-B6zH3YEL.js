import{c as $,C as t,w as d,S as r,d as b,e as v,f as g,W as o,a as m,L}from"./dialogs-Bx_ijpfX.js";function u(i){const l=L.map((c,s)=>`
    <article class="panel-card" id="${c.id}">
      <div class="card-media">
        <img src="${d(`/images/cards/lm-0${s+1}.svg`)}" alt="${c.title}" />
      </div>
      <span class="code">${c.code} · 免費實戰資源</span>
      <h3>${c.title}</h3>
      <p>${c.description}</p>
      <ul class="bullet-list">
        ${c.highlights.map(n=>`<li>${n}</li>`).join("")}
      </ul>
      <div class="card-foot">
        <button type="button" class="btn-primary" data-lead-id="${c.id}">留 Email 免費領取</button>
        <a class="btn-ghost" href="${d("/webinars/")}">配合 12 月實戰直播 →</a>
      </div>
    </article>`).join("");i.innerHTML=`
    <header class="page-hero">
      <span class="page-eyebrow">FREE RESOURCES // LM-01 TO LM-04</span>
      <h1>免費實戰資源庫</h1>
      <p>專為忙碌的老闆、部門主管及一人公司決策者設計——不用從零摸索，只需留下電郵，即可領取可直接複製的工作流範本、紅線核對表與香港實測工具清單。</p>
    </header>

    <section aria-label="4 大免費實戰包">
      <div class="grid-2">${l}</div>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>指揮官核心設計原則</h2>
        <span>HUMAN-IN-THE-LOOP</span>
      </div>
      <div class="grid-3">
        <article class="panel-card">
          <span class="code">PRINCIPLE 01</span>
          <h3>人先於工具</h3>
          <p>先釐清業務目標、人手瓶頸與責任邊界，再去決定邊一步適合交給 AI，不為追逐新 App 而增加團隊混亂。</p>
        </article>
        <article class="panel-card">
          <span class="code">PRINCIPLE 02</span>
          <h3>方法大於提示詞</h3>
          <p>一次性問答只能帶來靈感；真正省成本的是將公司資料、固定步驟與輸出格式寫成可重複執行的工作 SOP。</p>
        </article>
        <article class="panel-card">
          <span class="code">PRINCIPLE 03</span>
          <h3>先批後做（Human Approval）</h3>
          <p>對外發訊、報價承諾、入數與權限變更一律保留人工審批閘門，確保可控、安全與可追溯。</p>
        </article>
      </div>
    </section>`}function E(i){const l=new Map;o.forEach(a=>{l.set(a.id,{id:a.id,code:a.monthLabel,title:`${a.dateLabel}｜${a.title}`,subtitle:`${a.timeLabel} · ${a.format}`,description:`${a.audienceNote}。留下 Email 即可預留席位及接收開播／場地通知；完成登記後亦可即時在 WhatsApp 確認。`,highlights:a.takeaways,externalUrl:a.externalUrl,whatsappPrefill:a.whatsappPrefill})});const c=o.filter(a=>a.monthLabel.startsWith("12 月")),s=o.filter(a=>a.monthLabel.startsWith("1 月")),n=a=>`
    <article class="panel-card" id="${a.id}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <span class="code">${a.monthLabel}</span>
        <span class="badge ${a.isPaidSparkdemy?"accent":""}">${a.format}</span>
      </div>
      <h3>${a.dateLabel} · ${a.timeLabel}</h3>
      <p><strong style="color:var(--ink);">${a.title}</strong><br />${a.audienceNote}</p>
      <ul class="bullet-list">
        ${a.takeaways.map(e=>`<li>${e}</li>`).join("")}
      </ul>
      <div class="card-foot">
        <button type="button" class="btn-primary" data-webinar-id="${a.id}">
          ${a.isPaidSparkdemy?"留 Email 預先留位／查詢":"留 Email 免費留位"}
        </button>
      </div>
    </article>`;i.innerHTML=`
    <header class="page-hero">
      <span class="page-eyebrow">LIVE WORKSHOPS // DEC 2026 – JAN 2027</span>
      <h1>免費實戰直播與線下 Seminar 時間表</h1>
      <p>2026 年 12 月至 2027 年 1 月合共 7 場實戰場次（刻意避開聖誕與元旦假期）。個人 IP 主場專注免費實戰分享與演示；進階付費深潛場及企業導入由 Sparkdemy 承接。</p>
    </header>

    <section>
      <div class="sec-head">
        <h2>2026 年 12 月已拍板場次（4 場）</h2>
        <span>ONLINE + LINKHUB OFFLINE</span>
      </div>
      <div class="grid-2">${c.map(n).join("")}</div>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>2027 年 1 月開年衝刺場次（3 場）</h2>
        <span>Q1 KICKOFF + DEEP DIVE</span>
      </div>
      <div class="grid-3">${s.map(n).join("")}</div>
    </section>`,i.querySelectorAll("[data-webinar-id]").forEach(a=>{a.addEventListener("click",()=>{const e=l.get(a.dataset.webinarId||"");e&&m(e)})})}function I(i){const l=g.map((s,n)=>`
    <article class="panel-card" id="${s.id}">
      <div class="card-media">
        <img src="${d(`/images/cards/pillar-${n+1}.svg`)}" alt="${s.title}" />
      </div>
      <span class="code">CONTENT PILLAR · ${s.code}</span>
      <h3>${s.code}｜${s.title}</h3>
      <p>${s.summary}</p>
      <ul class="bullet-list">
        ${s.topics.map(a=>`<li>${a}</li>`).join("")}
      </ul>
      <div class="card-foot">
        <button type="button" class="btn-primary" data-lead-id="${s.leadId}">${s.leadLabel}</button>
      </div>
    </article>`).join(""),c=r.socials.map(s=>`
    <a class="panel-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
      <span class="code">${s.label.toUpperCase()}</span>
      <h3>${s.handle}</h3>
      <p>${s.note}</p>
      <div class="card-foot">
        <span class="badge">立即追蹤 →</span>
      </div>
    </a>`).join("");i.innerHTML=`
    <header class="page-hero">
      <span class="page-eyebrow">CONTENT PILLARS // BILLY.AI.HK</span>
      <h1>4 大實戰內容支柱與官方頻道</h1>
      <p>不講空泛概念，只圍繞決策者最關心的兩件事：「點樣用 AI 幫公司慳成本／賺更多錢」以及「點樣避開真實運作風險」。每週穩定於 YouTube、Instagram、Facebook 及 LinkedIn 同步更新。</p>
    </header>

    <section>
      <div class="sec-head">
        <h2>4 大核心內容支柱（P1 – P4）</h2>
        <span>YOUTUBE / IG / FB / LINKEDIN</span>
      </div>
      <div class="grid-2">${l}</div>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>追蹤 Billy.AI.hk 官方頻道</h2>
        <span>4 CHANNELS</span>
      </div>
      <div class="grid-4">${c}</div>
    </section>`}function A(i){const l=b.map(s=>`
    <article class="panel-card">
      <div class="card-media">
        <img src="${d(s.image)}" alt="${s.name} 介面展示" />
      </div>
      <span class="code">${s.tag}</span>
      <h3>${s.name}</h3>
      <p>${s.summary}</p>
      <div class="card-foot">
        <a class="btn-primary" href="${s.url}" target="_blank" rel="noopener noreferrer">了解產品 →</a>
      </div>
    </article>`).join(""),c=v.map((s,n)=>`
    <article class="panel-card">
      <span class="code">WORKFLOW 0${n+1}</span>
      <h3>${s.dept}</h3>
      <p>${s.desc}</p>
    </article>`).join("");i.innerHTML=`
    <header class="page-hero">
      <span class="page-eyebrow">PORTFOLIO // SELF-DEVELOPED AI PRODUCTS & WORKFLOWS</span>
      <h1>自研 AI 產品與跨部門應用示範</h1>
      <p>由 Billy Cheung 帶領 Sparkdemy 團隊研發之實戰 AI 產品與跨部門示範方案，把真實業務痛點封裝成團隊即學即用的穩定流程。</p>
    </header>

    <section>
      <div class="sec-head">
        <h2>Sparkdemy 自研 AI 產品作品集</h2>
        <span>3 LIVE PRODUCTS</span>
      </div>
      <div class="grid-3">${l}</div>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>6 大跨部門 AI 應用示範場景</h2>
        <span>SOP + HUMAN APPROVAL</span>
      </div>
      <div class="grid-3">${c}</div>
    </section>`}function T(i){const l=t.services.map(e=>`
    <article class="panel-card" id="${e.id}">
      <span class="code">${e.code}</span>
      <h3>${e.title}</h3>
      <p>${e.body}</p>
    </article>`).join(""),c=t.sbiMatrix.map(e=>`
    <article class="panel-card">
      <span class="code">STEP ${e.step}</span>
      <h3>${e.name}</h3>
      <p>${e.detail}</p>
    </article>`).join(""),s=t.trainingModules.map(e=>`
    <article class="panel-card">
      <span class="code">MODULE ${e.code}</span>
      <h3>${e.title}</h3>
      <ul class="bullet-list">
        ${e.items.map(p=>`<li>${p}</li>`).join("")}
      </ul>
    </article>`).join(""),n=t.speakingPhotos.map(e=>`
    <div class="photo-tile">
      <img src="${d(e.src)}" alt="${e.alt}" decoding="async" />
    </div>`).join(""),a=t.governance.map(e=>`<li>${e}</li>`).join("");i.innerHTML=`
    <header class="page-hero">
      <span class="page-eyebrow">SPARKDEMY // AI TRANSFORMATION & TRAINING</span>
      <h1>${t.coreThesis}：<br />企業 AI 商業轉型與實戰培訓</h1>
      <p>個人 IP（Billy.AI.hk）負責公開教學與免費實戰資源；所有企業級 AI SOP 顧問、WhatsApp AI 同事部署、付費深潛培訓與定制系統開發，均由旗下香港 AI 團隊 <strong>Sparkdemy（星火新商業）</strong> 正式承接。</p>
    </header>

    <section>
      <div class="grid-2">
        ${t.pillars.map((e,p)=>`
          <article class="panel-card">
            <span class="code">THESIS 0${p+1}</span>
            <h3>${e.title}</h3>
            <p>${e.body}</p>
          </article>`).join("")}
      </div>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>三大企業核心服務</h2>
        <span>AGENT MANAGEMENT SYSTEM</span>
      </div>
      <div class="grid-3">${l}</div>
    </section>

    <section class="sec-block" id="sbi-framework">
      <div class="sec-head">
        <h2>星火 SBI Matrix™ 四步落地框架</h2>
        <span>2–4 WEEKS PILOT</span>
      </div>
      <div class="grid-4">${c}</div>
      <article class="panel-card" style="margin-top:18px;">
        <span class="code">GOVERNANCE & CONTROLS</span>
        <h3>企業導入四大治理原則</h3>
        <ul class="bullet-list">${a}</ul>
      </article>
    </section>

    <section class="sec-block">
      <div class="sec-head">
        <h2>主講 AI 課程、工作坊與機構內訓</h2>
        <span>HKMA · HKTDC · HKPC 合作講師</span>
      </div>
      <div class="grid-2">${s}</div>
      <div class="photo-strip" style="margin-top:20px;">${n}</div>
    </section>

    <section class="sec-block">
      <article class="panel-card" style="padding:28px;">
        <span class="code">CONTACT SPARKDEMY</span>
        <h3>預約 15 分鐘企業 AI 流程診斷</h3>
        <p>歡迎告訴我們你公司目前最耗時重複的部門流程，Sparkdemy 會先分析適合作為第一個 Prototype 的工序及預計落地方式。</p>
        <div class="card-foot">
          <a class="btn-primary" href="${r.sparkdemyUrl}" target="_blank" rel="noopener noreferrer">前往 Sparkdemy 官網 →</a>
          <a class="btn-ghost" href="mailto:${r.email}">電郵 ${r.email}</a>
          <a class="btn-ghost" href="${r.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ${r.whatsappDisplay}</a>
        </div>
      </article>
    </section>`}function h(){const i=document.getElementById("app");if(!i)return;const l=document.body.dataset.page||"";switch($({resources:"/resources/",webinars:"/webinars/",pillars:"/pillars/",work:"/work/",corporate:"/corporate/"}[l]||"/"),l){case"resources":u(i);break;case"webinars":E(i);break;case"pillars":I(i);break;case"work":A(i);break;case"corporate":T(i);break}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",h):h();
