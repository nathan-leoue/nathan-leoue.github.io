/**
 * Page Veille : tous les articles suivis, avec un filtre par thème.
 *
 * Même logique que la page Projets : le filtre actif vit dans une variable
 * et l'on redessine la liste à chaque changement (clic ou changement de
 * langue). Les cartes pointent directement vers l'article d'origine.
 */

import { VEILLE } from "../data/veille_data.js";
import { initI18n, onLanguageChange, t, count, tagLabel } from "./i18n.js";
import { sortByDate, collectTags, renderVeille, esc } from "./cards.js";
import { initUI } from "./ui.js";

const ALL = "*";

const grid = document.getElementById("veille-grid");
const filtersSlot = document.getElementById("veille-filters");
const countSlot = document.getElementById("veille-count");

const sorted = sortByDate(VEILLE);
const tags = collectTags(VEILLE);

let activeTag = ALL;

/** Articles correspondant au filtre courant. */
function visibleArticles() {
  if (activeTag === ALL) return sorted;
  return sorted.filter((article) => article.tags?.includes(activeTag));
}

function renderFilters() {
  if (!filtersSlot) return;

  const buttons = [
    `<button class="filter" type="button" data-tag="${ALL}">${esc(t("veille.filterAll"))}</button>`,
    // data-tag garde toujours le nom d'origine : c'est lui qui sert à filtrer.
    // Seul le texte affiché est traduit.
    ...tags.map(
      (tag) => `<button class="filter" type="button" data-tag="${esc(tag)}">${esc(tagLabel(tag))}</button>`
    ),
  ];

  filtersSlot.innerHTML = buttons.join("");
  filtersSlot.setAttribute("aria-label", t("veille.filterLabel"));
  updateFilterState();
}

function updateFilterState() {
  filtersSlot?.querySelectorAll(".filter").forEach((button) => {
    const active = button.dataset.tag === activeTag;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function render() {
  const list = visibleArticles();
  renderVeille(grid, list);

  if (countSlot) {
    countSlot.textContent =
      list.length === 1 ? count("veille.countOne", 1) : count("veille.countMany", list.length);
  }
}

filtersSlot?.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) return;

  activeTag = button.dataset.tag;
  updateFilterState();
  render();
});

initI18n();
initUI();
renderFilters();
render();

// Au changement de langue : les libellés des filtres et les cartes changent,
// mais le filtre sélectionné, lui, reste le même.
onLanguageChange(() => {
  renderFilters();
  render();
});
