function getStarted() {
  alert('Welcome! Let’s get started with Biosynthesie.');
}

  function showMessage(msg) {
    alert(msg); // popup message
  }

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navWrapper = document.querySelector('.nav-wrapper');

mobileMenuToggle.addEventListener('click', () => {
  navWrapper.classList.toggle('show');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navWrapper.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
    navWrapper.classList.remove('show');
  }
});