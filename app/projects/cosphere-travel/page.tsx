import EmploymentCaseStudy, { type CaseStudySection } from '../../../components/case-study/EmploymentCaseStudy'

export default function CosphereTravelPage() {
  const sections: CaseStudySection[] = [
    {
      heading: '專案概覽 (Overview)',
      type: 'text',
      body: `
        <p>CoSphere 是一個專為獨立旅行者設計的旅伴配對平台，根據目的地、旅行日期、預算與個性契合度，幫助使用者找到合適的旅遊夥伴。</p>
        <p>本案例結合傳統 UX 研究與 AI 輔助研發，我同時擔任產品負責人、UI/UX 設計師與建構者，並使用 AI 結對編程工具進行開發。</p>
      `,
      images: [
        {
          src: '/images/portfolio/cosphere/cosphere-travel-detail.png',
          alt: 'CoSphere Travel Companion Matching Platform 專案細節截圖',
        },
      ],
    },
    {
      heading: '商業定義與靈感 (Problem Definition & Inspiration)',
      type: 'text',
      body: `
        <p>現代旅行者在尋找旅伴時常面臨以下挑戰：</p>
        <ul>
          <li>既有平台介面雜亂、難以使用</li>
          <li>缺乏信任機制</li>
          <li>難以快速找到符合旅遊風格、預算與行程的夥伴</li>
        </ul>
        <p>我的目標是打造一個輕量、具互動性的旅伴配對平台，運用 AI 協作快速完成原型化與上線。</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/problem.webp', alt: '現代旅行者尋找旅伴所面臨的挑戰' },
      ],
    },
    {
      heading: 'AI 輔助工作流程 (AI-assisted Workflow)',
      type: 'text',
      body: `
        <p>本案例中，我同時擔任產品設計師與 AI 協作者。我主導研究、設計與功能決策，AI 工具加速原型與程式開發。</p>
        <ul>
          <li><strong>研究與洞見：</strong>一半使用者訪談由 ChatGPT 模擬訪談完成，另一半由我親自進行，確保發現經過交叉驗證。</li>
          <li><strong>角色與旅程圖：</strong>我建立使用者角色與旅程地圖，Gemini 協助將其視覺化為結構化表格。</li>
          <li><strong>實作與程式碼：</strong>Claude Code 將我的功能流程與響應式佈局轉譯為可運作的前端程式碼，GPT 則負責安全性檢閱與驗證。</li>
          <li><strong>AI 生成元件：</strong>首頁、旅伴與行程卡片、探索頁面、收藏與使用者個人檔案等初始介面，皆由 AI 建構與編碼。</li>
        </ul>
        <p>我的貢獻：定義整體頁面結構與配對流程，微調 UI 元素（按鈕、卡片佈局、顏色），掌握使用者體驗，並篩選 AI 產出，保留重要內容並移除冗餘元素。</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ia1.webp', alt: 'AI 輔助工作流程：研究與定義階段' },
        { src: '/images/portfolio/cosphere/ia2.webp', alt: 'AI 輔助工作流程：設計與實作階段' },
      ],
    },
    {
      heading: '問題陳述 (Problem Statement)',
      type: 'text',
      body: `
        <p>旅行者難以找到合適的旅伴，因為旅遊風格、節奏與期待在出發前難以評估。即使匹配成功，行程規劃時因缺乏協作工具，旅程也可能中途破局。</p>
        <p>根據使用者訪談，此地圖記錄從最初動機、旅伴搜尋、行程規劃，到旅途中遇到的挑戰，每個階段的痛點。</p>
      `,
    },
    {
      heading: '使用者研究 (User Research)',
      type: 'text',
      body: `
        <p>為了在保持嚴謹性的同時快速推進，我結合 AI 輔助研究、次要研究與真實訪談：</p>
        <ul>
          <li>10 場 AI 模擬訪談與 10 場真實使用者訪談（參與者來自台灣與加拿大，並與真實使用者數據交叉驗證）</li>
          <li>競品分析（Bumble BFF、GAFFL、Couchsurfing）</li>
          <li>社群研究（Reddit r/solotravel、TripAdvisor 討論串）</li>
          <li>親和圖分析</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/research.webp', alt: '使用者研究：訪談、競品分析與親和圖' },
      ],
    },
    {
      heading: '洞見 1：信任落差 (Insight 1: The Trust Gap)',
      type: 'text',
      body: `
        <p>高達 70% 的使用者目前透過 Facebook 社群尋找旅伴，但對於詐騙與安全性感到高度不安。這些平台缺乏驗證機制，迫使用戶花費大量時間手動篩選資訊。</p>
        <p><strong>關鍵發現：</strong>信任與真實性是進入的主要障礙。使用者表示，若能保證安全，願意支付約每月 CAD 5–10 元。</p>
      `,
    },
    {
      heading: '洞見 2：夥伴關係，非約會 (Insight 2: Companionship, Not Dating)',
      type: 'text',
      body: `
        <p>85% 的參與者願意使用專屬的旅伴平台，但他們劃下明確界線：絕對不要「約會 App 的氛圍」。使用者強調，他們尋找的是分攤費用、提供安全感的旅伴，而非浪漫約會對象。</p>
        <p><strong>關鍵發現：</strong>UI/UX 必須嚴格與約會 App 區隔。設計應聚焦「旅程」，而非「外表」。</p>
      `,
    },
    {
      heading: '洞見 3：物流一致性驅動匹配 (Insight 3: Logistics Drive Compatibility)',
      type: 'text',
      body: `
        <p>在匹配標準方面，超過一半（55%）的使用者將「行程一致性」（目的地、日期、預算）評為比人格測試更重要。單純的共同興趣不足；具體的旅遊計畫才是獨立旅行者的核心連結。</p>
        <p><strong>關鍵發現：</strong>匹配應基於行程與旅遊風格，而非僅抽象的人格特質。</p>
      `,
    },
    {
      heading: '關鍵角色 (Key Personas)',
      type: 'text',
      body: `
        <p>本平台是雙邊市場，同時有主辦人（Host）與成員（Member）兩方。</p>
        <p><strong>角色 1：Alex（28 歲）– 旅程主辦人</strong></p>
        <ul>
          <li><strong>背景：</strong>軟體工程師，假期穩定，偏好組織良好的旅行。</li>
          <li><strong>性格：</strong>「高效規劃者」，討厭浪費時間與不確定性。</li>
          <li><strong>目標：</strong>找到能一起高效規劃行程的旅伴；夥伴預算與精力相近；避免在無效閒聊上浪費時間。</li>
          <li><strong>痛點：</strong>以往夥伴過於隨興，導致行程延誤；出發前爭論住宿細節。</li>
        </ul>
        <p><strong>角色 2：Bella（24 歲）– 旅程成員</strong></p>
        <ul>
          <li><strong>背景：</strong>剛畢業的行銷新鮮人，預算有限，渴望探索世界。</li>
          <li><strong>性格：</strong>「隨性冒險家」，樂於追隨，但重視安全與風格契合。</li>
          <li><strong>目標：</strong>加入已有初步規劃的行程；主辦人看起來可靠且易於溝通；旅行風格（如預算旅行、省錢旅行）清楚明確。</li>
          <li><strong>痛點：</strong>擔心加入「糟糕團體」或遇到控制欲強的主辦人；缺乏規劃信心，從頭開始太過耗盡精力。</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/persona1.webp', alt: '關鍵角色：Alex，旅程主辦人' },
        { src: '/images/portfolio/cosphere/persona2.webp', alt: '關鍵角色：Bella，旅程成員' },
      ],
    },
    {
      heading: '雙軌用戶旅程圖 (Dual User Journey Map)',
      type: 'images',
      images: [
        { src: '/images/portfolio/cosphere/journey.webp', alt: '雙軌使用者旅程地圖：主辦人與成員視角' },
      ],
    },
    {
      heading: '功能與架構 (Features & Architecture)',
      type: 'text',
      body: `
        <p><strong>產品核心：</strong>讓使用者快速找到合適旅伴，共同創造愉快的旅行體驗，連結「尋找朋友」與「規劃旅程」之間的差距。</p>
        <p>功能優先級框架：根據使用者價值、可行性與體驗影響，將功能分為三個層次：</p>
        <table>
          <thead>
            <tr><th>層次</th><th>重點</th><th>範例功能</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Core（核心：高價值與高可行性）</strong></td>
              <td>直接幫助使用者找到並連結旅伴的必要功能</td>
              <td>旅伴搜尋與配對、行程建立與共享行程、基礎訊息與邀請</td>
            </tr>
            <tr>
              <td><strong>Enhancement（增強：中等影響）</strong></td>
              <td>改善使用者體驗與參與度的功能</td>
              <td>旅遊風格人格測驗、收藏與推薦、行程更新與日誌貼文</td>
            </tr>
            <tr>
              <td><strong>Advanced / Nice-to-Have（進階：高體驗影響、較低可行性）</strong></td>
              <td>提升長期留存的愉悅功能</td>
              <td>AI 輔助行程建議、社群分享與社區動態、行為分析與信任指標</td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><strong>使用者價值：</strong>每項功能都必須幫助使用者更有效地找到旅伴或規劃旅程。</li>
          <li><strong>可行性：</strong>專注於 MVP 能夠技術實作的功能。</li>
          <li><strong>體驗影響：</strong>功能應該對整體旅行體驗產生有意義的改善。</li>
        </ul>
      `,
      images: [
        { src: '/images/portfolio/cosphere/features.webp', alt: '功能與架構：產品核心與功能分層' },
      ],
    },
    {
      heading: '功能優先級 (P0/P1/P2) (Feature Prioritization)',
      type: 'text',
      body: `
        <p>根據使用者價值、可行性與體驗影響，功能分為 P0（必備）、P1（增強）、P2（後續）三個等級，用以決定開發順序與資源投入。</p>
      `,
    },
    {
      heading: '設計與迭代 (Design & Iteration)',
      type: 'text',
      body: `
        <p>根據研究洞見（洞見 #3 與 #4），我進行了三輪主要設計迭代，逐步優化配對體驗與介面易用性。</p>
      `,
    },
    {
      heading: '迭代 1：人格卡片 (Iteration 1 – Personality Cards)',
      type: 'text',
      body: `
        <p><strong>Before：</strong>純文字描述，使用者難以快速歸類自己的旅遊風格。</p>
        <p><strong>After：</strong>根據問卷回答生成卡片，以視覺效果加上一句標語與關鍵字標籤，呈現使用者的旅遊風格。</p>
        <p><strong>結果：</strong>90% 的使用者能在 5 秒內找到符合自己旅遊風格的卡片。</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui1.webp', alt: '迭代 1：人格卡片介面' },
      ],
    },
    {
      heading: '迭代 2：匹配介面 (Iteration 2 – Matching Interface)',
      type: 'text',
      body: `
        <p><strong>Before：</strong>清單式相似度百分比（風格 75%、預算 60%），不夠直覺。</p>
        <p><strong>After：</strong>以雷達圖視覺化風格、預算、時間、節奏四維度的相容度。</p>
        <p><strong>結果：</strong>使用者理解「為何匹配」的程度從 60% 提升至 87%。</p>
      `,
      images: [
        { src: '/images/portfolio/cosphere/ui2.webp', alt: '迭代 2：匹配介面與相容度雷達圖' },
      ],
    },
    {
      heading: '迭代 3：留言區 (Iteration 3 – Comment Area)',
      type: 'text',
      body: `
        <p><strong>Before：</strong>留言功能缺乏指引，使用者不知如何開始互動。</p>
        <p><strong>After：</strong>引入留言區，促進使用者溝通；規劃未來推出共享待辦清單，協作規劃行程。</p>
        <p><strong>結果：</strong>減少使用者對互動的焦慮，並提供溝通的基礎管道。</p>
      `,
    },
    {
      heading: '回顧與下一步 (Reflection & Next Steps)',
      type: 'text',
      body: `
        <p><strong>AI 是加速器，而非靈丹妙藥：</strong>AI 加速了研究與開發，但以人為中心的洞見與共情力依然關鍵。</p>
        <p><strong>信任機制應盡早設計：</strong>初版 MVP 省略了評價/評論功能（P1），後續發現這對使用者邁出第一步至關重要。</p>
      `,
    },
    {
      heading: '後續規劃 / 計畫增強功能 (Next Steps / Planned Enhancements)',
      type: 'text',
      body: `
        <ul>
          <li><strong>P1（增強）：</strong>評價功能與信任指標——建立信任，為 MVP 後的關鍵功能。</li>
          <li><strong>P1（增強）：</strong>旅行日誌——提升使用者參與度。</li>
          <li><strong>P1（增強）：</strong>匹配後互動（聊天）——完成體驗迴圈。</li>
          <li><strong>P1（增強）：</strong>AI 生成的旅遊靈感牆——啟發創意與共同創作。</li>
          <li><strong>P1（增強）：</strong>群組協作與共享待辦清單——支持共同規劃行程。</li>
        </ul>
      `,
    },
    {
      heading: '關鍵啟發 (Key Take away)',
      type: 'text',
      body: `
        <p>本案例讓我深刻理解，在現代產品開發中，設計師的價值遠不止「創造完美視覺」，在於平衡 AI 效率與人文關懷之間的關係。</p>
      `,
    },
  ]

  return (
    <main>
      <EmploymentCaseStudy
        duration="期間：4 個月 (Duration: 4 Months)"
        sections={sections}
      />
    </main>
  )
}
