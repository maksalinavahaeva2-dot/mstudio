// Мобильное меню
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  navigation.classList.toggle('open');
});

// Закрытие меню после перехода
document.querySelectorAll('.navigation a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
  });
});

// Анимация появления элементов
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Автоматический год
document.querySelector('#year').textContent =
  new Date().getFullYear();
