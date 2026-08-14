//* ---=== Rendering the category buttons dynamically ===---
const categoryRow = document.getElementById("header-category-row");
let currentCategory = 'All';

function renderCategoryButtons() {
  const categories = ["All", ...new Set(waveformShortcuts.map(shortcut => shortcut.category))];
  categoryRow.innerHTML = '';

  categories.forEach(category => {
    const button = document.createElement("button");
    button.classList.add("btn", "category-button");
    button.textContent = category;
    button.dataset.category = category;
    
    if(category === "All") {
      button.classList.add("active");
    }

    button.addEventListener('click', (e) => {
      document.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('active'));
      
      const clickedButton = e.target;
      clickedButton.classList.add('active');

      currentCategory = clickedButton.dataset.category;
      renderShortcuts(currentCategory);
    });

    categoryRow.appendChild(button);
  });
}

renderCategoryButtons();

//* ---=== Displaying the shortcuts based on the selected OS ===--- */
const osSelect = document.getElementById("os-select");
const osIndicators = document.querySelectorAll("[data-os]");
let selectedOS = 'windows';

function updateOSIndicators(){
  selectedOS = osSelect.checked ? "mac" : "windows";
  
  osIndicators.forEach(os => {
    if (os.dataset.os === selectedOS) {
      os.classList.add("os-selected");
    } else {
      os.classList.remove("os-selected");
    }
  });

  renderShortcuts(currentCategory);
}

osSelect.addEventListener("change", updateOSIndicators);


//* ---=== Filtering the shortcuts via the search input ===--- */
const searchInput = document.getElementById("header-input");
let searchQuery = '';

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase().trim();
  renderShortcuts(currentCategory);
});


//* ---=== Rendering the shortcuts dynamically based on the data ===--- */
const shortcutsContainer = document.querySelector('#shortcuts-container');

function renderShortcuts(category = "All") {
  shortcutsContainer.innerHTML = '';
  
  const filteredShortcuts = waveformShortcuts.filter(shortcut => {
    const matchesCategory = (category === "All") || (shortcut.category === category);
    const matchesSearch = shortcut.action.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  filteredShortcuts.forEach(shortcut => {
    const keysToUse = selectedOS === 'windows' ? shortcut.keysWin : shortcut.keysMac;
    const keysHTML = keysToUse.map(key => `<kbd class="custom-kbd">${key}</kbd>`).join('<span class="plus-sign"> + </span>');

    const shortcutDiv = `
    <div class="col">
      <div class="shortcut-card h-100 p-3 rounded-3 d-flex flex-column justify-content-between">
        
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="d-flex align-items-center gap-2">
            <span class="text-white">${shortcut.icon}</span>
            <h3 class="mb-0 fs-6 fw-semibold text-white">${shortcut.action}</h3>
          </div>
          <div class="category-badge custom-badge px-2 py-1">
            ${shortcut.category}
          </div>
        </div>
        
        <div class="shortcut-key d-flex align-items-center flex-wrap gap-2 mt-2">
          ${keysHTML}
        </div>
        
      </div>
    </div>`;
    
    shortcutsContainer.insertAdjacentHTML('beforeend', shortcutDiv);
  });
}

updateOSIndicators();