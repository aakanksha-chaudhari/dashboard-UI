

document.addEventListener('DOMContentLoaded', () => {
  const expandableItems = document.querySelectorAll('.nav-item.expandable');

  expandableItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const submenu = item.nextElementSibling;
      if (submenu && submenu.classList.contains('nav-submenu-items')) {
        const isVisible = submenu.style.display === 'block';
        submenu.style.display = isVisible ? 'none' : 'block';

        const arrow = item.querySelector('svg');
        if (arrow) {
          arrow.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(90deg)';
        }
      }
    });
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('Filter clicked');
    });
  });

  const detailsBtn = document.querySelector('.details-btn');
  if (detailsBtn) {
    detailsBtn.addEventListener('click', () => {
      console.log('Details button clicked');
    });
  }

  const removeBtn = document.querySelector('.remove-btn');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      console.log('Remove button clicked');
    });
  }

  const searchInput = document.querySelector('.search-bar input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      console.log('Search:', e.target.value);
    });
  }

  const addBtns = document.querySelectorAll('.add-btn, .add-btn-round');
  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('Add button clicked');
    });
  });

  const navItems = document.querySelectorAll('.nav-item:not(.expandable)');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      if (!item.classList.contains('manage-folders')) {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
      }
    });
  });
});
