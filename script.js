// 雙面翻轉卡片
document.querySelectorAll('.flip-card').forEach((card) => {
  const toggleCard = () => {
    card.classList.toggle('is-flipped');
  };

  card.addEventListener('click', toggleCard);

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard();
    }
  });
});

// 捲動時自動切換導覽列 active 狀態
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navbar nav a[href^="#"]');

if (sections.length && navLinks.length) {
  window.addEventListener('scroll', () => {
    let currentId = 'home';
    const scrollPos = window.scrollY + 140;

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  });
}
