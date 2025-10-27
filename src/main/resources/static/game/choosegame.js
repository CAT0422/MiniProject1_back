(function(){
  // 보관된 최고점 표시 (키 이름은 각 게임 구현과 동일)
  const fruitBest = Number(localStorage.getItem('apple_highscore')||0);
  const colorBest = Number(localStorage.getItem('colortiles_highscore')||0);
  const elFruit = document.getElementById('best-fruit');
  const elColor = document.getElementById('best-color');
  if(elFruit) elFruit.textContent = fruitBest ? String(fruitBest) : '—';
  if(elColor) elColor.textContent = colorBest ? String(colorBest) : '—';

  // 전체 카드 클릭 시 버튼과 동일 (접근성 유지 위해 기본 a 동작 사용)
  document.querySelectorAll('.card .play').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      // 부모 a의 href로 이동
      const a = e.currentTarget.closest('a.card');
      if(a){ e.preventDefault(); window.location.href = a.getAttribute('href'); }
    });
  });
})();

document.getElementById("nav-item").onclick = () => {
  window.location.href = "index.html";
};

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