// HTML이 전부 로드된 뒤 실행되게 보장
document.addEventListener("DOMContentLoaded", () => {

  /* ========================= */
  /* 스크롤 애니메이션 */
  /* ========================= */
  const reveals = document.querySelectorAll('.reveal');

  window.addEventListener('scroll', () => {
    reveals.forEach(section => {
      const top = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (top < windowHeight * 0.85) {
        section.classList.add('active');
      }
    });
  });

  /* ========================= */
  /* 배경음악 ON / OFF */
  /* ========================= */
  const bgm = document.getElementById("bgm");
  const musicBtn = document.getElementById("music-btn");

  // 혹시라도 버튼이 없으면 실행 안 함
  if (!bgm || !musicBtn) return;

  let isPlaying = false;
  bgm.volume = 0.7;

  musicBtn.addEventListener("click", () => {
    if (!isPlaying) {
      bgm.play();
      musicBtn.textContent = "🔊";
    } else {
      bgm.pause();
      musicBtn.textContent = "🎵";
    }
    isPlaying = !isPlaying;
  });

});

/* ========================= */
/* 🌠 별 생성 */
/* ========================= */
const starContainer = document.querySelector(".stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("div");
  star.classList.add("star");

  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.animationDuration = 10 + Math.random() * 20 + "s";

  starContainer.appendChild(star);
}

/* ========================= */
/* 🎚️ 음량 조절 */
/* ========================= */
const volumeSlider = document.getElementById("volume");

volumeSlider.addEventListener("input", () => {
  bgm.volume = volumeSlider.value;
});
