const sideMenuBtn = document.getElementById('hamburger-btn');
const sideMenuEl = document.querySelector('.nav-section-phone');
const closeMenuBtn = document.getElementById('close-side-menu');


sideMenuBtn.addEventListener('click', () => {
  sideMenuEl.style.display = "flex"
})

closeMenuBtn.addEventListener('click', () => {
  sideMenuEl.style.display = 'none'
})

