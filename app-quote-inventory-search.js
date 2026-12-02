(function () {
  const PICKER = "[data-quote-inventory-pick]";
  const SEARCH = "[data-quote-inventory-search]";

  function searchFromInput(input) {
    const select = input.closest("td")?.querySelector(PICKER);
    if (select) window.mmsQuoteInventoryPicker?.refreshChoices(select, input.value);
    return select;
  }

  function mountInventorySearch() {
    if (appState.currentView !== "new-order") return;
    document.querySelectorAll(`section.view.active ${PICKER}`).forEach((select) => {
      const cell = select.closest("td");
      if (!cell) return;
      let input = cell.querySelector(SEARCH);
      if (!input) {
        input = document.createElement("input");
        input.type = "search";
        input.className = "field-value quote-inventory-search";
        input.placeholder = "Cerca in magazzino per nome o codice";
        input.setAttribute("aria-label", "Cerca materiale o articolo in magazzino");
        input.autocomplete = "off";
        input.dataset.quoteInventorySearch = "true";
        select.before(input);
      }
      window.mmsQuoteInventoryPicker?.refreshChoices(select, input.value);
    });
  }
  window.mmsRefreshQuoteInventoryChoices = mountInventorySearch;

  function ensureStyles() {
    if (document.getElementById("quote-inventory-search-styles")) return;
    const style = document.createElement("style");
    style.id = "quote-inventory-search-styles";
    style.textContent = `
      .quote-inventory-search{width:100%;margin-bottom:8px;min-width:220px}
      .quote-inventory-search + [data-quote-inventory-pick]{width:100%}
      .quote-inventory-result-status:not(:empty){display:block;font-size:12px;margin-top:4px}
      @media (max-width:760px){.quote-inventory-search{min-width:180px}}
    `;
    document.head.appendChild(style);
  }

  const baseRenderApp = renderApp;
  renderApp = function renderAppWithInventorySearch() {
    baseRenderApp();
    ensureStyles();
    mountInventorySearch();
  };

  document.addEventListener("input", (event) => {
    const input = event.target.closest?.(SEARCH);
    if (input) searchFromInput(input);
  });

  document.addEventListener("search", (event) => {
    const input = event.target.closest?.(SEARCH);
    if (input) searchFromInput(input);
  });

  document.addEventListener("keydown", (event) => {
    const input = event.target.closest?.(SEARCH);
    if (!input || event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    input.closest("td")?.querySelector(PICKER)?.focus();
  });

  if (document.getElementById("app")?.innerHTML) {
    ensureStyles();
    mountInventorySearch();
  }
})();
