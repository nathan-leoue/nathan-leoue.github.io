/**
 * Page d'accueil : affiche les derniers projets et les certifications,
 * puis redessine tout si on change de langue.
 */

import { PROJECTS } from "../data/projects_data.js";
import { CERTIFICATIONS } from "../data/certifications_data.js";
import { VEILLE } from "../data/veille_data.js";
import { initI18n, onLanguageChange, count } from "./i18n.js";
import {
  sortByDate,
  renderProjects,
  renderVeille,
  renderCertifications,
  initProjectModal,
} from "./cards.js";
import { initUI } from "./ui.js";

/** Nombre de projets et d'articles mis en avant sur l'accueil (les plus récents). */
const HOME_PROJECTS = 2;
const HOME_VEILLE = 3;

const latestProjects = sortByDate(PROJECTS).slice(0, HOME_PROJECTS);
const latestVeille = sortByDate(VEILLE).slice(0, HOME_VEILLE);

const projectsSlot = document.getElementById("home-projects");
const veilleSlot = document.getElementById("home-veille");
const certificationsSlot = document.getElementById("certifications-list");
const projectsCount = document.getElementById("projects-count");
const veilleCount = document.getElementById("veille-count");
const skillsCount = document.getElementById("skills-count");

function render() {
  renderProjects(projectsSlot, latestProjects);
  renderVeille(veilleSlot, latestVeille);
  renderCertifications(certificationsSlot, CERTIFICATIONS);

  if (projectsCount) {
    projectsCount.textContent =
      PROJECTS.length === 1 ? count("projects.countOne", 1) : count("projects.countMany", PROJECTS.length);
  }

  if (veilleCount) {
    veilleCount.textContent =
      VEILLE.length === 1 ? count("veille.countOne", 1) : count("veille.countMany", VEILLE.length);
  }

  // Compté depuis la page : ajouter une carte de compétences suffit,
  // pas besoin de penser à mettre le chiffre à jour.
  if (skillsCount) {
    skillsCount.textContent = count("skills.count", document.querySelectorAll(".skill-card").length);
  }
}

initI18n();
initUI();
initProjectModal(PROJECTS);
render();
onLanguageChange(render);
