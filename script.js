
// =====================================
// TORQUE GARAGE — INTERACTIVE ELEMENTS
// =====================================

// Мобильное меню
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Анимация появления блоков при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Плавная прокрутка к секциям
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Телефон: простая проверка заполнения
const phoneInput = document.querySelector('#phone');

phoneInput.addEventListener('input', () => {
  phoneInput.setCustomValidity('');
});

// Отправка заявки через WhatsApp
const bookingForm = document.querySelector('#bookingForm');
const formMessage = document.querySelector('#formMessage');

// ЗАМЕНИ НА РЕАЛЬНЫЙ НОМЕР ВЛАДЕЛЬЦА АВТОСЕРВИСА.
// Формат: код страны + номер, только цифры.
const WHATSAPP_NUMBER = '79990000000';

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const name = document.querySelector('#name').value.trim();
  const phone = document.querySelector('#phone').value.trim();
  const car = document.querySelector('#car').value.trim();
  const service = document.querySelector('#service').value;

  const message = [
    'Здравствуйте! Хочу записаться в TORQUE GARAGE.',
    '',
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Автомобиль: ${car || 'Не указан'}`,
    `Услуга: ${service}`
  ].join('\n');

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  formMessage.textContent = 'Открываем WhatsApp для отправки заявки...';

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

// Текущий год в подвале можно менять автоматически
const footerText = document.querySelector('.footer-inner > p');

if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} TORQUE GARAGE. ДЕМОНСТРАЦИОННЫЙ ПРОЕКТ.`;
}
