const grid = document.getElementById("projectGrid");
const emptyNote = document.getElementById("emptyNote");
const dialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");

function safeText(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderProjects(filter = "all") {
  const shown = projects.filter(project => filter === "all" || project.category === filter);
  grid.innerHTML = shown.map((project, index) => `
    <button class="project-card" type="button" data-id="${safeText(project.id)}" style="--delay:${index * 70}ms">
      <span class="project-image-wrap">
        <img src="${safeText(project.image)}" alt="${safeText(project.title)}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.hidden=false">
        <span class="image-fallback" hidden>ADD<br>PROJECT<br>IMAGE</span>
        <span class="project-number">QUEST_${String(index + 1).padStart(2, "0")}</span>
        <span class="project-open">↗</span>
      </span>
      <span class="project-info"><span class="project-type">${safeText(project.type)} · ${safeText(project.year)}</span>
      <span class="project-title">${safeText(project.title)}</span><span class="project-cta">OPEN MISSION FILE +</span></span>
    </button>
  `).join("");
  emptyNote.hidden = shown.length > 0;
  grid.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => openProject(card.dataset.id));
  });
}

function openProject(id) {
  const p = projects.find(project => project.id === id);
  if (!p) return;
  dialogContent.innerHTML = `
    <p class="tiny-label">MISSION FILE / ${safeText(p.year)} / ${safeText(p.type)}</p>
    <h2>${safeText(p.title)}</h2>
    <img class="dialog-image" src="${safeText(p.image)}" alt="${safeText(p.title)}"
      onerror="this.style.display='none'">
    <p>${safeText(p.description)}</p>
    <div class="dialog-meta"><b>MY ROLE</b><span>${safeText(p.role)}</span></div>
    <div class="dialog-meta"><b>TOOLS</b><span>${safeText(p.tools)}</span></div>
    <div class="dialog-meta"><b>NOTE</b><span>${safeText(p.note)}</span></div>
  `;
  dialog.showModal();
}

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProjects(button.dataset.filter);
});

const toast = document.getElementById("toast");
let secretCount = 0;
document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  secretCount++;
  if (secretCount >= 3) {
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2300);
    secretCount = 0;
  } else {
    document.getElementById("start").scrollIntoView({ behavior: "smooth" });
  }
});

// Sound button is deliberately a visual toggle only; no audio file is required.
document.getElementById("soundToggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const isOn = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(isOn));
  button.textContent = isOn ? "♫ SOUND: ON" : "♫ SOUND: OFF";
});

renderProjects();
