document.addEventListener("DOMContentLoaded", function () {
  const modeBtn = document.querySelector(".mode img"); 
  const body = document.body;

  modeBtn.addEventListener("click", function () {
    body.classList.toggle("light-mode");
    if (body.classList.contains("light-mode")) {
      modeBtn.src = "./assets/images/icon-moon.svg";
      modeBtn.alt = "dark-mode";
    } else {
      modeBtn.src = "./assets/images/icon-sun.svg";
      modeBtn.alt = "light-mode";
    }
  });

  // --- FILTER LOGIC ---
  const filterButtons = document.querySelectorAll('#menu .btn');
  const cards = document.querySelectorAll('.card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.textContent.toLowerCase();

      cards.forEach(card => {
        const switchInput = card.querySelector('.switch input');
        const isActive = switchInput.checked;

        if (filter === "all") {
          card.style.display = "flex";
        } else if (filter === "active" && isActive) {
          card.style.display = "flex";
        } else if (filter === "inactive" && !isActive) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  cards.forEach(card => {
    const switchInput = card.querySelector('.switch input');
    switchInput.addEventListener('change', () => {
      const activeFilter = document.querySelector('#menu .btn.active');
      if (activeFilter) activeFilter.click();
    });
  });
});
