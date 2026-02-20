const skipLink = document.querySelector('a[href="#main-content"]');
const mainContent = document.getElementById('main-content');

skipLink.addEventListener('click', (e) => {
    e.preventDefault();
    mainContent.focus();
    mainContent.scrollIntoView({ behavior: 'smooth' });
});
