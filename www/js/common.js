/* =========================================================
   정민이의 미니홈피 – 모든 페이지 공통 스크립트
   (좌측 프로필, 상단 헤더, 우측 탭 메뉴, 방문자 수, BGM, 토스트)
   ========================================================= */

/* ▼ 개인 정보는 여기서 한 번에 수정하세요 ▼ */
const PROFILE = {
  name: "이정민",
  studentId: "2405040",
  majors: "ICT융합디자인 & AI소프트웨어",
  mbti: "ENTP",
  hobby: "운동(수영·플라잉요가), 게임",
  email: "2405040@hansung.ac.kr",          // 임의 정보 – 본인 메일로 교체
  photo: "https://postfiles.pstatic.net/MjAyNjA5MTVfMTgg/MDAxNzg5NDQ1NzMzNDQ5.nRanu5AR64TWKjh0CorXi5fYawnjBHhTy2yJ-DPqLugg.6a4K98WRFtDBYyIXsynr-bNtDHWqA88YrJH0Uftfb1wg.JPEG/KakaoTalk_20260915_131506122.jpg?type=w966",
  status: '"난... ㄱㅏ끔... 코딩을 한ㄷㅏ...★"<br>디자인과 AI를 넘나드는 하루 🌱',
  bgm: "프리스타일 - Y (Please Tell Me Why)",
  url: "http://42world.com/jeongmin"
};

/* ▼ 학교 정보 – 실제 학교 이름/주소로 교체하세요 ▼ */
const SCHOOL = {
  name: "한성대학교",
  url: "https://www.hansung.ac.kr"
};

const MENU = [
  { id: "home",      label: "홈",        href: "index.html" },
  { id: "about",     label: "자기소개",  href: "about.html" },
  { id: "photo",     label: "사진",      href: "photo.html" },
  { id: "interest",  label: "관심사",    href: "interest.html" },
  { id: "major",     label: "학과소개",  href: "major.html" },
  { id: "career",    label: "하는 일",   href: "career.html" },
  { id: "timetable", label: "시간표",    href: "timetable.html" },
  { id: "signup",    label: "회원가입",  href: "signup.html" },
  { id: "guestbook", label: "방명록",    href: "guestbook.html" },
  { id: "school",    label: "학교링크",  href: "school.html" }
];

/* ---------- 토스트 알림 ---------- */
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.innerHTML = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

/* ---------- 방문자 수 (localStorage) ---------- */
function getVisitorCount() {
  const todayKey = new Date().toISOString().slice(0, 10);
  let data = JSON.parse(localStorage.getItem("hompy-visit") || "null");
  if (!data || data.date !== todayKey) {
    data = { date: todayKey, today: 27, total: (data && data.total) || 24050 };
  }
  if (!sessionStorage.getItem("hompy-counted")) {
    data.today += 1;
    data.total += 1;
    sessionStorage.setItem("hompy-counted", "1");
  }
  localStorage.setItem("hompy-visit", JSON.stringify(data));
  return data;
}

/* ---------- 좌측 영역 ---------- */
function renderLeft() {
  const el = document.getElementById("left-section");
  if (!el) return;
  const v = getVisitorCount();
  el.innerHTML = `
    <div>
      <div class="visitor-count">TODAY <span class="today">${v.today}</span> &nbsp;|&nbsp; TOTAL <span>${v.total.toLocaleString()}</span></div>
      <div class="profile-card">
        <div class="today-is">
          <span>TODAY IS..</span>
          <select id="mood-select" aria-label="오늘의 기분">
            <option value="행복">행복 🌼</option>
            <option value="설렘">설렘 💗</option>
            <option value="졸림">졸림 😪</option>
            <option value="열공">열공 🔥</option>
            <option value="슬픔">슬픔★</option>
          </select>
        </div>
        <div class="profile-img-box">
          <img id="profile-img" src="${PROFILE.photo}" alt="${PROFILE.name} 프로필 사진" referrerpolicy="no-referrer"
               onerror="this.onerror=null;this.src='images/profile-placeholder.svg';">
        </div>
        <div class="photo-caption">PHOTO BY ME ✨</div>
        <div class="card-divider"></div>
        <div class="status-msg" id="status-msg" title="더블클릭하면 한마디를 바꿀 수 있어요">${PROFILE.status}</div>
        <ul class="profile-info-list">
          <li><span>🌱</span><span><strong>${PROFILE.name}</strong> · ${PROFILE.studentId}</span></li>
          <li><span>🏫</span><span><span class="highlight">${PROFILE.majors}</span> (복수전공)</span></li>
          <li><span>⚡</span><span>MBTI : <strong style="color:#e0566f">${PROFILE.mbti}</strong></span></li>
          <li><span>🏊</span><span>${PROFILE.hobby}</span></li>
          <li><span>✉️</span><span>${PROFILE.email}</span></li>
        </ul>
      </div>
    </div>
    <div>
      <div class="bgm-player">
        <div class="bgm-top">
          <span class="bgm-title">🎵 ${PROFILE.bgm}</span>
          <button type="button" class="bgm-btn" id="bgm-btn">▶</button>
        </div>
        <div class="bgm-bar"><span id="bgm-bar"></span></div>
      </div>
      <label for="surfing-select" class="surfing-label">🌊 파도타기</label>
      <select id="surfing-select" class="surfing-select">
        <option value="">일촌 미니홈피 바로가기</option>
        <option value="박진영">박진영</option>
        <option value="변백현">변백현</option>
        <option value="이도현">이도현</option>
        <option value="서강준">서강준</option>
      </select>
    </div>`;

  /* [이벤트: change] 오늘의 기분 */
  const mood = document.getElementById("mood-select");
  const saved = localStorage.getItem("hompy-mood");
  if (saved) mood.value = saved;
  mood.addEventListener("change", () => {
    localStorage.setItem("hompy-mood", mood.value);
    showToast(`오늘의 기분이 <b>${mood.value}</b>(으)로 바뀌었어요`);
  });

  /* [이벤트: change] 파도타기 */
  document.getElementById("surfing-select").addEventListener("change", (e) => {
    if (e.target.value) {
      showToast(`🌊 ${e.target.value}님 미니홈피로 파도타기~ (준비 중)`);
      e.target.value = "";
    }
  });

  /* [이벤트: dblclick] 상태 메시지 수정 */
  const status = document.getElementById("status-msg");
  const savedStatus = localStorage.getItem("hompy-status");
  if (savedStatus) status.textContent = savedStatus;
  status.addEventListener("dblclick", () => {
    const next = prompt("오늘의 한마디를 적어주세요", status.textContent);
    if (next && next.trim()) {
      status.textContent = next.trim();
      localStorage.setItem("hompy-status", next.trim());
    }
  });

  /* [이벤트: click] BGM 재생/정지 (가짜 진행바) */
  const btn = document.getElementById("bgm-btn");
  const bar = document.getElementById("bgm-bar");
  let playing = false, progress = 0, timer = null;
  btn.addEventListener("click", () => {
    playing = !playing;
    btn.textContent = playing ? "❚❚" : "▶";
    if (playing) {
      timer = setInterval(() => {
        progress = (progress + 1) % 101;
        bar.style.width = progress + "%";
      }, 1000);
    } else {
      clearInterval(timer);
    }
  });
}

/* ---------- 상단 헤더 ---------- */
function renderHeader() {
  const el = document.getElementById("main-header");
  if (!el) return;
  el.className = "main-header";
  el.innerHTML = `
    <h1 class="hompy-main-title">${PROFILE.name}의 미니홈피<span class="edit-chip">수정</span></h1>
    <div class="header-right">
      <a class="hompy-sub-link" id="privacy-link">🌼 사생활보호설정</a>
      <span class="hompy-url">${PROFILE.url}</span>
    </div>`;
  document.getElementById("privacy-link").addEventListener("click", () => {
    alert("사생활보호설정: 일촌공개 모드입니다.");
  });
}

/* ---------- 우측 상단 탭 메뉴 ---------- */
function renderTabs() {
  const nav = document.getElementById("side-tabs");
  if (!nav) return;
  const current = document.body.dataset.page;
  nav.className = "side-tabs";
  nav.setAttribute("aria-label", "미니홈피 메뉴");
  nav.innerHTML = MENU.map((m) =>
    `<a href="${m.href}" class="tab-link${m.id === current ? " active" : ""}"${m.id === current ? ' aria-current="page"' : ""}>${m.label}</a>`
  ).join("");
}

/* ---------- 바인더 링 ---------- */
function renderRings() {
  const paper = document.querySelector(".diary-paper");
  if (!paper) return;
  const rings = document.createElement("div");
  rings.className = "diary-rings";
  rings.innerHTML = "<span></span><span></span><span></span><span></span>";
  paper.appendChild(rings);
}

/* [이벤트: DOMContentLoaded] 공통 레이아웃 그리기 */
document.addEventListener("DOMContentLoaded", () => {
  renderLeft();
  renderHeader();
  renderTabs();
  renderRings();
  document.title = `${PROFILE.name}의 미니홈피`;
});
