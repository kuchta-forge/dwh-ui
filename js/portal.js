import { navigation, organizationUrl } from "./portal-config.js";
import { initializeDeployment } from "./deployment-plan.js";

function icon(name, classes = "") {
  return `<svg class="icon ${classes}" aria-hidden="true"><use href="./assets/icons.svg#${name}"></use></svg>`;
}

function setDestination(link, href) {
  link.href = href;
  if (!href.startsWith("#")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

setDestination(document.querySelector("#organization"), organizationUrl);

const sidebar = document.querySelector("#navigation");
const overviewLinks = document.querySelector("#overview-links");

for (const item of navigation) {
  const internal = item.href.startsWith("#");
  const link = document.createElement("a");
  link.className = "nav-link";
  link.innerHTML = `${icon(item.icon)}<span>${item.label}</span>${internal ? "" : icon("external", "end-icon")}`;
  setDestination(link, item.href);
  sidebar.append(link);

  if (item.title) {
    const card = document.createElement("a");
    card.className = internal ? "overview-card featured" : "overview-card";
    card.innerHTML = `
      <span class="card-icon">${icon(item.icon)}</span>
      <div><h2>${item.title}</h2><p>${item.description}</p></div>
      ${icon(internal ? "arrow" : "external", "card-direction")}
    `;
    setDestination(card, item.href);
    overviewLinks.append(card);
  }
}

const overview = document.querySelector("#overview-page");
const deployment = document.querySelector("#deployment-page");

function showPage(moveFocus = false) {
  const activePage = location.hash === "#deployment" ? deployment : overview;
  overview.hidden = activePage !== overview;
  deployment.hidden = activePage !== deployment;

  const activeHash = activePage === deployment ? "#deployment" : "#overview";
  for (const link of sidebar.querySelectorAll('a[href^="#"]')) {
    if (link.hash === activeHash) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  const heading = activePage.querySelector("h1");
  document.title = activePage === overview ? "DWH Platform · Kuchta Forge" : "Deployment · DWH Platform";
  if (moveFocus) heading.focus();
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#main-content").focus();
});

initializeDeployment();
showPage();
window.addEventListener("hashchange", () => showPage(true));
