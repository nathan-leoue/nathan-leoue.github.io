/**
 * Page Veille : tous les articles suivis, du plus récent au plus ancien.
 *
 * Pas de filtre ici : la liste se lit comme une chronologie et les cartes
 * pointent directement vers l'article d'origine.
 */

import { VEILLE } from "../data/veille_data.js";
import { initI18n, onLanguageChange, count } from "./i18n.js";
import { sortByDate, renderVeille } from "./cards.js";
import { initUI } from "./ui.js";

const grid = document.getElementById("veille-grid");
const countSlot = document.getElementById("veille-count");

const sorted = sortByDate(VEILLE);

function render() {
  renderVeille(grid, sorted);

  if (countSlot) {
    countSlot.textContent =
      sorted.length === 1 ? count("veille.countOne", 1) : count("veille.countMany", sorted.length);
  }
}

initI18n();
initUI();
render();
onLanguageChange(render);
