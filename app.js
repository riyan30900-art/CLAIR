const problemInput = document.querySelector("#problem");
const responseBox = document.querySelector("#response");
const sendButton = document.querySelector("#send");
const guidedBox = document.querySelector("#guided-dialogue");
const guidedStart = document.querySelector("#guided-start");

let conversation = [];
let isSending = false;

function addChatMessage(role, text) {
  const item = document.createElement("div");
  item.className = "chat-message " + (role === "user" ? "chat-user" : "chat-assistant");
  const label = document.createElement("strong");
  label.textContent = role === "user" ? "Vous" : "CLAIR";
  const content = document.createElement("p");
  content.textContent = text;
  item.append(label, content);
  responseBox.append(item);
  responseBox.hidden = false;
  item.scrollIntoView({ behavior: "smooth", block: "nearest" });
  return item;
}

function setSending(sending) {
  isSending = sending;
  sendButton.disabled = sending;
  sendButton.textContent = sending ? "CLAIR réfléchit…" : "Envoyer";
  sendButton.setAttribute("aria-busy", String(sending));
}

async function sendToClair(text) {
  const message = text.trim();
  if (!message || isSending) return;

  guidedBox.hidden = true;
  conversation.push({ role: "user", content: message });
  addChatMessage("user", message);
  problemInput.value = "";
  setSending(true);

  const waiting = addChatMessage("assistant", "Je prends connaissance de votre message…");
  waiting.classList.add("chat-waiting");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation.slice(-16) })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Le service est momentanément indisponible.");
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error("CLAIR n'a pas reçu de réponse exploitable.");
    }
    waiting.remove();
    conversation.push({ role: "assistant", content: data.reply });
    addChatMessage("assistant", data.reply);
  } catch (error) {
    waiting.remove();
    const message = error.message.includes("Failed to fetch")
      ? "Je n'arrive pas à joindre le serveur de CLAIR. L'assistant nécessite un déploiement avec son serveur sécurisé ; GitHub Pages seul ne peut pas exécuter l'IA."
      : error.message;
    addChatMessage("assistant", message);
  } finally {
    setSending(false);
    problemInput.focus();
  }
}

const guidedQuestions = [
  { title: "Pour commencer, qu'est-ce qui se rapproche le plus de votre situation ?", help: "Choisissez une réponse approximative. Vous pourrez expliquer autrement ensuite.", options: ["Un courrier ou un document que je ne comprends pas", "Une personne ou un organisme me pose problème", "Une question d'argent ou de paiement", "Mon travail ou mon employeur", "Mon logement ou mon propriétaire", "Un achat, un service ou un abonnement", "Autre chose", "Je ne sais pas"] },
  { title: "Qu'est-ce qui s'est passé concrètement ?", help: "Racontez-le avec vos mots, même dans le désordre.", free: true },
  { title: "Qu'est-ce qui vous inquiète le plus aujourd'hui ?", help: "Qu'est-ce qui vous gêne ou vous préoccupe le plus ?", free: true },
  { title: "Y a-t-il une date ou une urgence à prendre en compte ?", help: "Par exemple un délai écrit, une convocation, une menace ou une situation qui s'aggrave.", options: ["Oui, il y a une date limite ou un délai écrit", "Oui, la situation peut s'aggraver rapidement", "Non, pas à ma connaissance", "Je ne sais pas"] }
];
let guidedAnswers = [];
let guidedStep = 0;

function startGuided() {
  guidedAnswers = [];
  guidedStep = 0;
  responseBox.hidden = true;
  guidedBox.hidden = false;
  renderGuidedQuestion();
  guidedBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function renderGuidedQuestion() {
  guidedBox.replaceChildren();
  const question = guidedQuestions[guidedStep];
  const progress = document.createElement("div");
  progress.className = "guided-progress";
  progress.textContent = "ÉTAPE " + (guidedStep + 1) + " SUR " + guidedQuestions.length;
  const title = document.createElement("h3");
  title.textContent = question.title;
  const help = document.createElement("p");
  help.className = "guided-help";
  help.textContent = question.help;
  guidedBox.append(progress, title, help);

  if (question.options) {
    const choices = document.createElement("div");
    choices.className = "guided-options";
    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "guided-option";
      button.textContent = option;
      button.addEventListener("click", () => saveGuidedAnswer(option));
      choices.append(button);
    });
    guidedBox.append(choices);
  }
  if (question.free) {
    const area = document.createElement("textarea");
    area.rows = 3;
    area.className = "guided-text";
    area.placeholder = "Écrivez ici, avec vos mots…";
    area.setAttribute("aria-label", question.title);
    const submit = document.createElement("button");
    submit.type = "button";
    submit.className = "guided-next";
    submit.textContent = "Continuer →";
    submit.addEventListener("click", () => saveGuidedAnswer(area.value.trim() || "Je ne sais pas"));
    guidedBox.append(area, submit);
  }
  const controls = document.createElement("div");
  controls.className = "guided-controls";
  const skip = document.createElement("button");
  skip.type = "button";
  skip.className = "text-button";
  skip.textContent = "Je ne sais pas / passer";
  skip.addEventListener("click", () => saveGuidedAnswer("Je ne sais pas"));
  controls.append(skip);
  if (guidedStep > 0) {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "text-button";
    back.textContent = "← Question précédente";
    back.addEventListener("click", () => { guidedStep--; renderGuidedQuestion(); });
    controls.append(back);
  }
  guidedBox.append(controls);
}
function saveGuidedAnswer(answer) {
  guidedAnswers[guidedStep] = answer;
  guidedStep++;
  if (guidedStep < guidedQuestions.length) {
    renderGuidedQuestion();
    return;
  }
  const summary = guidedQuestions.map((question, index) =>
    question.title + "\n" + (guidedAnswers[index] || "Non précisé")
  ).join("\n\n");
  guidedBox.hidden = true;
  sendToClair("Je ne sais pas bien expliquer mon problème. Aidez-moi à comprendre à partir de ces éléments :\n\n" + summary);
}

sendButton.addEventListener("click", () => sendToClair(problemInput.value));
problemInput.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") sendButton.click();
});
guidedStart.addEventListener("click", startGuided);

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => {
    problemInput.value = "J'ai une question concernant : " + button.dataset.topic.toLowerCase() + ". ";
    problemInput.focus();
    document.querySelector("#assistant").scrollIntoView({ behavior: "smooth" });
  });
});
