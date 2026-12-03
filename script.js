const TASKS = [
  {
    id: "rd",
    badge: "과학기술·R&D",
    title: "국가 연구개발(R&D) 총괄 및 기초연구",
    summary:
      "국가 연구개발 예산을 전략적으로 배분·조정하고, 대학과 출연연의 기초·원천연구 역량을 강화합니다.",
    initiatives: [
      "국가전략기술(반도체·이차전지·양자·첨단바이오 등) 집중 투자",
      "연구자 중심의 창의적·도전적 기초연구 지원 확대",
      "산·학·연 협력 및 연구성과의 기술사업화·창업 연계"
    ],
    benefit: "미래 먹거리 산업 창출과 연구 현장의 자율성·안정성 강화"
  },
  {
    id: "ai",
    badge: "AI·디지털",
    title: "인공지능(AI) 및 디지털 전환 가속",
    summary:
      "초거대 AI, 데이터, 클라우드 등 핵심 디지털 기술을 육성하고 산업과 공공 전반의 AI 활용을 확산합니다.",
    initiatives: [
      "AI 컴퓨팅 인프라 확충 및 국산 AI 반도체·클라우드 지원",
      "중소·벤처기업 및 제조·의료·교육 분야 AI 도입 지원",
      "안전하고 신뢰할 수 있는 AI 윤리·신뢰성 기준 마련"
    ],
    benefit: "국민 누구나 편리하게 누리는 AI 일상화와 기업 생산성 향상"
  },
  {
    id: "ict",
    badge: "통신·네트워크",
    title: "초고속 통신망 고도화 및 가계통신비 완화",
    summary:
      "5G·6G 차세대 네트워크와 위성통신 인프라를 구축하고, 합리적인 통신 요금 선택권을 확대합니다.",
    initiatives: [
      "5G 전국망 품질 고도화 및 차세대 6G 핵심기술 선제 확보",
      "중저가 요금제 다양화 및 알뜰폰 경쟁력 강화",
      "농어촌·도서벽지 초고속 인터넷 및 공공 와이파이 확대"
    ],
    benefit: "어디서나 끊김 없는 초연결 환경과 국민 통신비 부담 경감"
  },
  {
    id: "security",
    badge: "사이버 보안",
    title: "국가 사이버 보안 및 디지털 안전망 구축",
    summary:
      "지능화되는 사이버 위협으로부터 국가 기반시설과 국민의 일상, 기업의 디지털 자산을 보호합니다.",
    initiatives: [
      "보이스피싱·스미싱·랜섬웨어 등 민생 침해 사이버 범죄 대응",
      "중소기업 보안 취약점 점검 및 정보보호 지원",
      "제로트러스트 등 차세대 보안 기술 및 화이트해커 인재 양성"
    ],
    benefit: "안심하고 이용할 수 있는 안전한 디지털 생활 환경 조성"
  },
  {
    id: "future",
    badge: "우주·미래기술",
    title: "우주항공 및 미래 원천기술 육성",
    summary:
      "발사체·위성 등 우주개발 역량을 고도화하고 양자컴퓨팅·첨단바이오 등 미래 핵심 기술을 선도합니다.",
    initiatives: [
      "차세대 발사체 및 위성 활용 서비스 생태계 확대",
      "양자컴퓨팅·양자암호통신·양자센서 핵심기술 확보",
      "합성생물학·디지털 바이오 등 첨단바이오 연구 지원"
    ],
    benefit: "글로벌 기술 패권 경쟁력 확보와 신산업 기회 창출"
  },
  {
    id: "talent",
    badge: "인재·과학문화",
    title: "과학기술·디지털 인재 양성 및 과학문화 확산",
    summary:
      "미래를 이끌 이공계·디지털 핵심 인재를 길러내고, 전 국민이 과학을 쉽게 접하는 문화를 만듭니다.",
    initiatives: [
      "이공계 석·박사 연구장학금 및 신진연구자 정착 지원",
      "소프트웨어(SW)·AI 중심대학 및 실전형 디지털 인재 교육",
      "국립과학관 체험 프로그램 및 전 국민 디지털 배움터 운영"
    ],
    benefit: "청년 연구자의 성장 기반 마련과 전 세대 디지털 포용 실현"
  }
];

const POLICIES = {
  rd: {
    title: "선도형 국가 R&D 시스템 전환",
    description:
      "추격형 연구에서 벗어나 세계 최초·최고를 지향하는 도전적 연구개발 체계를 구축하고, 국가전략기술에 투자를 집중합니다.",
    bullets: [
      "12대 국가전략기술 중심의 임무지향형 R&D 추진",
      "연구 행정 부담 완화로 연구자가 연구에 몰입하는 환경 조성",
      "글로벌 공동연구 및 국제 협력 네트워크 대폭 확대"
    ],
    metrics: [
      { value: "12대 전략기술", label: "국가 미래 성장을 이끌 핵심 기술 분야 집중 육성" },
      { value: "기초연구 강화", label: "대학·신진연구자의 창의적 연구 지속 지원" }
    ]
  },
  ai: {
    title: "대한민국 AI·디지털 혁신 전략",
    description:
      "AI 기술 경쟁력을 높이는 동시에 모든 국민과 기업이 AI 혜택을 고르게 누릴 수 있도록 인프라와 제도를 정비합니다.",
    bullets: [
      "AI 컴퓨팅 자원 및 고성능 데이터 기반 확충",
      "전 산업·공공 분야 AI 융합 프로젝트 추진",
      "디지털 격차 해소를 위한 전 국민 AI 활용 교육 확대"
    ],
    metrics: [
      { value: "AI 일상화", label: "의료·돌봄·교육·행정 등 국민 체감 서비스 확산" },
      { value: "클라우드·SaaS", label: "국내 소프트웨어 기업의 글로벌 경쟁력 강화" }
    ]
  },
  ict: {
    title: "국민 체감 통신 서비스 및 네트워크 혁신",
    description:
      "통신 시장의 건전한 경쟁을 촉진해 가계통신비 부담을 낮추고, 차세대 6G·위성통신 시대를 선제적으로 준비합니다.",
    bullets: [
      "이용자 패턴에 맞는 다양한 중저가 요금제 및 단말 선택권 확대",
      "지하철·농어촌 등 음영지역 통신 품질 개선",
      "초고속·저지연 차세대 네트워크 핵심 원천기술 확보"
    ],
    metrics: [
      { value: "요금 선택권 확대", label: "합리적 통신비로 가계 부담 완화" },
      { value: "6G 선도", label: "차세대 통신 표준 및 핵심 부품 기술 개발" }
    ]
  },
  security: {
    title: "국민 안심 사이버 보안 체계",
    description:
      "일상 속 스미싱·보이스피싱부터 기업 랜섬웨어까지, 예방-탐지-대응의 전 주기 사이버 안전망을 강화합니다.",
    bullets: [
      "악성 앱·스미싱 문자 탐지 및 차단 시스템 고도화",
      "118 사이버민원센터를 통한 신속한 피해 상담·대응",
      "중소기업 대상 정보보호 컨설팅 및 보안 솔루션 지원"
    ],
    metrics: [
      { value: "118 민원센터", label: "사이버 침해·개인정보·스미싱 상담 창구 운영" },
      { value: "사전 예방", label: "취약점 점검 및 국민 대상 보안 수칙 안내" }
    ]
  }
};

const NEWS = [
  {
    category: "digital",
    categoryLabel: "AI·디지털",
    title: "국민 생활 속 AI 활용 확산을 위한 디지털 배움터 프로그램 확대",
    summary: "시니어·소상공인 등 누구나 AI와 키오스크를 쉽게 배울 수 있도록 맞춤형 교육을 강화합니다.",
    date: "2026.11.28"
  },
  {
    category: "science",
    categoryLabel: "과학기술",
    title: "국가전략기술 기초·원천연구 신규 과제 공모 안내",
    summary: "양자·첨단바이오·차세대 반도체 분야의 도전적 연구과제 지원 절차가 시작되었습니다.",
    date: "2026.11.21"
  },
  {
    category: "ict",
    categoryLabel: "통신·보안",
    title: "연말연시 스미싱·보이스피싱 주의 및 차단 수칙 안내",
    summary: "택배·지원금 사칭 문자에 대한 주의와 스마트폰 보안 점검 방법을 안내합니다.",
    date: "2026.11.15"
  },
  {
    category: "science",
    categoryLabel: "과학기술",
    title: "국립과학관 겨울방학 특별 과학체험 프로그램 운영",
    summary: "어린이와 청소년이 우주·로봇·AI를 직접 체험할 수 있는 전시와 교육이 진행됩니다.",
    date: "2026.11.08"
  }
];

const FAQS = [
  {
    q: "국가 R&D 과제 공모 정보는 어디에서 확인할 수 있나요?",
    a: "국가연구개발사업 통합공고 및 범부처통합연구지원시스템(IRIS)을 통해 과학기술정보통신부 및 관계 부처의 R&D 과제 공고와 신청 절차를 확인하실 수 있습니다."
  },
  {
    q: "스미싱 문자나 해킹 의심 피해는 어디에 신고하나요?",
    a: "국번 없이 118(사이버민원센터)로 전화하거나 한국인터넷진흥원(KISA) 보호나라 누리집을 통해 악성 앱·스미싱 점검 및 침해사고 상담을 받으실 수 있습니다."
  },
  {
    q: "가계통신비 절감이나 취약계층 요금 감면은 어떻게 신청하나요?",
    a: "가입하신 이동통신사 고객센터, 대리점 또는 복지로·정부24를 통해 기초생활수급자·차상위계층·장애인·고령층 등 대상자별 통신요금 감면을 신청할 수 있습니다."
  },
  {
    q: "디지털 배움터 교육은 누구나 무료로 들을 수 있나요?",
    a: "네, 스마트폰 기초 활용부터 키오스크, 생성형 AI 활용까지 전 국민 누구나 디지털 배움터 누리집 또는 콜센터를 통해 무료로 신청해 수강할 수 있습니다."
  }
];

// DOM 요소
const tasksGrid = document.getElementById("tasksGrid");
const policyTabs = document.querySelectorAll(".policy-tab");
const policyPanel = document.getElementById("policyPanel");
const newsList = document.getElementById("newsList");
const filterBtns = document.querySelectorAll(".filter-btn");
const faqList = document.getElementById("faqList");

const searchForm = document.getElementById("portalSearchForm");
const searchInput = document.getElementById("portalSearchInput");
const searchResults = document.getElementById("searchResults");
const tagBtns = document.querySelectorAll(".tag-btn");

const modalBackdrop = document.getElementById("taskModal");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalInitiatives = document.getElementById("modalInitiatives");
const modalBenefit = document.getElementById("modalBenefit");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

// 6대 핵심 업무 렌더링
function renderTasks() {
  tasksGrid.innerHTML = TASKS.map(
    (task) => `
      <article class="task-card">
        <div>
          <span class="task-card__badge">${task.badge}</span>
          <h3>${task.title}</h3>
          <p>${task.summary}</p>
        </div>
        <button type="button" class="task-card__btn" data-task-id="${task.id}">
          세부 업무 보기 &rarr;
        </button>
      </article>
    `
  ).join("");
}

// 정책 패널 렌더링
function renderPolicy(key) {
  const data = POLICIES[key];
  if (!data) return;

  policyPanel.innerHTML = `
    <div class="policy-panel__grid">
      <div>
        <h3>${data.title}</h3>
        <p>${data.description}</p>
        <ul>
          ${data.bullets.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="policy-metrics">
        ${data.metrics
          .map(
            (m) => `
            <div class="metric-box">
              <strong>${m.value}</strong>
              <span>${m.label}</span>
            </div>
          `
          )
          .join("")}
      </div>
    </div>
  `;
}

// 뉴스 렌더링
function renderNews(filter = "all") {
  const filtered =
    filter === "all" ? NEWS : NEWS.filter((item) => item.category === filter);

  newsList.innerHTML = filtered
    .map(
      (item) => `
      <article class="news-item">
        <div>
          <span class="news-item__cat">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <span class="news-item__date">${item.date}</span>
      </article>
    `
    )
    .join("");
}

// FAQ 렌더링
function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (faq, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="false" data-faq-idx="${idx}">
          <span>Q. ${faq.q}</span>
          <span aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" hidden>
          ${faq.a}
        </div>
      </div>
    `
  ).join("");
}

// 모달 열기/닫기
function openTaskModal(taskId) {
  const task = TASKS.find((t) => t.id === taskId);
  if (!task) return;

  modalBadge.textContent = task.badge;
  modalTitle.textContent = task.title;
  modalSummary.textContent = task.summary;
  modalInitiatives.innerHTML = task.initiatives.map((i) => `<li>${i}</li>`).join("");
  modalBenefit.textContent = task.benefit;
  modalBackdrop.hidden = false;
}

function closeTaskModal() {
  modalBackdrop.hidden = true;
}

// 통합 검색
function runSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return;
  }

  const matchedTasks = TASKS.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.badge.toLowerCase().includes(q) ||
      t.initiatives.some((i) => i.toLowerCase().includes(q))
  ).map((t) => ({
    title: `[핵심 업무] ${t.title}`,
    desc: t.summary
  }));

  const matchedFaqs = FAQS.filter(
    (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
  ).map((f) => ({
    title: `[FAQ] ${f.q}`,
    desc: f.a
  }));

  const results = [...matchedTasks, ...matchedFaqs].slice(0, 5);

  if (results.length === 0) {
    searchResults.innerHTML = `<div class="search-results__item"><strong>검색 결과가 없습니다.</strong><span>다른 키워드(예: AI, R&D, 통신, 보안, 우주)로 검색해 보세요.</span></div>`;
  } else {
    searchResults.innerHTML = results
      .map(
        (r) => `
        <div class="search-results__item">
          <strong>${r.title}</strong>
          <span>${r.desc}</span>
        </div>
      `
      )
      .join("");
  }

  searchResults.hidden = false;
}

// 이벤트 바인딩
tasksGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-task-id]");
  if (btn) {
    openTaskModal(btn.dataset.taskId);
  }
});

modalCloseBtn.addEventListener("click", closeTaskModal);
modalConfirmBtn.addEventListener("click", closeTaskModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeTaskModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) closeTaskModal();
});

policyTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    policyTabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderPolicy(tab.dataset.tab);
  });
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderNews(btn.dataset.filter);
  });
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;
  const answer = btn.nextElementSibling;
  const expanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!expanded));
  btn.lastElementChild.textContent = expanded ? "+" : "-";
  answer.hidden = expanded;
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runSearch(searchInput.value);
});

searchInput.addEventListener("input", () => {
  if (!searchInput.value.trim()) {
    searchResults.hidden = true;
  }
});

tagBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.dataset.query;
    runSearch(btn.dataset.query);
  });
});

mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// 초기 렌더링
renderTasks();
renderPolicy("rd");
renderNews("all");
renderFaqs();
