// === Config & State ===
const API = "http://localhost:8080";
const who = document.getElementById("who");
const rowsEl = document.getElementById("rows");
const emptyState = document.getElementById("emptyState");

function token() { return localStorage.getItem("token") || ""; }
function setUser(name, t) {
  if (typeof t === "string") localStorage.setItem("token", t);
  if (t === "") localStorage.removeItem("token");
  if (typeof name === "string") localStorage.setItem("username", name);
  who.textContent = localStorage.getItem("username") || "비로그인";
}
setUser(localStorage.getItem("username") || "", token());
updateAuthUI();
// === Auth Handlers ===
async function register() {
  const username = document.getElementById("regId").value.trim();
  const password = document.getElementById("regPw").value.trim();
  if (!username || !password) return alert("입력 누락");
  const res = await fetch(`${API}/api/auth/register`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) { alert(await res.text()); return; }
  alert("가입 성공. 로그인하세요.");
  bootstrap.Modal.getOrCreateInstance(document.getElementById('registerModal')).hide();
}

async function login() {
  const username = document.getElementById("loginId").value.trim();
  const password = document.getElementById("loginPw").value.trim();
  const res = await fetch(`${API}/api/auth/login`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) { alert("아이디나 패스워드가 틀렸습니다."); return; }
  const data = await res.json();
  setUser(username, data.token);
  bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).hide();
  updateAuthUI();
  await loadList();
}

function logout() {
  // ① 기존 처리 (토큰·이름 제거, 화면 비우기 등)
  setUser("", "");
  // 예시: rowsEl.innerHTML = ""; toggleEmpty(true); ...

  // ② ★ 여기 추가: 게임 하이스코어 로컬키 삭제
  clearGameHighscores();

  // ③ 기존 UI 갱신
  updateAuthUI?.();
  alert("로그아웃");
}

function gotoDetail(id) {
  if (!id) return;
  window.location.href = `/content-detail.html?id=${encodeURIComponent(id)}`;
}

// 공용 정리 함수 (파일 아무데나 상단에 선언해두면 됨)
function clearGameHighscores() {
  // 프로젝트에서 쓰는 키들 정확히 지우기
  localStorage.removeItem("colortiles_highscore");
  localStorage.removeItem("fruitbox_highscore");  // apple 게임
}

document.getElementById("registerBtn").onclick = register;
document.getElementById("loginBtn").onclick = login;
document.getElementById("logoutBtn").onclick = logout;

document.getElementById("hero-play").onclick = () => {
  window.location.href = "game/choosegame.html";
};



// === UI Helpers ===
function toggleEmpty(show) {
  emptyState.classList.toggle("d-none", !show);
}

function hydrateHero() {
  const media = document.querySelector(".hero-media");
  if (media) {
    media.style.backgroundImage = "url('/image/retro_game.jpg')";
    media.style.backgroundSize = "cover";
    media.style.backgroundPosition = "center";
    media.style.backgroundRepeat = "no-repeat";
  }
}

function groupBy(arr, key) {
  return arr.reduce((map, cur) => {
    const k = cur[key] || "기타";
    if (!map[k]) map[k] = [];
    map[k].push(cur);
    return map;
  }, {});
}

function buildRow(title, items) {
  const row = document.createElement("section");
  row.className = "row-rail edge-mask";
  const rowId = `row-${title.replace(/\s+/g, '-')}`;
  row.innerHTML = `
    <h3 class="row-title">${title}</h3>
    <button class="rail-arrow left" aria-label="왼쪽으로"><i class="bi bi-chevron-left"></i></button>
    <div class="rail" id="${rowId}"></div>
    <button class="rail-arrow right" aria-label="오른쪽으로"><i class="bi bi-chevron-right"></i></button>
  `;
  const rail = row.querySelector(".rail");

  // arrows
  const left = row.querySelector('.rail-arrow.left');
  const right = row.querySelector('.rail-arrow.right');
  const scrollByAmount = () => Math.min(900, rail.clientWidth * 0.9);
  left.onclick = () => rail.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
  right.onclick = () => rail.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });

  return row;
}

// 로그인/회원가입 버튼 숨기고, 로그아웃 버튼 보여주기
function updateAuthUI() {
  const isLoggedIn = !!token();

  // 헤더/히어로에 있는 모달 트리거 버튼들(로그인/회원가입) 숨김/표시
  document.querySelectorAll('[data-bs-target="#loginModal"], [data-bs-target="#registerModal"]')
    .forEach(el => el.classList.toggle('d-none', isLoggedIn));

  // 로그아웃 버튼 표시/숨김
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.classList.toggle('d-none', !isLoggedIn);
}

// === Startup ===
window.addEventListener('scroll', () => {
  document.getElementById('topnav').classList.toggle('scrolled', window.scrollY > 16);
});

document.getElementById("refreshBtn")?.addEventListener('click', loadList);

loadList();
window.addEventListener("DOMContentLoaded", () => {
  const media = document.querySelector(".hero-media");
  if (media) {
    media.style.backgroundImage = "url('image/retro_game.jpg')";
    media.style.backgroundSize = "cover";
    media.style.backgroundPosition = "center";
  }
});
