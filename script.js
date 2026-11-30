// =========================================================
// ЛАБОРАТОРНАЯ РАБОТА № 8: ОСНОВЫ JAVASCRIPT
// =========================================================

'use strict';

// ===== 1. ГЛАВНАЯ: ПРИВЕТСТВИЕ И ВАЛИДАЦИЯ ФОРМЫ =====
document.addEventListener('DOMContentLoaded', () => {

  // Кнопка «Показать приветствие»
  const greetingBtn = document.querySelector('#show-greeting');
  if (greetingBtn) {
    greetingBtn.addEventListener('click', () => {
      alert('Привет! Добро пожаловать на сайт Алексея Панюкова!');
    });
  }

  // Валидация формы подписки
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      const emailInput = newsletterForm.querySelector('#newsletter-email');
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Удаляем старое сообщение об ошибке
      const oldError = newsletterForm.querySelector('.error-message');
      if (oldError) oldError.remove();

      if (!emailPattern.test(email)) {
        event.preventDefault();
        const error = document.createElement('span');
        error.className = 'error-message';
        error.style.color = 'red';
        error.style.fontSize = '0.9rem';
        error.textContent = 'Введите корректный email';
        emailInput.parentNode.insertBefore(error, emailInput.nextSibling);
      } else {
        event.preventDefault();
        alert('Спасибо за подписку!');
        newsletterForm.reset();
      }
    });
  }
});

// ===== 2. ОБО МНЕ: ПОКАЗАТЬ/СКРЫТЬ ПОДРОБНОСТИ =====
const toggleDetailsBtn = document.querySelector('#toggle-details');
const detailsBlock = document.querySelector('#details-block');
if (toggleDetailsBtn && detailsBlock) {
  toggleDetailsBtn.addEventListener('click', () => {
    const isHidden = detailsBlock.style.display === 'none' || detailsBlock.style.display === '';
    if (isHidden) {
      detailsBlock.style.display = 'block';
      toggleDetailsBtn.textContent = 'Скрыть подробности';
    } else {
      detailsBlock.style.display = 'none';
      toggleDetailsBtn.textContent = 'Показать подробности';
    }
  });
}

// ===== 3. ДРУЗЬЯ: ДОБАВИТЬ ДРУГА =====
const addFriendBtn = document.querySelector('#add-friend');
const friendsGrid = document.querySelector('#friends-grid');
if (addFriendBtn && friendsGrid) {
  addFriendBtn.addEventListener('click', () => {
    const name = prompt('Введите имя друга:');
    if (!name || name.trim() === '') return;
    const hobby = prompt('Введите увлечение друга:') || 'Не указано';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${name.trim()}</h3><p>${hobby.trim()}</p>`;
    friendsGrid.appendChild(card);
  });
}

// ===== 4. УВЛЕЧЕНИЯ: ГАЛЕРЕЯ =====
const galleryMain = document.querySelector('#gallery-main');
const thumbnails = document.querySelectorAll('.thumbnail');
if (galleryMain && thumbnails.length) {
  thumbnails.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      galleryMain.src = thumb.src;
      thumbnails.forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

// ===== 5. ГРУППА: ПОКАЗАТЬ/СКРЫТЬ РАСПИСАНИЕ =====
const toggleScheduleBtn = document.querySelector('#toggle-schedule');
const scheduleBlock = document.querySelector('#schedule-block');
if (toggleScheduleBtn && scheduleBlock) {
  toggleScheduleBtn.addEventListener('click', () => {
    const isHidden = scheduleBlock.style.display === 'none' || scheduleBlock.style.display === '';
    scheduleBlock.style.display = isHidden ? 'block' : 'none';
    toggleScheduleBtn.textContent = isHidden ? 'Скрыть расписание' : 'Показать расписание';
  });
}

// ===== 6. SPS: ФИЛЬТРАЦИЯ КОМПОНЕНТОВ =====
const filterSelect = document.querySelector('#filter-component');
const componentRows = document.querySelectorAll('.component-row');
if (filterSelect && componentRows.length) {
  filterSelect.addEventListener('change', () => {
    const value = filterSelect.value;
    componentRows.forEach((row) => {
      const type = row.dataset.type;
      row.style.display = (value === 'all' || type === value) ? '' : 'none';
    });
  });
}

// ===== 7. SPS: ПЕРЕКЛЮЧЕНИЕ СЛОЁВ =====
const toggleInfraBtn = document.querySelector('#toggle-infra');
const infraLayer = document.querySelector('#infra-layer');
if (toggleInfraBtn && infraLayer) {
  toggleInfraBtn.addEventListener('click', () => {
    const isHidden = infraLayer.style.display === 'none' || infraLayer.style.display === '';
    infraLayer.style.display = isHidden ? 'block' : 'none';
    toggleInfraBtn.textContent = isHidden ? 'Скрыть инфраструктурный слой' : 'Показать инфраструктурный слой';
  });
}

// ===== 8. SPS: ВАЛИДАЦИЯ ФОРМЫ КОНФИГУРАЦИИ =====
const configForm = document.querySelector('#config-form');
if (configForm) {
  configForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = configForm.querySelector('#comp-name');
    const portInput = configForm.querySelector('#port');
    const name = nameInput.value.trim();
    const port = parseInt(portInput.value, 10);

    let isValid = true;
    const oldError = configForm.querySelector('.error-message');
    if (oldError) oldError.remove();

    if (name.length < 3) {
      isValid = false;
      const error = document.createElement('span');
      error.className = 'error-message';
      error.style.color = 'red';
      error.textContent = 'Имя компонента должно содержать минимум 3 символа';
      nameInput.parentNode.insertBefore(error, nameInput.nextSibling);
    }
    if (isNaN(port) || port < 1024 || port > 65535) {
      isValid = false;
      const error = document.createElement('span');
      error.className = 'error-message';
      error.style.color = 'red';
      error.textContent = 'Порт должен быть числом от 1024 до 65535';
      portInput.parentNode.insertBefore(error, portInput.nextSibling);
    }

    if (isValid) {
      const config = { name, port, type: configForm.querySelector('#comp-type').value };
      localStorage.setItem('sps-config', JSON.stringify(config));
      alert('Конфигурация сохранена!');
    }
  });
}

// ===== 9. ЧАСЫ В ПОДВАЛЕ =====
function updateClock() {
  const clock = document.querySelector('#clock');
  if (!clock) return;
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  clock.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
document.addEventListener('DOMContentLoaded', updateClock);

// ===== 10. ТЁМНАЯ ТЕМА С СОХРАНЕНИЕМ =====
const themeBtn = document.querySelector('#toggle-theme');
if (themeBtn) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeBtn.textContent = 'Светлая тема';
  }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
  });
}

// ===== 11. ПРОСТОЙ СЛАЙДЕР =====
const sliderImages = [
  'https://via.placeholder.com/800x300/0a66c2/ffffff?text=Slide+1',
  'https://via.placeholder.com/800x300/084a8f/ffffff?text=Slide+2',
  'https://via.placeholder.com/800x300/0e7490/ffffff?text=Slide+3'
];
let sliderIndex = 0;
const sliderImg = document.querySelector('#slider-img');
const prevBtn = document.querySelector('#prev-slide');
const nextBtn = document.querySelector('#next-slide');

function updateSlider() {
  if (sliderImg) sliderImg.src = sliderImages[sliderIndex];
}
if (prevBtn && nextBtn && sliderImg) {
  prevBtn.addEventListener('click', () => {
    sliderIndex = (sliderIndex - 1 + sliderImages.length) % sliderImages.length;
    updateSlider();
  });
  nextBtn.addEventListener('click', () => {
    sliderIndex = (sliderIndex + 1) % sliderImages.length;
    updateSlider();
  });
  updateSlider();
}