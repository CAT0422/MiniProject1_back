// /ott-navbar.js
class OttNavbar extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
      <style>
        /* 메인과 동일한 룩앤필 — Shadow DOM 캡슐화 */
        #topnav { backdrop-filter: saturate(140%) blur(8px); }
        #topnav.scrolled { background: linear-gradient(180deg, rgba(0,0,0,.85), rgba(0,0,0,.6)); }
        .brand-dot{width:14px;height:14px;border-radius:50%;background:#e50914;display:inline-block}
        .brand-text{font-weight:900;letter-spacing:.4px}
        .nav-link{opacity:.9;color:rgba(255,255,255,.85)!important}
        .nav-link:hover,.nav-link.active{opacity:1;color:#fff!important}
        .avatar{width:32px;height:32px;border-radius:50%;object-fit:cover;border:1px solid #ffffff26}
        .search-wrap{gap:.5rem;padding:.35rem .6rem;border:1px solid #ffffff24;border-radius:999px;opacity:.9}
        .search-wrap:focus-within{opacity:1;background:#ffffff10}
        .search-input{all:unset;color:#f1f1f1;width:220px}
      </style>
      <nav id="topnav" class="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top px-2 px-md-3">
        <div class="container-fluid">
          <a class="navbar-brand fw-black d-flex align-items-center gap-2" href="/index.html">
            <span class="brand-dot"></span><span class="brand-text">OTT</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div id="navContent" class="collapse navbar-collapse">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link" href="/index.html">홈</a></li>
              <li class="nav-item"><a class="nav-link" href="#" id="favLink">내가 찜한 콘텐츠</a></li>
              <li class="nav-item"><a class="nav-link" href="/game/choosegame.html">미니게임</a></li>
              <li class="nav-item"><a class="nav-link" href="/subscribe.html">구독</a></li>
            </ul>
            <div class="d-flex align-items-center gap-3 ms-auto">
              <div class="search-wrap d-none d-md-flex align-items-center">
                <i class="bi bi-search"></i>
                <input id="search" class="search-input" placeholder="제목, 장르로 검색" />
              </div>
              <span class="small text-nowrap">로그인: <b id="who">비로그인</b></span>
              <button class="btn btn-sm btn-outline-light" id="openRegister">회원가입</button>
              <button class="btn btn-sm btn-primary" id="openLogin">로그인</button>
              <button class="btn btn-sm btn-outline-warning" id="logoutBtn">로그아웃</button>
              <img id="avatar" class="avatar" src="https://i.pravatar.cc/40" alt="avatar" />
            </div>
          </div>
        </div>
      </nav>
    `;

    // 동작 (Light DOM의 모달/렌더 함수와 연동)
    const $ = (sel) => shadow.querySelector(sel);
    const who = $('#who'); if (who) who.textContent = localStorage.getItem('username') || '비로그인';
    $('#logoutBtn')?.addEventListener('click', () => {
      localStorage.removeItem('token'); localStorage.removeItem('username'); location.reload();
    });
    $('#favLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
      if (window.renderRows && favs.length) {
        const all = window.__allItems || [];
        window.renderRows(all.filter(i => favs.includes(i.id)));
      } else alert('찜한 콘텐츠가 없습니다.');
    });
    const openModal = (id) => { const el = document.getElementById(id); if (!el) return; bootstrap.Modal.getOrCreateInstance(el).show(); };
    $('#openRegister')?.addEventListener('click', () => openModal('registerModal'));
    $('#openLogin')?.addEventListener('click', () => openModal('loginModal'));

    const tn = $('#topnav');
    const updatePad = () => document.documentElement.style.setProperty('--navh', (tn?.getBoundingClientRect().height || 64) + 'px');
    updatePad(); addEventListener('resize', updatePad); addEventListener('scroll', () => tn?.classList.toggle('scrolled', scrollY>16));
  }
}
customElements.define('ott-navbar', OttNavbar);
