/* AVA Center — небольшие скрипты.
   Мобильная версия и бургер-меню сделаны только на CSS (styles/media.css). */

// Слайдер новостей: стрелки листают ленту на одну карточку
const newsList = document.querySelector('.news__list');
const newsPrev = document.querySelector('.news__arrow_dir_prev');
const newsNext = document.querySelector('.news__arrow_dir_next');

function scrollNews(direction) {
  const item = newsList.querySelector('.news__item');
  const gap = parseFloat(getComputedStyle(newsList).columnGap) || 0;
  newsList.scrollBy({ left: direction * (item.offsetWidth + gap), behavior: 'smooth' });
}

if (newsList && newsPrev && newsNext) {
  newsPrev.addEventListener('click', () => scrollNews(-1));
  newsNext.addEventListener('click', () => scrollNews(1));
}

// Закрыть мобильное меню после выбора пункта
const menuToggle = document.querySelector('.header__toggle');
document.querySelectorAll('.nav__link, .header__button').forEach((link) => {
  link.addEventListener('click', () => {
    if (menuToggle) menuToggle.checked = false;
  });
});

// Форма записи: пока без сервера — показываем сообщение об отправке
const form = document.querySelector('.signup__form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelector('.form__message').hidden = false;
    form.reset();
  });
}
