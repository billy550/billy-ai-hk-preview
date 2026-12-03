(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))l(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const b of s.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&l(b)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();function m(e){if(!e||/^(https?:|mailto:|tel:|#)/.test(e))return e;const t="/billy-ai-hk-preview/",i=t.endsWith("/")?t:`${t}/`;if(i!=="/"&&e.startsWith(i))return e;const l=e.replace(/^\/+/,"");return`${i}${l}`}const n={brand:"Billy.AI.hk",tagline:"研究如何高效運用 AI 去賺錢及達成商業目標",mission:"以目標為本指揮 AI 落地：幫老闆、管理層及一人公司決策者，由「自己學用」升級到「指揮 AI 團隊為公司創造實際回報」。",location:"Hong Kong / GBA",email:"billy@sparkdemy.ai",whatsappDisplay:"+852 9340 4362",whatsappUrl:"https://wa.me/85293404362",sparkdemyUrl:"https://www.sparkdemy.ai",office:"九龍荔枝角永康街 29–33 號兆威工業大廈 1 樓 101 室",copyright:"© 2026 Billy.AI.hk · Billy Cheung",credentials:["Sparkdemy（星火新商業）創辦人及營運總監","企業 AI 商業升級轉型顧問","香港新媒體及跨境電商協會 副會長","HKMA · HKTDC · HKPC 合作講師","2024 首期首位非中國大陸籍小紅書官方認證導師"],socials:[{id:"instagram",label:"Instagram",handle:"@billy.ai.hk",url:"https://www.instagram.com/billy.ai.hk/",note:"每日視覺圖文懶人包與置頂資源關鍵字入口"},{id:"youtube",label:"YouTube",handle:"AI商業應用Lab (香港)",url:"https://www.youtube.com/@AI-LabHK",note:"完整實機教學、真人拆解與香港 AI 工具實測母艦"},{id:"facebook",label:"Facebook",handle:"Billy Cheung AI商業應用Lab",url:"https://www.facebook.com/profile.php?id=61562757150616",note:"香港企業老闆商業書面語深度分享與實戰精華"},{id:"linkedin",label:"LinkedIn",handle:"Billy Cheung",url:"https://www.linkedin.com/in/billy-cheung-49a9462/",note:"B2B 高管交流、AI 治理觀點與企業培訓聯絡"}]},E=[{id:"lm-01",code:"LM-01",title:"LM-01 開局包｜個人 AI Agent 開局實戰包",subtitle:"唔寫幾百行 Code，用一個資料夾建立第一個主動做事的 AI 助手",description:"收錄可直接複製的 AGENTS.md 結構範本、每日晨間簡報指令、會前一頁簡報 SOP，以及單據整理最小閉環做法，適合忙碌的老闆及個人決策者即日上手。",highlights:["AGENTS.md 角色與權限邊界標準範本","晨間簡報＋會前一頁簡報常設提示詞","由「問答」升級到「交辦任務」的三步驗收法"],externalUrl:"",whatsappPrefill:"你好 Billy，我想領取【LM-01 開局包｜個人 AI Agent 開局實戰包】。"},{id:"lm-02",code:"LM-02",title:"LM-02 避坑手冊｜AI 玩家避坑與先批後做紅線手冊",subtitle:"公開對外先批後做、最小權限原則與真實翻車事故對照清單",description:"整理企業與個人導入 AI Agent 最常出事的 5 個高風險位置：對外自動發訊、財務資料外洩、誤改密碼與配額失控，協助決策者先設安全網再放手自動化。",highlights:["對外電郵／WhatsApp「草稿→人批→發送」閘門清單","讀取 vs 寫入 vs 不可逆操作三級權限矩陣","避免 AI 助手被棄養的 3 個落地檢核點"],externalUrl:"",whatsappPrefill:"你好 Billy，我想領取【LM-02 避坑手冊｜AI 玩家避坑與先批後做紅線手冊】。"},{id:"lm-03",code:"LM-03",title:"LM-03 工具選型表｜香港免 VPN AI 工具實測與配額表",subtitle:"比較主流 AI Agent 在香港網絡下的可用性、成本與真實交貨能力",description:"以香港真實網絡與商業環境為基準，橫向實測主流 AI Agent 與個人助理方案，講清楚哪些工具免 VPN 即開即用、哪些場景易爆配額，避免買錯工具浪費時間。",highlights:["香港可用性與付款門檻實測總覽","多 Bot 過度分工的 Token 成本與配額陷阱拆解","按「個人／一人公司／中小企團隊」對號選型"],externalUrl:"",whatsappPrefill:"你好 Billy，我想領取【LM-03 工具選型表｜香港免 VPN AI 工具實測與配額表】。"},{id:"lm-04",code:"LM-04",title:"LM-04 團隊與第二大腦｜個人到團隊與知識庫藍圖",subtitle:"7 日建立「帶得走的第二大腦知識庫」，過渡至 1 總管＋窄專責 AI 團隊",description:"解決「教極 AI 都唔記得你點做嘢」的核心問題：拆解如何把公司規則、語氣樣本與常用資料整理成不綁定單一平台的知識庫，並有序擴展成專責 AI 團隊。",highlights:["可攜式資料夾與標籤結構（不受單一工具鎖死）","「1 總管＋窄專責助手」分工原則，避免愈用愈亂","由個人日常助理延伸至部門 AI SOP 試點路線圖"],externalUrl:"",whatsappPrefill:"你好 Billy，我想領取【LM-04 團隊與第二大腦｜個人到團隊與知識庫藍圖】。"}],X=[{id:"webinar-2026-12-10",monthLabel:"12 月｜場次 01",dateLabel:"2026-12-10（四）",timeLabel:"20:00 – 21:15 HKT",title:"AI 應用指揮官實戰直播 #1（平日放工後場）",format:"線上免費直播",audienceNote:"適合香港企業老闆、主管及一人公司決策者",takeaways:["現場示範「不寫 Code」交辦個人 AI Agent 完成日常工作流","用 3 條判斷準則找出公司最值得第一個自動化的工序","建立「先批後做」人工審批關口，避免對外錯發風險"],externalUrl:"",whatsappPrefill:"你好 Billy，我想預約 2026-12-10（四）20:00 的免費線上實戰直播。"},{id:"seminar-2026-12-17",monthLabel:"12 月｜場次 02",dateLabel:"2026-12-17（四）",timeLabel:"實體場｜LinkHub",title:"LinkHub 線下實戰 Seminar｜由個人助手到企業落地",format:"線下實戰 Seminar",audienceNote:"面對面流程診斷、現場 Demo 與痛點交流",takeaways:["即場示範真實商業場景（報價、跟單、單據核對）運作細節","帶走《AI 工作流程機會盤點表》現場對照自身業務","直接與 Billy 交流團隊導入與第二大腦搭建疑問"],externalUrl:"",whatsappPrefill:"你好 Billy，我想報名 2026-12-17（四）LinkHub 線下實戰 Seminar。"},{id:"webinar-2026-12-19",monthLabel:"12 月｜場次 03",dateLabel:"2026-12-19（六）",timeLabel:"14:00 – 16:00 HKT",title:"週末下午 2 小時深講實戰場（Webinar #2）",format:"線上免費直播",audienceNote:"適合平日需加班應酬、想週末靜心拆解整套方法之決策者",takeaways:["完整拆解由 1 隻個人 AI 助手過渡到「1 總管＋專責團隊」","實測香港可用 AI 工具成本、配額與避坑紅線","預留充裕現場 Q&A 時間逐題拆解行業應用"],externalUrl:"",whatsappPrefill:"你好 Billy，我想預約 2026-12-19（六）14:00 的週末深講實戰直播。"},{id:"webinar-2026-12-28",monthLabel:"12 月｜場次 04",dateLabel:"2026-12-28（一）",timeLabel:"20:00 – 21:15 HKT",title:"跨年壓軸實戰直播（Webinar #3）",format:"線上免費直播",audienceNote:"搶先規劃 2027 Q1 個人與團隊 AI 落地路線圖",takeaways:["盤點 2026 年尾最有效慳成本與開源的 4 大 AI 場景","示範 7 日啟動「帶得走的第二大腦知識庫」","優先鎖定 2027 年 1 月工作坊與深入實操席位"],externalUrl:"",whatsappPrefill:"你好 Billy，我想預約 2026-12-28（一）20:00 的跨年壓軸實戰直播。"},{id:"webinar-2027-01-14",monthLabel:"1 月｜場次 05",dateLabel:"2027-01-14（四）",timeLabel:"時段依 12 月實測定案",title:"2027 開年免費實戰直播｜企業案例與成本控制",format:"線上免費直播",audienceNote:"開年重整團隊 SOP 與人機分工架構",takeaways:["拆解「先慳成本，再開新收入」雙軌落地順序","部門高重複工序如何於 2–4 週建立首個 Prototype","真實工具配額控制與安全權限檢核示範"],externalUrl:"",whatsappPrefill:"你好 Billy，我想留名預約 2027-01-14 的開年實戰直播。"},{id:"seminar-2027-01-21",monthLabel:"1 月｜場次 06",dateLabel:"2027-01-21（四）",timeLabel:"實體場｜LinkHub",title:"1 月 LinkHub 線下實戰 Seminar｜多 Agent 分工實演",format:"線下實戰 Seminar",audienceNote:"農曆新年前最後一場實體深入示範與交流",takeaways:["現場示範銷售、財務、客服三線 AI 同事協作流程","針對來賓業務即場評估第一個 AI 試點方向","銜接 Sparkdemy 企業 SOP 顧問與深潛培訓"],externalUrl:"",whatsappPrefill:"你好 Billy，我想報名 2027-01-21 LinkHub 線下實戰 Seminar。"},{id:"webinar-2027-01-28",monthLabel:"1 月｜場次 07",dateLabel:"2027-01-28（四）",timeLabel:"Sparkdemy 專場",title:"Sparkdemy 付費深潛場｜AI 團隊與企業系統落地",format:"Sparkdemy 付費深潛場",audienceNote:"由 Sparkdemy 承接收費，適合準備系統化導入的個人與企業團隊",takeaways:["手把手拆解「1 總管＋窄專責」AI 團隊設計與第二大腦結構","深度示範 WhatsApp AI 同事接通 CRM、電郵及會計系統","附完整實戰工作手冊與後續工具／企業轉型諮詢銜接"],isPaidSparkdemy:!0,externalUrl:"",whatsappPrefill:"你好 Billy，我想了解 2027-01-28 Sparkdemy 付費深潛場的詳情及報名安排。"}],T=[{id:"p1",code:"P1",title:"個人 AI Agent 實戰",leadId:"lm-01",leadLabel:"配對免費資源：LM-01 開局包",summary:"教忙碌的老闆、經理與一人公司決策者，不用寫複雜程式碼，用結構化指令把晨間簡報、會前備料、單據歸檔等日常重複工序交給 AI 執行。",topics:["唔使寫幾百行 Code！用一個資料夾整出你第一個個人 AI Agent","第一日：從晨間簡報開始，把第一件重複工作交給個人 AI 助理","第二日：會前一頁簡報，用常設指示把會議準備交給 AI 助理","由零開始 5 步砌出「執單據＋多幣種開支」Agent：先試跑後封裝"]},{id:"p2",code:"P2",title:"AI 團隊與第二大腦",leadId:"lm-04",leadLabel:"配對免費資源：LM-04 團隊與第二大腦",summary:"拆解為何「只用一個萬能聊天視窗」會愈用愈亂，示範如何從個人助手過渡至「1 總管＋窄專責」AI 團隊，以及如何建立不被工具綁死的公司知識庫。",topics:["點解教極 AI 都唔記得你點做嘢？7 日起出「帶得走的第二大腦知識庫」","公開「一人 AI 團隊」分工邏輯：為何「一人一窄職責」先唔會愈用愈亂","WhatsApp AI 同事：點樣將報價、跟客與行政寫成團隊用得上的標準 SOP","星火 SBI Matrix™ 四步法：2–4 週完成首個部門試點"]},{id:"p3",code:"P3",title:"AI 玩家避坑指南",leadId:"lm-02",leadLabel:"配對免費資源：LM-02 避坑手冊",summary:"有判斷力的決策者需要的不是「AI 萬能」的口號，而是敢講真實限制與翻車案例的把關指南：權限分層、資料安全、人工審批與投資回報判斷。",topics:["AI Agent 幫客戶做事最易出事的 5 個位，老闆點樣把關？","中小企導入 AI 失敗的 3 個常見原因：點解工具買齊都無人用？","對外訊息、改密碼與財務資料：必須堅持「先批後做」的理由","判斷邊件工序值得自動化：先算人手時間與錯漏成本，唔好盲追新 App"]},{id:"p4",code:"P4",title:"香港 AI 工具實測",leadId:"lm-03",leadLabel:"配對免費資源：LM-03 工具選型表",summary:"立足香港與大灣區真實工作環境，實測各款主流 AI Agent 的免 VPN 可用性、收費模式、配額消耗及實際穩定度，用實證幫你慳下試錯時間。",topics:["開 20 隻 Bot 一日爆額？實測個人 AI Agent 成本、配額同過度分工陷阱","香港用戶實測：邊款 AI Agent 免 VPN 開箱即用、邊款仍有地區限制？","用同一組商務任務橫向比較主流個人 AI 助手的真實交付表現","搬網站、翻查舊檔、批次處理表格：AI Agent 的真實能力邊界"]}],z=[{name:"Bookkeep4u",url:"https://bookkeep4u.com",tag:"自研 AI 產品 · 財務與單據",image:"/images/prod-bookkeep4u.png",summary:"AI 收據辨識與 Excel 匯出工具——上傳單據自動擷取日期、商戶及金額，按自訂欄位順序匯出乾淨整齊的 Excel，大幅減少人手逐張入數時間與錯漏。"},{name:"tlive",url:"https://tlive.ai",tag:"自研 AI 產品 · 商務活動",image:"/images/prod-tlive.png",summary:"商務活動即時翻譯與字幕系統——電腦收音後，現場或線上參加者只需掃描 QR 碼即可用手機直看即時字幕或聽取語音翻譯，支援實體與混合型活動。"},{name:"PullOff",url:"https://www.sparkdemy.ai/work/",tag:"自研 AI 產品 · 零售視覺",image:"/images/prod-pulloff.png",summary:"AI 虛擬試穿與造型預覽作品——將個人相片配合服裝圖即時預覽穿搭效果，並支援快速生成及分享預覽圖片，展示零售電商場景下的生成式 AI 落地能力。"}],_=[{dept:"銷售與報價（Sales）",desc:"電郵自動讀單填表（貿易／布料報價工作流）、提案初稿整理、未回覆商機提醒。"},{dept:"財務與記帳（Accounting）",desc:"單據拍照入數、異常差額標記、月結對數防漏行核對、Excel 及損益表初稿。"},{dept:"行政與人事（Admin / HR）",desc:"文件自動歸檔命名、WhatsApp 群組重點摘要、履歷初步篩選及人事表格預填。"},{dept:"市場與內容（Marketing）",desc:"品牌一致性圖文排版、電商推廣橫額、多平台文案改寫與發佈前人工審批流程。"},{dept:"客服與營運（CS & Ops）",desc:"24 小時初步接待、餐飲訂座及查詢引導、常見問題解答與高風險查詢人工分流。"},{dept:"傳統行業系統示範（Engineering）",desc:"工程與外勤管理示範：手機接單、前線拍照回報進度、考勤紀錄及派工清單匯出。"}],K={coreThesis:"先慳成本，再開新收入",pillars:[{title:"降本增利｜減少重複消耗與人手依賴",body:"將報價、覆客、對數及行政文件處理寫成標準化 AI SOP，實現 24 小時初步接待與資料留存，讓現有同事把時間留給高價值客戶與判斷工作。"},{title:"專業 AI 化｜發展企業第二收入曲線",body:"結合公司原有行業知識與經驗，配合 AI 交付能力，將傳統專業服務封裝成反應更快、可複製擴展的新收入產品或增值服務。"}],services:[{id:"aas",code:"SERVICE 01",title:"Agent as a Service（WhatsApp AI 同事）",body:"讓 AI 同事直接加入日常工作節奏，接通網站、CRM、電郵及 QuickBooks、Xero、Google、Microsoft 365、Notion 等系統，同事在群組一句說話即可交代工作並收回草稿。"},{id:"sbi",code:"SERVICE 02",title:"AI SOP 顧問與系統落地",body:"鎖定公司最高耗時、重複度最高的核心工序，於 2–4 週內建立首個真實可用的 Prototype，驗證實際減省時間與穩定度後，再按部門逐步擴展。"},{id:"training",code:"SERVICE 03",title:"企業 AI 實戰培訓（講座 × 部門工作坊）",body:"由管理層思維定調到部門現場實操，兼顧個人商業 IP 及員工達人（KOS）實戰培訓，確保團隊唔止聽得明，返到公司真係肯用、用得順。"}],sbiMatrix:[{step:"01",name:"Diagnose 診斷痛點",detail:"盤點高重複、高耗時、最影響人手效率與客戶體驗的日常工序。"},{step:"02",name:"Design 設計流程",detail:"將公司原有規則、例外情況與品牌語氣寫成標準化 AI SOP。"},{step:"03",name:"Train 培訓團隊",detail:"釐清人機分工界線，設定必須由人拍板的審批閘門。"},{step:"04",name:"Implement 落地執行",detail:"部署上線運行、全程留痕可追溯，並持續按回饋優化。"}],governance:["對外發訊與承諾一律先經人工批准（先批後做）","部門與群組權限嚴格分層，敏感資料不越權讀取","每步執行全程留痕，管理層可隨時追蹤用量與結果","輸出無縫寫回公司慣用的 Excel 或原有業務系統"],trainingModules:[{code:"01",title:"企業 AI 商業轉型（管理層 · 研討會）",items:["AI 商業升級轉型：降本增利與第二收入曲線","中小企 AI Agent 研討會：由「問問題」到「AI Agent 代替人手操作系統」","傳統行業 AI 創新價值與客製化系統重塑"]},{code:"02",title:"部門 AI 工作流與 SOP（團隊實操）",items:["打造企業專屬 AI 助理團隊（銷售／財務／HR／客服）","WhatsApp AI 同事：聯動網站、CRM 與電郵實戰","星火 SBI Matrix™ 四步法：2–4 週部門試點導入"]},{code:"03",title:"AI 營銷與商業增長（增長 · 新媒體）",items:["AI 高效內容製作與零售、餐飲品牌種草實戰","AI 客戶跟進、智能客服分流及電商轉化優化"]},{code:"04",title:"機構及企業度身內訓（商會 · 內訓）",items:["按行業痛點設計：趨勢啟發 → 流程診斷 → 現場實操","兼備個人商業 IP 及員工達人（KOS）實戰培訓"]}],speakingPhotos:[{src:"/images/speak-01-seminar.png",alt:"Billy Cheung AI 實戰研討會主講現場"},{src:"/images/speak-02-hkpc.png",alt:"Billy Cheung 受邀機構工作坊主講"},{src:"/images/speak-03-hktdc.png",alt:"Billy Cheung 商貿展覽及數碼增長分享"},{src:"/images/speak-04-forum.png",alt:"Billy Cheung 行業論壇對談現場"}]},$=[{key:"n1",island:"A",kind:"main",code:"MAIN 01",title:"免費實戰直播",shortDesc:"12 月–1 月線上 Webinar & LinkHub 線下場次",img:"/images/cards/main-webinar.svg",href:"/webinars/",mapX:21,mapY:46,x:-7.2,z:.3,monument:"beacon"},{key:"n2",island:"A",kind:"main",code:"MAIN 02",title:"個人 AI Agent 入門",shortDesc:"不寫 Code 搭出第一個主動幫你交貨的個人助手",img:"/images/cards/main-agent.svg",href:"/resources/",mapX:50,mapY:56,x:0,z:-.3,monument:"monolith"},{key:"n3",island:"A",kind:"main",code:"MAIN 03",title:"AI 團隊與第二大腦",shortDesc:"升級「1 總管＋窄專責」與帶得走的知識庫系統",img:"/images/cards/main-team.svg",href:"/corporate/#training",mapX:79,mapY:46,x:7.2,z:.3,monument:"citadel"},{key:"lm1",island:"A",kind:"free",code:"LM-01",title:"開局包",shortDesc:"AGENTS.md · 晨間簡報 · 會前 Brief 實戰指令包",img:"/images/cards/lm-01.svg",action:"lead",leadId:"lm-01",mapX:20,mapY:16,x:-8.4,z:-3.8,linkTo:[-7.2,.3],monument:"tablet"},{key:"lm2",island:"A",kind:"free",code:"LM-02",title:"避坑手冊",shortDesc:"最小權限 · 先批後做 · 5 大翻車紅線對照清單",img:"/images/cards/lm-02.svg",action:"lead",leadId:"lm-02",mapX:34,mapY:26,x:-2.8,z:-4.6,linkTo:[0,-.3],monument:"tablet"},{key:"lm3",island:"A",kind:"free",code:"LM-03",title:"工具選型表",shortDesc:"香港免 VPN 實測 · 真實配額與成本選型矩陣",img:"/images/cards/lm-03.svg",action:"lead",leadId:"lm-03",mapX:70,mapY:16,x:2.8,z:-4.6,linkTo:[0,-.3],monument:"tablet"},{key:"lm4",island:"A",kind:"free",code:"LM-04",title:"團隊與第二大腦",shortDesc:"7 日搭建可攜知識庫 · 一人團隊分工藍圖",img:"/images/cards/lm-04.svg",action:"lead",leadId:"lm-04",mapX:82,mapY:26,x:8.4,z:-3.8,linkTo:[7.2,.3],monument:"tablet"},{key:"p1",island:"A",kind:"side",code:"P1 支柱",title:"個人 AI Agent 實戰",shortDesc:"每日場景示範：晨間簡報、會前備料、單據整理",img:"/images/cards/pillar-1.svg",href:"/pillars/#p1",mapX:20,mapY:72,x:-8.4,z:4,linkTo:[-7.2,.3],monument:"pillar"},{key:"p2",island:"A",kind:"side",code:"P2 支柱",title:"AI 團隊與第二大腦",shortDesc:"由單兵助理走向多助手分工與知識沉澱",img:"/images/cards/pillar-2.svg",href:"/pillars/#p2",mapX:34,mapY:84,x:-2.8,z:4.8,linkTo:[0,-.3],monument:"pillar"},{key:"p3",island:"A",kind:"side",code:"P3 支柱",title:"AI 玩家避坑指南",shortDesc:"先批後做紅線、越權事故拆解與決策判斷",img:"/images/cards/pillar-3.svg",href:"/pillars/#p3",mapX:72,mapY:72,x:2.8,z:4.8,linkTo:[0,-.3],monument:"pillar"},{key:"p4",island:"A",kind:"side",code:"P4 支柱",title:"香港 AI 工具實測",shortDesc:"香港實測可用性、配額成本與工具橫向比較",img:"/images/cards/pillar-4.svg",href:"/pillars/#p4",mapX:82,mapY:84,x:8.4,z:4,linkTo:[7.2,.3],monument:"pillar"},{key:"mAbout",island:"A",kind:"more",code:"PROFILE",title:"關於 Billy Cheung",shortDesc:"20+ 年商貿實戰 · AI 應用指揮官定位與完整故事",img:"/images/billy-portrait.png",action:"about",mapX:20,mapY:53,x:-7.2,z:.3,monument:"beacon"},{key:"mWork",island:"A",kind:"more",code:"PRODUCTS",title:"自研 AI 產品與行業示範",shortDesc:"Bookkeep4u · tlive · PullOff 與 6 大部門示範",img:"/images/prod-bookkeep4u.png",href:"/work/",mapX:50,mapY:49,x:0,z:-.3,monument:"monolith"},{key:"mYouTube",island:"A",kind:"more",code:"YOUTUBE",title:"YouTube 實戰片庫",shortDesc:"AI商業應用Lab (香港)｜每週真人教學與深度拆解",img:"/images/cards/more-youtube.svg",href:"https://www.youtube.com/@AI-LabHK",mapX:80,mapY:53,x:7.2,z:.3,monument:"citadel"},{key:"mCorporate",island:"A",kind:"more",code:"SPARKDEMY",title:"Sparkdemy 企業 AI 轉型",shortDesc:"WhatsApp AI 同事 · AI SOP 顧問 · 企業實戰培訓",img:"/images/cards/corp-sbi.svg",href:"/corporate/",mapX:80,mapY:53,x:7.2,z:.3,monument:"citadel"},{key:"c1",island:"B",kind:"city",code:"AaaS",title:"WhatsApp AI 同事",shortDesc:"接通 CRM、電郵與會計系統，群組一句說話交辦工作",img:"/images/cards/corp-wa.svg",href:"/corporate/#aas",mapX:18,mapY:26,x:-8.4,z:-1.6,monument:"bridge"},{key:"c2",island:"B",kind:"city",code:"SBI MATRIX",title:"AI SOP 顧問落地",shortDesc:"星火四步法：2–4 週建立首個部門可用 Prototype",img:"/images/cards/corp-sbi.svg",href:"/corporate/#sbi",mapX:38,mapY:66,x:-2.8,z:2.2,monument:"quad"},{key:"c3",island:"B",kind:"city",code:"WORK",title:"自研 AI 產品作品集",shortDesc:"Bookkeep4u · tlive · PullOff ＋ 6 大跨部門示範",img:"/images/prod-tlive.png",href:"/work/",mapX:66,mapY:40,x:2.8,z:-2,monument:"prism"},{key:"c4",island:"B",kind:"city",code:"TRAINING",title:"企業實戰培訓",shortDesc:"管理層思維講座 × 部門實操工作坊 × 機構度身內訓",img:"/images/speak-02-hkpc.png",href:"/corporate/#training",mapX:82,mapY:76,x:8.4,z:1.6,monument:"studio"}],F={A:[{name:"免費開局路徑",keys:["lm1","lm2","lm3","lm4"],fit:!0},{name:"實戰課程主線",keys:["n1","n2","n3"],fit:!0},{name:"4 大內容支柱",keys:["p1","p2","p3","p4"],fit:!0},{name:"更多入口",keys:["mAbout","mWork","mYouTube","mCorporate"],fit:!0}],B:[{name:"企業 AI 服務路徑",keys:["c1","c2","c3","c4"],fit:!0}]};function V(e){return $.find(t=>t.key===e)}function C(e){return E.find(t=>t.id===e)}let v=!1,M=null,o=null,k,P=null;const I=new WeakSet,y=new WeakSet,p=new WeakMap;function L(e){"closedBy"in HTMLDialogElement.prototype||e.addEventListener("click",t=>{if(t.target!==e)return;const i=e.getBoundingClientRect();i.top<=t.clientY&&t.clientY<=i.top+i.height&&i.left<=t.clientX&&t.clientX<=i.left+i.width||e.close()})}function D(){return o||(o=document.createElement("div"),o.setAttribute("aria-live","polite"),o.className="visually-hidden",document.body.append(o),o)}function w(e,t){const i=e.dataset.error;if(!i)return;const l=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter(a=>a&&a!==i);t&&l.push(i),l.length?e.setAttribute("aria-describedby",l.join(" ")):e.removeAttribute("aria-describedby")}function S(e){const t=e.cloneNode(!0);return t.querySelectorAll('[aria-hidden="true"]').forEach(i=>i.remove()),t.querySelectorAll('[role="img"][aria-label]').forEach(i=>i.replaceWith(`${i.getAttribute("aria-label")}: `)),(t.textContent||"").replace(/\s+/g," ").trim()}function N(e){var s;const t=e.dataset.error;if(!t)return;const i=document.getElementById(t);if(!i)return;const l=(s=e.labels)!=null&&s[0]?`${S(e.labels[0])}: `:"",a=D();window.clearTimeout(k),a.textContent="",P=e,k=window.setTimeout(()=>{a.textContent=l+S(i)},500)}function O(e){return CSS.supports("selector(:user-invalid)")?e.matches(":user-invalid"):e.classList.contains("user-invalid-fallback")}function u(e,t=!1){if(!(e instanceof HTMLInputElement))return;O(e)?(t&&!y.has(e)&&(N(e),y.add(e)),e.setAttribute("aria-invalid","true"),w(e,!0),I.add(e)):(I.has(e)||e.getAttribute("aria-invalid")!=="true")&&(e.setAttribute("aria-invalid","false"),w(e,!1),I.delete(e),y.delete(e),P===e&&o&&(window.clearTimeout(k),o.textContent=""))}function H(e,t){const i=CSS.supports("selector(:user-invalid)");if(t.setAttribute("aria-invalid","false"),i)e.addEventListener("blur",l=>u(l.target,!0),!0),e.addEventListener("input",l=>{const a=l.target;a.hasAttribute("aria-invalid")&&u(a)}),e.addEventListener("invalid",l=>{y.add(l.target),u(l.target)},!0);else{const l=()=>{const a=t.validity.valid;t.classList.toggle("user-invalid-fallback",!a),t.classList.toggle("user-valid-fallback",a),u(t,!a)};e.addEventListener("blur",a=>{if(a.target!==t)return;const s=p.get(t)||{hasInteracted:!1,hasBlurred:!1};s.hasBlurred=!0,p.set(t,s),s.hasInteracted&&l()},!0),e.addEventListener("input",a=>{if(a.target!==t)return;const s=p.get(t)||{hasInteracted:!1,hasBlurred:!1};s.hasInteracted=!0,p.set(t,s),s.hasBlurred&&l()}),e.addEventListener("invalid",a=>{a.target===t&&(p.set(t,{hasInteracted:!0,hasBlurred:!0}),l())},!0)}e.addEventListener("reset",()=>{p.delete(t),t.classList.remove("user-invalid-fallback","user-valid-fallback"),window.setTimeout(()=>u(t))},!0)}function W(){const e=n.credentials.map(l=>`<li>${l}</li>`).join(""),t=T.map(l=>`
    <div class="abt-pill-card">
      <span class="code">${l.code}</span>
      <h4>${l.title}</h4>
      <p>${l.summary}</p>
    </div>`).join(""),i=n.socials.map(l=>`<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}（${l.handle}）</a>`).join("");return`
  <dialog class="abt" id="about" closedby="any" aria-labelledby="abt-title">
    <div class="abt-in">
      <button class="abt-x" type="button" data-about-close aria-label="關閉介紹視窗">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
      </button>
      <header class="abt-head">
        <img class="abt-photo" src="${m("/images/billy-avatar.png")}" alt="Billy Cheung 張傳湧頭像" width="120" height="120" />
        <div class="abt-intro">
          <h2 id="abt-title">Hi！我是 Billy Cheung（張傳湧）</h2>
          <p>AI 應用指揮官 · Sparkdemy（星火新商業）創辦人及營運總監<br />20+ 年國際商貿及電商增長實戰，曾協助 300+ 品牌開拓市場</p>
          <p class="abt-strong">${n.tagline}</p>
        </div>
      </header>

      <ul class="abt-lines">
        <li><b>個人 IP｜${n.brand}</b>聚焦實戰經驗、省人手與賺錢達標方法，提供免費實戰包（LM-01 至 LM-04）及免費直播教學。</li>
        <li><b>星火 SBI Matrix™</b>「人先、方法大於工具、先批後做」——AI 主導重複執行，人類保留核心判斷與審批權。</li>
        <li><b>企業落地｜Sparkdemy</b>以 Agent Management System 與 WhatsApp AI 同事幫企業「先慳成本，再開新收入」。</li>
      </ul>

      <div class="abt-cards">
        <a class="abt-card" href="${m("/resources/")}">
          <b>免費實戰資源庫（LM-01 至 LM-04）</b>
          <span>不需繁瑣設定，帶走 AGENTS.md 開局包、避坑手冊、香港免 VPN 工具選型表與第二大腦知識庫藍圖。</span>
          <em>查看免費資源 →</em>
        </a>
        <a class="abt-card" href="${m("/corporate/")}">
          <b>Sparkdemy 企業 AI 轉型與培訓</b>
          <span>為企業建立 Agent Management System、2–4 週 AI SOP Prototype 落地，以及管理層與部門實戰內訓。</span>
          <em>查看企業方案 →</em>
        </a>
      </div>

      <div class="abt-story">
        <h3>對決策者而言，AI 不應只是多一個聊天視窗</h3>
        <p>在商界實戰 20 多年，我見過太多企業與創辦人買齊工具、學完零散 Prompt，卻始終無法減省行政人手或加速成交。原因很簡單：企業營運需要的是固定資料、固定步驟、可預測輸出與人工審批關口，而不是每次從白紙開始。</p>
        <p>因此，我將多年操盤生意的指揮思維延伸至 AI 應用，定位為「AI 應用指揮官」——協助有學習意願與決策權的老闆、主管與一人公司，從「自己試用」升級到「指揮 AI 團隊為公司創造實際回報」。</p>

        <div class="abt-pillars-grid">${t}</div>

        <ul class="abt-creds">${e}</ul>
      </div>

      <footer class="abt-foot">
        <div class="abt-row">
          <a href="mailto:${n.email}">${n.email}</a>
          <a href="${n.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ${n.whatsappDisplay}</a>
          ${i}
        </div>
        <div class="abt-row abt-legal">
          <span>${n.location}</span>
          <span>${n.office}</span>
          <span>${n.copyright}</span>
        </div>
      </footer>
    </div>
  </dialog>`}function U(){return`
  <dialog class="lead-dlg" id="lead-modal" closedby="any" aria-labelledby="lead-title">
    <div class="lead-in">
      <button class="abt-x" type="button" data-lead-close aria-label="關閉領取視窗">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>
      </button>
      <span class="lead-eyebrow" id="lead-code">LM-01</span>
      <h2 id="lead-title">領取免費實戰資源</h2>
      <p class="lead-sub" id="lead-sub"></p>
      <ul class="lead-highlights" id="lead-highlights"></ul>

      <form id="lead-form" novalidate>
        <div class="lead-field">
          <label for="lead-email">電郵地址（只需填寫 Email 即可）</label>
          <span id="lead-email-hint" class="lead-hint">格式例子：name@company.com，提交後會立即記錄並顯示獲取提示。</span>
          <input
            type="email"
            id="lead-email"
            name="email"
            required
            autocomplete="email"
            placeholder="you@example.com"
            aria-describedby="lead-email-hint"
            data-error="lead-email-error"
            aria-invalid="false"
          />
          <div id="lead-email-error" class="lead-error">
            <span role="img" aria-label="錯誤">⚠️</span> 請輸入有效的電郵地址，例如 name@company.com。
          </div>
        </div>
        <div class="lead-actions">
          <button class="btn-primary" type="submit" id="lead-submit">登記 Email 領取</button>
          <a class="btn-ghost" id="lead-wa-fallback" href="${n.whatsappUrl}" target="_blank" rel="noopener noreferrer">改用 WhatsApp 聯絡</a>
        </div>
        <p class="lead-note">只作發送所選免費資源及實戰直播通知，絕不發送垃圾訊息。</p>
      </form>

      <div class="lead-success" id="lead-success" hidden>
        <h3>已登記成功</h3>
        <p id="lead-success-msg"></p>
        <div class="lead-actions">
          <a class="btn-primary" id="lead-success-wa" href="${n.whatsappUrl}" target="_blank" rel="noopener noreferrer">即時 WhatsApp Billy 加速收取</a>
          <button class="btn-ghost" type="button" data-lead-close>完成並關閉</button>
        </div>
      </div>
    </div>
  </dialog>`}function Y(){if(v)return;v=!0;const e=document.createElement("div");e.innerHTML=W()+U(),document.body.append(...Array.from(e.children));const t=document.getElementById("about"),i=document.getElementById("lead-modal");L(t),L(i),t.querySelectorAll("[data-about-close]").forEach(r=>{r.addEventListener("click",()=>t.close())}),t.addEventListener("close",()=>{location.hash==="#about"&&history.replaceState(null,"",location.pathname+location.search)}),i.querySelectorAll("[data-lead-close]").forEach(r=>{r.addEventListener("click",()=>i.close())});const l=document.getElementById("lead-form"),a=document.getElementById("lead-email"),s=document.getElementById("lead-submit"),b=document.getElementById("lead-success"),x=document.getElementById("lead-success-msg");H(l,a),l.addEventListener("submit",async r=>{if(r.preventDefault(),!a.checkValidity()){a.classList.add("user-invalid-fallback"),u(a,!0),a.focus();return}const g=a.value.trim(),d=M||E[0];s.disabled=!0,s.textContent="提交中…";const h=()=>{try{const c=JSON.parse(localStorage.getItem("billy_ai_hk_leads")||"[]");c.push({email:g,targetId:d.id,targetTitle:d.title,createdAt:new Date().toISOString()}),localStorage.setItem("billy_ai_hk_leads",JSON.stringify(c))}catch{}},f=location.hostname.endsWith(".github.io");try{if(f)h();else{const c=await fetch(m("/api/leads"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:g,targetId:d.id,targetTitle:d.title,sourcePath:location.pathname})});if(!c.ok){const A=await c.json().catch(()=>({}));throw new Error(A.error||"提交未能完成")}}}catch{h()}finally{s.disabled=!1,s.textContent="登記 Email 領取"}l.hidden=!0,b.hidden=!1,x.textContent=`已為 ${g} 登記「${d.title}」。資源包與直播連結將發送至你的電郵；如需即時領取或查詢，亦可直接點擊下方按鈕於 WhatsApp 聯絡。`}),document.addEventListener("click",r=>{var h,f;if((h=r.target)==null?void 0:h.closest("[data-about]")){r.preventDefault(),B();return}const d=(f=r.target)==null?void 0:f.closest("[data-lead-id]");if(d){r.preventDefault();const c=d.dataset.leadId||"lm-01",A=C(c);A&&R(A)}}),location.hash==="#about"&&B()}function B(){const e=document.getElementById("about");e&&!e.open&&e.showModal()}function R(e){if(e.externalUrl){window.open(e.externalUrl,"_blank","noopener,noreferrer");return}M=e;const t=document.getElementById("lead-modal"),i=document.getElementById("lead-form"),l=document.getElementById("lead-success");document.getElementById("lead-code").textContent=e.code,document.getElementById("lead-title").textContent=e.title,document.getElementById("lead-sub").textContent=e.description,document.getElementById("lead-highlights").innerHTML=e.highlights.map(s=>`<li>${s}</li>`).join("");const a=`${n.whatsappUrl}?text=${encodeURIComponent(e.whatsappPrefill)}`;document.getElementById("lead-wa-fallback").href=a,document.getElementById("lead-success-wa").href=a,i.reset(),i.hidden=!1,l.hidden=!0,t.open||t.showModal()}function j(e){Y();const t=document.getElementById("sub-nav");if(t){const l=[{href:"/",label:"3D 路徑首頁"},{href:"/resources/",label:"免費資源"},{href:"/webinars/",label:"直播場次"},{href:"/pillars/",label:"內容支柱"},{href:"/work/",label:"自研產品"},{href:"/corporate/",label:"企業轉型"}];t.innerHTML=`
      <header class="sub-nav">
        <div class="sub-nav-in">
          <a class="sub-brand" href="${m("/")}">
            <img src="${m("/favicon.svg")}" alt="" width="28" height="28" />
            <span>${n.brand}</span>
          </a>
          <nav class="sub-links" aria-label="主導覽">
            ${l.map(a=>`<a href="${m(a.href)}" class="${a.href===e?"on":""}">${a.label}</a>`).join("")}
            <button type="button" data-about>關於 Billy</button>
          </nav>
        </div>
      </header>`}const i=document.getElementById("sub-footer");if(i){const l=n.socials.map(a=>`<a href="${a.url}" target="_blank" rel="noopener noreferrer">${a.label}</a>`).join("");i.innerHTML=`
      <footer class="sub-footer">
        <div class="sub-footer-in">
          <div class="row-foot" style="display:flex;">
            <div class="rf-col">
              <b>Collaborate</b>
              <a href="mailto:${n.email}">${n.email}</a><br />
              <a href="${n.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ${n.whatsappDisplay}</a>
            </div>
            <div class="rf-col rf-wide">
              <b>${n.location}</b>
              <p>${n.mission}</p>
            </div>
            <div class="rf-col">
              <b>Follow</b>
              <span class="rf-links">${l}</span>
            </div>
            <div class="rf-legal">
              <span>${n.office}</span>
              <span>企業服務：<a href="${n.sparkdemyUrl}" target="_blank" rel="noopener noreferrer">Sparkdemy 星火新商業</a></span>
              <span>${n.copyright}</span>
            </div>
          </div>
        </div>
      </footer>`}}export{K as C,F as D,E as L,$ as N,n as S,X as W,C as a,R as b,j as c,z as d,_ as e,T as f,V as g,Y as m,B as o,m as w};
