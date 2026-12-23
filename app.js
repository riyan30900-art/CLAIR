/* CLAIR — prototype de copilote du quotidien.
   Aucune IA distante ni action externe n'est appelée dans cette version.
   Les dossiers ne sont persistés que si l'utilisateur coche explicitement l'option locale. */
const STORAGE_KEY = "clair.dossiers.v1";
const form = document.querySelector("#dossier-form");
const titleInput = document.querySelector("#dossier-title");
const descriptionInput = document.querySelector("#dossier-description");
const domainInput = document.querySelector("#dossier-domain");
const priorityInput = document.querySelector("#dossier-priority");
const saveLocalInput = document.querySelector("#save-local");
const dossierList = document.querySelector("#dossier-list");
const dossierCount = document.querySelector("#dossier-count");
const taskOverview = document.querySelector("#task-overview-list");
const taskCount = document.querySelector("#task-count");
const feedback = document.querySelector("#creation-feedback");
const dialog = document.querySelector("#dossier-dialog");
const dialogContent = document.querySelector("#dialog-content");

let dossiers = [];
let currentDialogId = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
function readSavedDossiers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(item => item && typeof item.id === "string") : [];
  } catch {
    return [];
  }
}
function persistIfAllowed() {
  if (!saveLocalInput.checked) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dossiers));
    return true;
  } catch {
    feedback.hidden = false;
    feedback.textContent = "L'enregistrement local a échoué. Votre dossier reste visible pendant cette session, mais ne sera pas conservé après fermeture.";
    return false;
  }
}
function updateCount() {
  const count = dossiers.length;
  dossierCount.textContent = count + (count > 1 ? " dossiers" : " dossier");
}

function renderTasksOverview() {
  const pending = [];
  dossiers.forEach(dossier => (dossier.tasks || []).forEach((task, index) => {
    if (!task.done) pending.push({ dossier, task, index });
  }));
  taskCount.textContent = pending.length + (pending.length > 1 ? " étapes" : " étape");
  if (!pending.length) {
    taskOverview.innerHTML = '<div class="empty-state"><span>✓</span><b>Rien à faire pour le moment.</b><p>Les étapes de vos dossiers apparaîtront ici.</p></div>';
    return;
  }
  taskOverview.innerHTML = pending.map(item =>
    '<article class="task-overview-row">' +
      '<label class="task-overview-check"><input type="checkbox" data-complete-task data-dossier-id="' + escapeHtml(item.dossier.id) + '" data-task-index="' + item.index + '"><span>' + escapeHtml(item.task.text) + '</span></label>' +
      '<div class="task-overview-meta"><span>' + escapeHtml(item.dossier.title) + '</span><button type="button" class="small-text" data-open-task="' + escapeHtml(item.dossier.id) + '">Voir le dossier →</button></div>' +
    '</article>'
  ).join("");
}
function renderDossiers() {
  updateCount();
  renderTasksOverview();
  if (!dossiers.length) {
    dossierList.innerHTML = '<div class="empty-state"><span>◎</span><b>Votre espace est prêt.</b><p>Créez un premier dossier pour retrouver ici vos situations et leurs prochaines étapes.</p></div>';
    return;
  }
  dossierList.innerHTML = dossiers.map(dossier => {
    const done = (dossier.tasks || []).filter(task => task.done).length;
    const total = (dossier.tasks || []).length;
    return `<article class="dossier-card">
      <div class="dossier-card-top"><span class="dossier-category">${escapeHtml(dossier.domain)}</span><span class="dossier-date">${new Date(dossier.createdAt).toLocaleDateString("fr-FR")}</span></div>
      <h3>${escapeHtml(dossier.title)}</h3>
      <p>${escapeHtml(dossier.description)}</p>
      <div class="dossier-progress"><span>${done}/${total} étapes terminées</span><span class="progress-track"><i style="width:${total ? done / total * 100 : 0}%"></i></span></div>
      <div class="dossier-card-actions"><button type="button" class="small-primary" data-open="${escapeHtml(dossier.id)}">Ouvrir le dossier →</button><button type="button" class="small-text" data-delete="${escapeHtml(dossier.id)}">Supprimer</button></div>
    </article>`;
  }).join("");
}
function makeInitialTasks(domain, priority) {
  const tasks = [
    { text: "Clarifier le résultat que je souhaite obtenir", done: false },
    { text: "Rassembler les informations et documents utiles", done: false },
    { text: "Identifier la prochaine personne ou organisation à contacter", done: false },
    { text: "Définir une prochaine action et une date de suivi", done: false }
  ];
  if (priority !== "Pas de date précise") tasks.unshift({ text: "Vérifier s'il existe une échéance ou une urgence réelle", done: false });
  if (domain === "Démarches administratives" || domain === "Argent et contrats") {
    tasks.push({ text: "Vérifier les informations auprès d'une source ou d'un interlocuteur officiel", done: false });
  }
  return tasks;
}
function createDossier(event) {
  event.preventDefault();
  const description = descriptionInput.value.trim();
  if (!description) {
    descriptionInput.focus();
    return;
  }
  const title = titleInput.value.trim() || description.split(/[.!?\n]/)[0].slice(0, 62) || "Nouvelle situation";
  const dossier = {
    id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2),
    title,
    description,
    domain: domainInput.value,
    priority: priorityInput.value,
    createdAt: new Date().toISOString(),
    tasks: makeInitialTasks(domainInput.value, priorityInput.value),
    notes: []
  };
  dossiers.unshift(dossier);
  const saved = persistIfAllowed();
  renderDossiers();
  feedback.hidden = false;
  feedback.textContent = saved
    ? "Votre dossier a été créé et enregistré sur cet appareil. Vous pouvez maintenant organiser ses étapes."
    : "Votre dossier a été créé pour cette session. Il ne sera pas conservé après fermeture ou rechargement de la page.";
  titleInput.value = "";
  descriptionInput.value = "";
  domainInput.value = "À déterminer";
  priorityInput.value = "À déterminer";
  document.querySelector("#mes-dossiers").scrollIntoView({ behavior: "smooth" });
}
function openDossier(id) {
  const dossier = dossiers.find(item => item.id === id);
  if (!dossier) return;
  currentDialogId = id;
  const tasks = dossier.tasks || [];
  const completed = tasks.filter(task => task.done).length;
  dialogContent.innerHTML = `
    <div class="dialog-kicker">MON DOSSIER CLAIR</div>
    <h2 id="dossier-dialog-title">${escapeHtml(dossier.title)}</h2>
    <div class="dialog-meta">${escapeHtml(dossier.domain)} · Créé le ${new Date(dossier.createdAt).toLocaleDateString("fr-FR")}</div>
    <h3>Votre situation</h3><p class="dialog-description">${escapeHtml(dossier.description)}</p>
    <h3>Prochaines étapes <span class="task-counter">${completed}/${tasks.length}</span></h3>
    <div class="task-list">${tasks.map((task,index) => `<label class="task-row"><input type="checkbox" data-task="${index}" ${task.done ? "checked" : ""}><span>${escapeHtml(task.text)}</span></label>`).join("")}</div>
    <div class="add-task-row"><input id="new-task" maxlength="140" placeholder="Ajouter une étape…"><button type="button" id="add-task">Ajouter</button></div>
    <h3>Notes de suivi</h3>
    <textarea id="new-note" rows="3" placeholder="Une réponse reçue, un appel effectué, une information à ne pas oublier…"></textarea>
    <div class="dialog-actions">
      <button type="button" class="small-primary note-save" id="save-note">Ajouter cette note</button>
      <button type="button" class="small-secondary" id="export-dossier">Exporter mon dossier</button>
    </div>
    <div class="notes-list">${(dossier.notes || []).map(note => `<p><small>${new Date(note.createdAt).toLocaleString("fr-FR")}</small><br>${escapeHtml(note.text)}</p>`).join("")}</div>
    <p class="dialog-disclaimer">Les étapes proposées sont un point de départ générique, pas une analyse automatique de votre situation. Vérifiez les informations importantes avant d'agir.</p>
  `;
  dialog.showModal();
  dialogContent.querySelectorAll("[data-task]").forEach(input => input.addEventListener("change", () => {
    dossier.tasks[Number(input.dataset.task)].done = input.checked;
    persistIfAllowed();
    openDossier(id);
    renderDossiers();
  }));
  dialogContent.querySelector("#add-task").addEventListener("click", () => {
    const input = dialogContent.querySelector("#new-task");
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    dossier.tasks.push({ text, done: false });
    persistIfAllowed();
    openDossier(id);
    renderDossiers();
  });
  dialogContent.querySelector("#save-note").addEventListener("click", () => {
    const input = dialogContent.querySelector("#new-note");
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    dossier.notes.unshift({ text, createdAt: new Date().toISOString() });
    persistIfAllowed();
    openDossier(id);
    renderDossiers();
  });
  dialogContent.querySelector("#export-dossier").addEventListener("click", () => exportDossier(dossier));
}
function exportDossier(dossier) {
  const lines = [
    "DOSSIER CLAIR",
    dossier.title,
    "",
    "Domaine : " + dossier.domain,
    "Priorité indiquée : " + dossier.priority,
    "Créé le : " + new Date(dossier.createdAt).toLocaleString("fr-FR"),
    "",
    "SITUATION",
    dossier.description,
    "",
    "ÉTAPES"
  ];
  (dossier.tasks || []).forEach((task, index) => {
    lines.push((task.done ? "[x] " : "[ ] ") + (index + 1) + ". " + task.text);
  });
  lines.push("", "NOTES DE SUIVI");
  (dossier.notes || []).forEach(note => {
    lines.push("- " + new Date(note.createdAt).toLocaleString("fr-FR") + " : " + note.text);
  });
  lines.push("", "Export généré par CLAIR. Vérifiez les informations importantes avant toute démarche.");
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "clair-dossier-" + new Date(dossier.createdAt).toISOString().slice(0, 10) + ".txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function deleteDossier(id) {
  const dossier = dossiers.find(item => item.id === id);
  if (!dossier || !window.confirm("Supprimer définitivement ce dossier de cet appareil ?")) return;
  dossiers = dossiers.filter(item => item.id !== id);
  try {
    if (saveLocalInput.checked) localStorage.setItem(STORAGE_KEY, JSON.stringify(dossiers));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
  renderDossiers();
  feedback.hidden = false;
  feedback.textContent = "Le dossier a été supprimé de cet espace.";
}
form.addEventListener("submit", createDossier);

taskOverview.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-complete-task]");
  if (!checkbox) return;
  const dossier = dossiers.find(item => item.id === checkbox.dataset.dossierId);
  const task = dossier && dossier.tasks[Number(checkbox.dataset.taskIndex)];
  if (!task) return;
  task.done = checkbox.checked;
  persistIfAllowed();
  renderDossiers();
});
taskOverview.addEventListener("click", event => {
  const button = event.target.closest("[data-open-task]");
  if (button) openDossier(button.dataset.openTask);
});
dossierList.addEventListener("click", event => {
  const openButton = event.target.closest("[data-open]");
  const deleteButton = event.target.closest("[data-delete]");
  if (openButton) openDossier(openButton.dataset.open);
  if (deleteButton) deleteDossier(deleteButton.dataset.delete);
});
dialog.addEventListener("close", () => { currentDialogId = null; });
saveLocalInput.addEventListener("change", () => {
  feedback.hidden = false;
  if (saveLocalInput.checked) {
    const saved = persistIfAllowed();
    feedback.textContent = saved
      ? "L'enregistrement est activé : vos dossiers et leurs modifications seront conservés sur cet appareil."
      : "Le navigateur n'a pas autorisé l'enregistrement. Vos dossiers restent temporaires.";
  } else {
    let confirmed = true;
    try {
      if (localStorage.getItem(STORAGE_KEY)) {
        confirmed = window.confirm("Désactiver l'enregistrement et supprimer les dossiers conservés sur cet appareil ? Ils resteront visibles jusqu'à la fermeture de cette session.");
      }
      if (confirmed) {
        localStorage.removeItem(STORAGE_KEY);
        feedback.textContent = "L'enregistrement est désactivé. Les dossiers ne sont conservés que pendant cette session.";
      } else {
        saveLocalInput.checked = true;
        feedback.textContent = "L'enregistrement reste activé. Aucun dossier n'a été supprimé.";
      }
    } catch {
      saveLocalInput.checked = true;
      feedback.textContent = "Le navigateur n'a pas permis de modifier le stockage local.";
    }
  }
});
dossiers = readSavedDossiers();
if (dossiers.length) saveLocalInput.checked = true;
renderDossiers();
