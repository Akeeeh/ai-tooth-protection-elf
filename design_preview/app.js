const previewGrid = document.querySelector('.preview-grid');
const buttons = document.querySelectorAll('[data-view]');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    previewGrid.dataset.mode = button.dataset.view;
    buttons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
});
