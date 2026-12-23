/* CLAIR — assistant d'orientation local, sans API externe.
   Les messages restent dans la mémoire de cette page et ne sont pas envoyés à un serveur IA. */
const problemInput = document.querySelector("#problem");
const responseBox = document.querySelector("#response");
const sendButton = document.querySelector("#send");
const guidedBox = document.querySelector("#guided-dialogue");
const guidedStart = document.querySelector("#guided-start");

const domains = {
  logement: {
    label: "Logement",
    keywords: ["logement","propriétaire","proprietaire","locataire","loyer","bail","caution","dépôt de garantie","depot de garantie","expulsion","logement","voisin","réparation","reparation","état des lieux","etat des lieux"],
    question: "Pour mieux vous orienter, qu'est-ce qui se rapproche le plus de votre problème ?",
    options: ["Une caution ou un dépôt de garantie", "Un loyer ou des charges", "Des réparations ou un logement dégradé", "Un bail, un préavis ou une expulsion", "Un voisin ou le voisinage", "Autre chose / je ne sais pas"],
    intro: "Les difficultés de logement dépendent notamment de votre statut, du type de logement et des échanges déjà intervenus. Gardez les documents utiles (bail, état des lieux, courriers, photos), sans transmettre ici de données personnelles.",
    next: "Notez les dates importantes et privilégiez les échanges écrits avec la personne concernée. Pour un premier éclairage neutre, contactez l'ADIL de votre département ; elle informe gratuitement sur les questions de logement.",
    sources: [["Service-Public — dépôt de garantie","https://www.service-public.gouv.fr/particuliers/vosdroits/F31269"],["ANIL — information logement","https://www.anil.org/"],["Trouver son ADIL","https://www.anil.org/lanil-et-les-adil/votre-adil/"]]
  },
  travail: {
    label: "Travail",
    keywords: ["travail","employeur","salarié","salarie","salaire","paie","fiche de paie","contrat","licenciement","démission","demission","heures","congé","conge","harcèlement","harcelement","collègue","collegue","rupture","prud'hommes","prudhommes"],
    question: "Quel est le sujet principal ?",
    options: ["Un salaire, une prime ou des heures", "Mon contrat ou mes horaires", "Une sanction ou une rupture du contrat", "Mes conditions de travail ou une situation avec quelqu'un", "Un arrêt, un congé ou une absence", "Autre chose / je ne sais pas"],
    intro: "En droit du travail, le statut (salarié, agent public, indépendant), le contrat, la convention collective et les dates peuvent changer l'analyse. Conservez contrat, bulletins de paie, plannings et échanges utiles.",
    next: "Évitez de prendre une décision précipitée (démission, signature d'un document ou abandon de poste) sans avoir compris ses conséquences. Vous pouvez commencer par vérifier les informations sur le Code du travail numérique ou demander conseil à un interlocuteur compétent.",
    sources: [["Code du travail numérique","https://code.travail.gouv.fr/"],["Service-Public — travail","https://www.service-public.gouv.fr/particuliers"],["Ministère du Travail","https://travail-emploi.gouv.fr/"]]
  },
  banque: {
    label: "Banque",
    keywords: ["banque","banquier","compte","carte bancaire","carte","virement","prélèvement","prelevement","frais bancaire","découvert","decouvert","crédit","credit","surendettement","paiement","fraude","arnaque","opération","operation"],
    question: "De quelle difficulté s'agit-il principalement ?",
    options: ["Une opération que je ne reconnais pas / une fraude", "Des frais ou un découvert", "Un compte bloqué ou clôturé", "Un crédit ou des difficultés de remboursement", "Un virement ou un paiement", "Autre chose / je ne sais pas"],
    intro: "Pour une difficulté bancaire, distinguez bien une opération non autorisée, un désaccord commercial et une difficulté financière : les démarches ne sont pas les mêmes. Ne communiquez jamais vos codes, mots de passe ou numéros complets de carte.",
    next: "Si vous suspectez une fraude en cours, contactez immédiatement votre banque par ses coordonnées officielles (application ou site saisi vous-même), faites opposition si nécessaire et conservez les preuves. Pour les autres litiges, commencez par une réclamation écrite à la banque puis vérifiez la procédure de médiation applicable.",
    sources: [["Banque de France — particuliers","https://www.banque-france.fr/"],["ACPR — Info Banque-Assurance","https://acpr.banque-france.fr/fr/a-votre-service/particuliers/info-banque-assurance"],["Service-Public","https://www.service-public.gouv.fr/particuliers"]]
  },
  assurance: {
    label: "Assurance",
    keywords: ["assurance","assureur","sinistre","indemnisation","indemnité","indemnite","expertise","franchise","résiliation","resiliation","contrat d'assurance","garantie","dégât des eaux","degat des eaux","accident"],
    question: "Qu'est-ce qui vous pose problème avec l'assurance ?",
    options: ["Un sinistre déclaré mais pas réglé", "Une indemnisation trop faible ou refusée", "Une résiliation ou un contrat", "Une expertise ou une garantie contestée", "Une cotisation ou un prélèvement", "Autre chose / je ne sais pas"],
    intro: "La réponse dépend du contrat, de la garantie invoquée, des circonstances du sinistre et des échanges avec l'assureur. Gardez le contrat, les conditions générales, la déclaration, les photos, l'expertise et les courriers.",
    next: "Demandez à l'assureur une explication écrite et précise de sa position, en vous référant au contrat. Si la réclamation n'aboutit pas, vérifiez les conditions de saisine du médiateur compétent pour votre contrat.",
    sources: [["Médiation de l'Assurance","https://www.mediation-assurance.org/"],["ACPR — Info Banque-Assurance","https://acpr.banque-france.fr/fr/a-votre-service/particuliers/info-banque-assurance"],["Service-Public","https://www.service-public.gouv.fr/particuliers"]]
  },
  administratif: {
    label: "Administratif",
    keywords: ["administration","administratif","préfecture","prefecture","caf","cpam","mairie","impôt","impot","impôts","impots","amende","titre de séjour","titre de sejour","rsa","aide","allocation","courrier officiel","démarche","demarche","dossier"],
    question: "Qu'est-ce qui vous bloque dans votre démarche ?",
    options: ["J'ai reçu un courrier ou une décision", "Mon dossier n'avance pas", "Une aide ou une prestation est refusée / suspendue", "Je n'arrive pas à faire une démarche", "Je veux contester une décision", "Autre chose / je ne sais pas"],
    intro: "Les démarches administratives dépendent de l'organisme, de la décision et parfois d'un délai indiqué dans le courrier. Regardez le nom de l'organisme, la date, l'objet et les voies/délais de recours mentionnés. Ne partagez pas vos références personnelles ici.",
    next: "Conservez le courrier complet et son enveloppe ou la preuve de réception. Si une décision est contestée, ne laissez pas passer le délai mentionné : demandez rapidement une aide adaptée si vous ne comprenez pas comment agir.",
    sources: [["Service-Public — démarches des particuliers","https://www.service-public.gouv.fr/particuliers"],["Défenseur des droits","https://www.defenseurdesdroits.fr/"],["Justice.fr","https://www.justice.fr/"]]
  },
  consommation: {
    label: "Consommation",
    keywords: ["achat","commande","livraison","vendeur","magasin","produit","remboursement","garantie légale","abonnement","résiliation","resiliation","opérateur","operateur","internet","téléphone","telephone","facture","consommateur","consommation","service"],
    question: "Quel type de problème rencontrez-vous ?",
    options: ["Un achat ou une livraison", "Un produit défectueux ou une garantie", "Un abonnement ou une résiliation", "Une facture ou un service mal exécuté", "Un professionnel ne répond pas", "Autre chose / je ne sais pas"],
    intro: "Pour un litige de consommation, identifiez le professionnel, la date d'achat ou de souscription, ce qui était prévu et ce qui s'est réellement passé. Gardez facture, confirmation de commande et échanges.",
    next: "Commencez par adresser une réclamation écrite au professionnel et conservez-en la preuve. Si le litige persiste, SignalConso peut vous orienter et transmettre un signalement à l'entreprise ou à l'administration compétente.",
    sources: [["SignalConso","https://signal.conso.gouv.fr/fr"],["DGCCRF — consommation","https://www.economie.gouv.fr/dgccrf"],["Service-Public","https://www.service-public.gouv.fr/particuliers"]]
  }
};

let history = [];
let currentDomain = null;
let stage = "start";
let firstDescription = "";
let selectedIssue = "";

function addMessage(role, text, links = []) {
  const item = document.createElement("div");
  item.className = "chat-message " + (role === "user" ? "chat-user" : "chat-assistant");
  const label = document.createElement("strong");
  label.textContent = role === "user" ? "Vous" : "CLAIR · ORIENTATION";
  const content = document.createElement("p");
  content.textContent = text;
  item.append(label, content);
  if (links.length) {
    const list = document.createElement("ul");
    list.className = "clair-source-list";
    links.forEach(([name, url]) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = name + " ↗";
      li.append(a); list.append(li);
    });
    item.append(list);
  }
  responseBox.append(item);
  responseBox.hidden = false;
  item.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function setSending(value) {
  sendButton.disabled = value;
  sendButton.textContent = value ? "Un instant…" : "Envoyer";
}
function scoreDomain(text) {
  const normalized = text.toLocaleLowerCase("fr");
  let best = null, bestScore = 0;
  for (const [key, config] of Object.entries(domains)) {
    const score = config.keywords.reduce((sum, word) => sum + (normalized.includes(word) ? (word.includes(" ") ? 2 : 1) : 0), 0);
    if (score > bestScore) { best = key; bestScore = score; }
  }
  return bestScore >= 1 ? best : null;
}
function goBack() {
  if (stage === "urgency") {
    stage = "details";
    showFreeQuestion("Modifiez votre description si nécessaire.", "Vous pouvez corriger ou compléter votre réponse précédente.", value => {
      pendingDetails = value;
      askUrgency();
    });
  } else if (stage === "details") {
    stage = "issue";
    showChoices(domains[currentDomain].question, "Vous pouvez modifier le type de problème.", domains[currentDomain].options, issue => {
      selectedIssue = issue;
      stage = "details";
      showFreeQuestion("Pouvez-vous me raconter un peu ce qui s'est passé ?", "Vous pouvez corriger ou compléter votre réponse.", value => {
        pendingDetails = value;
        askUrgency();
      });
    });
  } else if (stage === "issue") {
    stage = "domain";
    showChoices("Souhaitez-vous changer de domaine ?", "Choisissez le domaine qui correspond le mieux à votre situation.", ["Logement","Travail","Banque","Assurance","Administratif","Consommation"], chooseDomain);
  }
}
function addNavigationControls(container) {
  if (!currentDomain || !["issue","details","urgency"].includes(stage)) return;
  const nav = document.createElement("div");
  nav.className = "guided-navigation";
  const back = document.createElement("button");
  back.type = "button"; back.className = "text-button"; back.textContent = "← Corriger ma réponse précédente";
  back.addEventListener("click", goBack);
  const change = document.createElement("button");
  change.type = "button"; change.className = "text-button"; change.textContent = "Changer de sujet";
  change.addEventListener("click", () => {
    stage = "domain";
    showChoices("De quel domaine souhaitez-vous parler ?", "Votre conversation précédente reste visible.", ["Logement","Travail","Banque","Assurance","Administratif","Consommation"], chooseDomain);
  });
  nav.append(back,change);
  container.append(nav);
}
function showChoices(title, help, options, callback) {
  guidedBox.replaceChildren();
  guidedBox.hidden = false;
  const heading = document.createElement("h3"); heading.textContent = title;
  const note = document.createElement("p"); note.className = "guided-help"; note.textContent = help;
  const choices = document.createElement("div"); choices.className = "guided-options";
  options.forEach(option => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "guided-option"; button.textContent = option;
    button.addEventListener("click", () => { guidedBox.hidden = true; callback(option); });
    choices.append(button);
  });
  const skip = document.createElement("button");
  skip.type = "button"; skip.className = "text-button"; skip.textContent = "Je ne sais pas / passer";
  skip.addEventListener("click", () => { guidedBox.hidden = true; callback("Je ne sais pas"); });
  guidedBox.append(heading,note,choices,skip);\n  addNavigationControls(guidedBox);
}
function showFreeQuestion(title, help, callback) {
  guidedBox.replaceChildren(); guidedBox.hidden = false;
  const heading = document.createElement("h3"); heading.textContent = title;
  const note = document.createElement("p"); note.className = "guided-help"; note.textContent = help;
  const area = document.createElement("textarea"); area.rows = 3; area.className = "guided-text";
  area.placeholder = "Écrivez ici, avec vos mots…"; area.setAttribute("aria-label", title);
  const next = document.createElement("button"); next.type = "button"; next.className = "guided-next"; next.textContent = "Continuer →";
  next.addEventListener("click", () => { const value = area.value.trim(); if (!value) { area.focus(); return; } guidedBox.hidden = true; callback(value); });
  const skip = document.createElement("button"); skip.type = "button"; skip.className = "text-button"; skip.textContent = "Je ne sais pas / passer";
  skip.addEventListener("click", () => { guidedBox.hidden = true; callback("Je ne sais pas"); });
  guidedBox.append(heading,note,area,next,skip);\n  addNavigationControls(guidedBox);
}
function isUrgent(text) {
  return /(danger immédiat|me menace|violence|frappe|agression|suicide|me faire du mal|urgence médicale|expulsion demain|expulsé demain|coupure aujourd'hui|fraude en cours|carte utilisée maintenant)/i.test(text);
}
function begin(text) {
  firstDescription = text;
  const match = scoreDomain(text);
  if (isUrgent(text)) {
    addMessage("assistant","Ce que vous décrivez peut nécessiter une aide immédiate. Si une personne est en danger ou a besoin de soins urgents, contactez les services d'urgence sans attendre. Ne restez pas seul face à la situation. Pour une fraude bancaire en cours, contactez immédiatement votre banque par un canal officiel.");
  }
  if (!match) {
    stage = "domain";
    showChoices("Je vais vous aider à trouver le bon point de départ.", "Même si vous hésitez, choisissez ce qui s'en rapproche le plus. Vous pouvez aussi répondre « je ne sais pas ».", ["Logement","Travail","Banque","Assurance","Administratif","Consommation","Autre chose / je ne sais pas"], chooseDomain);
    return;
  }
  chooseDomain(match);
}
function chooseDomain(value) {
  const key = domains[value] ? value : Object.keys(domains).find(k => domains[k].label.toLowerCase() === String(value).toLowerCase());
  if (!key) {
    showFreeQuestion("Qu'est-ce qui s'est passé en dernier ?", "Un événement, un appel, un courrier ou une décision suffit pour commencer.", finishUnknown);
    return;
  }
  startDomainFlow(key);
}
function finishUnknown(details) {
  addMessage("assistant","Merci. Je ne parviens pas encore à rattacher votre situation à un domaine précis, et je préfère ne pas deviner. Vous pouvez commencer par conserver les documents ou messages liés à l'événement et noter les dates. Si vous avez reçu un courrier officiel, regardez l'organisme expéditeur, la date et les éventuels délais. Vous pouvez aussi reformuler votre problème avec une phrase simple : « Je voulais…, mais… » ou « Depuis…, il se passe… ». Si vous le souhaitez, choisissez l'un des six domaines pour que je vous guide.");
  stage = "start";
}
function finishDomain(details, urgency) {
  const d = domains[currentDomain];
  const urgent = urgency.startsWith("Oui");
  const summary = "Voici ce que j'ai compris : vous évoquez un problème concernant " + d.label.toLowerCase() + " (" + selectedIssue.toLowerCase() + "). Vous expliquez : « " + details + " ». " + (urgency === "Je ne sais pas" ? "Le caractère urgent reste à vérifier. " : urgency + ". ");
  let guidance = d.intro + "\n\n" + d.next;
  let links = d.sources;
  if (currentDomain === "banque" && /opération|fraude/i.test(selectedIssue)) {
    guidance = `Si vous ne reconnaissez pas un paiement par carte, la priorité est de sécuriser la carte. Si elle peut encore être utilisée, faites opposition immédiatement auprès de votre banque par son application ou ses coordonnées officielles. Ensuite, contestez par écrit les opérations que vous n'avez pas autorisées et gardez la preuve de votre opposition et de votre réclamation.

La banque doit en principe rembourser une opération non autorisée dans les conditions prévues par la loi, mais les circonstances et les exceptions doivent être examinées. Je ne peux pas confirmer votre droit au remboursement sans ces éléments.`;
    links = [["Service-Public — Fraude à la carte bancaire","https://www.service-public.gouv.fr/particuliers/vosdroits/F31324"],["Banque de France","https://www.banque-france.fr/"],["ACPR — Info Banque-Assurance","https://acpr.banque-france.fr/fr/a-votre-service/particuliers/info-banque-assurance"]];
  } else if (currentDomain === "assurance" && /indemnisation|sinistre|garantie/i.test(selectedIssue)) {
    guidance = `Commencez par identifier précisément la position de l'assureur : refus total, indemnisation partielle, franchise, exclusion invoquée ou demande de pièces. Relisez les garanties et exclusions du contrat, puis demandez une explication écrite faisant référence à la clause appliquée. En cas de désaccord persistant, la démarche passe généralement par l'interlocuteur habituel puis le service réclamation de l'assureur avant d'envisager la médiation.

La couverture dépend du contrat et des circonstances : un refus n'est pas automatiquement valable ni automatiquement abusif.`;
    links = [["Service-Public — Litige avec l'assurance habitation","https://www.service-public.gouv.fr/particuliers/vosdroits/F3050"],["Médiation de l'Assurance","https://www.mediation-assurance.org/"]];
  } else if (currentDomain === "administratif" && /courrier|décision|contester/i.test(selectedIssue)) {
    guidance = `Conservez la décision complète et repérez sa date de notification, l'organisme qui l'a prise ainsi que les mentions « voies et délais de recours ». Selon le domaine, il peut exister un recours gracieux, hiérarchique ou un recours administratif préalable obligatoire (RAPO). N'envoyez pas un recours au hasard et ne partez pas du principe que le délai est toujours de deux mois : certaines décisions suivent des règles particulières.

Si le délai est proche ou si la décision a un effet important, faites vérifier rapidement la voie de recours adaptée.`;
    links = [["Service-Public — Recours administratif et RAPO","https://www.service-public.gouv.fr/particuliers/vosdroits/F2474"],["Service-Public — Saisir le juge administratif","https://www.service-public.gouv.fr/particuliers/vosdroits/F2478"],["Défenseur des droits","https://www.defenseurdesdroits.fr/"]];
  }
  addMessage("assistant", summary + "\n\n" + guidance + (urgent ? "\n\nComme vous signalez une échéance ou une aggravation, faites vérifier rapidement votre situation par un interlocuteur humain compétent. Je ne peux pas calculer un délai sans connaître le document et les faits exacts." : "") + "\n\nLimite importante : cette première orientation repose sur vos réponses et ne constitue pas une vérification juridique personnalisée. Les règles et délais précis doivent être contrôlés à partir de votre situation et des sources officielles.", links);
  stage = "start";
  currentDomain = null;
  pendingDetails = "";
}
function detectIssue(domainKey, text) {
  const value = text.toLocaleLowerCase("fr");
  const rules = {
    logement: [["caution","dépôt de garantie"],["loyer","charges"],["réparation","logement dégradé"],["bail","préavis","expulsion"],["voisin","voisinage"]],
    travail: [["salaire","paie","heures","prime"],["contrat","horaires"],["licenciement","sanction","démission","rupture"],["harcèlement","conditions de travail","collègue"],["arrêt","congé","absence"]],
    banque: [["fraude","opération inconnue","paiement non autorisé","carte volée"],["frais","découvert"],["compte bloqué","clôturé"],["crédit","remboursement","surendettement"],["virement","paiement"]],
    assurance: [["sinistre","dégât des eaux"],["indemnisation","refus","remboursement"],["résiliation","contrat"],["expertise","garantie"],["cotisation","prélèvement"]],
    administratif: [["courrier","décision","notification"],["dossier","n'avance","bloqué"],["refus","suspension","prestation"],["démarche","formulaire"],["contester","recours"]],
    consommation: [["achat","commande","livraison"],["défectueux","garantie","panne"],["abonnement","résiliation"],["facture","service"],["professionnel","vendeur","répond pas"]]
  };
  const options = domains[domainKey].options;
  let best=-1, score=0;
  (rules[domainKey]||[]).forEach((group,i)=>{
    const current=group.reduce((n,word)=>n+(value.includes(word)?1:0),0);
    if(current>score){score=current;best=i;}
  });
  return score ? options[best] : null;
}
function askUrgency() {
  stage="urgency";
  showChoices("Y a-t-il une date limite ou une urgence ?", "Vous pouvez aussi écrire une date ou expliquer ce qui vous inquiète.", ["Oui, une date est indiquée dans un courrier","Oui, la situation s'aggrave rapidement","Non, pas à ma connaissance","Je ne sais pas"], urgency=>finishDomain(pendingDetails,urgency));
}
let pendingDetails = "";
function startDomainFlow(key) {
  currentDomain=key; stage="issue";
  const d=domains[key];
  showChoices(d.question,"Choisissez une réponse approximative, ou écrivez-la librement dans le champ principal.",d.options,issue=>{
    selectedIssue=issue;
    stage="details";
    showFreeQuestion("Pouvez-vous me raconter un peu ce qui s'est passé ?","Par exemple : qui est concerné, ce qui a été dit ou fait, et depuis quand. N'indiquez pas de nom complet ni de numéro personnel.",details=>{
      pendingDetails=details;
      askUrgency();
    });
  });
}
function sendLocal(text) {
  const message=text.trim();
  if(!message) return;
  addMessage("user",message);
  problemInput.value="";
  if(stage==="start") {
    begin(message);
    return;
  }
  const detected=scoreDomain(message);
  if(currentDomain && detected && detected!==currentDomain) {
    addMessage("assistant","Je comprends que vous souhaitez peut-être parler d'un autre sujet. On peut changer de sujet sans perdre les messages précédents. Je reprends donc sur : "+domains[detected].label+".");
    startDomainFlow(detected);
    return;
  }
  if(stage==="domain") {
    const key=Object.keys(domains).find(k=>domains[k].label.toLowerCase()===message.toLowerCase());
    if(key) startDomainFlow(key);
    else if(/je ne sais pas|autre/i.test(message)) finishUnknown(message);
    else {
      const match=scoreDomain(message);
      if(match) startDomainFlow(match);
      else showChoices("Quel domaine correspond le mieux ?", "Si vous hésitez, choisissez « autre chose ».",["Logement","Travail","Banque","Assurance","Administratif","Consommation","Autre chose / je ne sais pas"],chooseDomain);
    }
    return;
  }
  if(stage==="issue") {
    const match=detectIssue(currentDomain,message);
    selectedIssue=match||message;
    stage="details";
    showFreeQuestion("Pouvez-vous me raconter un peu ce qui s'est passé ?","Vous pouvez répondre avec vos mots, même si vous n'êtes pas sûr des termes.",details=>{
      pendingDetails=details;
      askUrgency();
    });
    return;
  }
  if(stage==="details") {
    pendingDetails=message;
    askUrgency();
    return;
  }
  if(stage==="urgency") {
    const lower=message.toLocaleLowerCase("fr");
    let urgency="Je ne sais pas";
    if(/non|pas urgent|aucune date|pas de délai/.test(lower)) urgency="Non, pas à ma connaissance";
    else if(/oui|demain|aujourd'hui|aujourd’hui|date limite|délai|convocation|expulsion|coupure/.test(lower)) urgency="Oui, une date est indiquée dans un courrier";
    finishDomain(pendingDetails,urgency);
  }
}
function resetAssistant() {
  responseBox.replaceChildren(); responseBox.hidden = true;
  guidedBox.replaceChildren(); guidedBox.hidden = true;
  history = []; currentDomain = null; stage = "start"; firstDescription = ""; selectedIssue = "";
  problemInput.value = ""; problemInput.focus();
}
sendButton.addEventListener("click", () => sendLocal(problemInput.value));
problemInput.addEventListener("keydown", event => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") sendButton.click(); });
guidedStart.addEventListener("click", () => {
  if (!responseBox.hidden) addMessage("assistant","Aucun souci. On peut repartir de zéro et avancer avec des questions simples.");
  stage = "start";
  showChoices("Qu'est-ce qui se rapproche le plus de votre situation ?", "Vous n'avez pas besoin de connaître le bon terme.", ["J'ai reçu un courrier ou un document", "Une personne ou un organisme me pose problème", "Une question d'argent ou de paiement", "Mon travail ou mon employeur", "Mon logement", "Un achat ou un service", "Autre chose / je ne sais pas"], value => {
    const map = {"Mon logement":"logement","Mon travail ou mon employeur":"travail","Une question d'argent ou de paiement":"banque","Un achat ou un service":"consommation"};
    const key = map[value];
    if (key) chooseDomain(key); else if (value === "J'ai reçu un courrier ou un document") chooseDomain("administratif"); else chooseDomain(null);
  });
});
document.querySelectorAll("[data-topic]").forEach(button => button.addEventListener("click", () => {
  const key = button.dataset.topic.toLowerCase();
  problemInput.value = "J'ai une question concernant : " + key + ". ";
  problemInput.focus();
  document.querySelector("#assistant").scrollIntoView({behavior:"smooth"});
}));
