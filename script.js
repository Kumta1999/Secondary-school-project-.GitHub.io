function toggleMenu() {
  document.getElementById('sideMenu').classList.toggle('active');
  document.getElementById('menuOverlay').classList.toggle('active');
}

function toggleSubmenu(button) {
  const submenu = button.nextElementSibling;
  submenu.classList.toggle('open');
}

function filterSubjects() {
  const query = document.getElementById('subjectSearch').value.toLowerCase();
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const links = card.querySelectorAll('.card-links li');
    let hasVisibleItem = false;

    links.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(query)) {
        item.style.display = '';
        hasVisibleItem = true;
      } else {
        item.style.display = 'none';
      }
    });

    card.style.display = hasVisibleItem ? '' : 'none';
  });
}
