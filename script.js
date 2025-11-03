// Mantemos o comportamento que evita teclado no mobile e mostra opções
const buttonArea = document.getElementById('button-area');
let selectedInput = null;

const categories = [
  { name: "Às", values: [0,1,2,3,4,5] },
  { name: "Full", values: [0,10,15] },
  { name: "Quadra", values: [0,4,8,12,16,20] },
  { name: "Duque", values: [0,2,4,6,8,10] },
  { name: "Seguida", values: [0,20,25] },
  { name: "Quina", values: [0,5,10,15,20,25] },
  { name: "Terno", values: [0,3,6,9,12,15] },
  { name: "Quadrada", values: [0,30,35] },
  { name: "Sena", values: [0,6,12,18,24,30] },
  { name: "General", values: [0,40] }
];

const inputs = Array.from(document.querySelectorAll('#board-grid input[data-index]'));

function showButtons(values) {
  buttonArea.innerHTML = '';
  values.forEach(v => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = v;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (selectedInput) selectedInput.value = v;
    });
    buttonArea.appendChild(btn);
  });
  buttonArea.style.display = 'flex';
}

// avoid mobile keyboard by preventing default touchstart focus
inputs.forEach(input => {
  const idx = parseInt(input.dataset.index, 10);

  input.addEventListener('touchstart', (ev) => {
    ev.preventDefault();          // evita foco e teclado em muitos browsers
    selectedInput = input;
    showButtons(categories[idx].values);
  }, { passive: false });

  input.addEventListener('click', (ev) => {
    ev.stopPropagation();
    selectedInput = input;
    showButtons(categories[idx].values);
  });

  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      selectedInput = input;
      showButtons(categories[idx].values);
    }
  });
});

// hide when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('#board-grid') && !e.target.closest('#button-area')) {
    buttonArea.style.display = 'none';
    selectedInput = null;
  }
});
buttonArea.addEventListener('click', (e) => e.stopPropagation());
