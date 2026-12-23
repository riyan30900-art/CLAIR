const problemInput = document.querySelector("#problem");
const responseBox = document.querySelector("#response");
const sendButton = document.querySelector("#send");

const guidance = {
  logement: {
    title: "Votre situation concerne peut-être le logement.",
    steps: ["Conservez le bail, l'état des lieux, les échanges écrits et les justificatifs de paiement.", "Notez les dates importantes et formulez précisément ce que vous demandez.", "Selon le problème, l'ADIL de votre département peut vous informer gratuitement. Pour un litige, un conciliateur de justice peut parfois aider."],
    contact: "ADIL (Agence départementale d'information sur le logement) — trouvez l'ADIL de votre département sur anil.org."
  },
  travail: {
    title: "Votre situation concerne peut-être le travail.",
    steps: ["Rassemblez votre contrat, vos bulletins de paie, plannings et échanges avec l'employeur.", "Notez les faits dans l'ordre chronologique, avec les dates et les personnes présentes.", "Selon la question, vous pouvez contacter un représentant du personnel, un syndicat ou le service de renseignement en droit du travail."],
    contact: "Service public — travail : travail-emploi.gouv.fr. Les services de renseignement en droit du travail peuvent vous orienter."
  },
  banque: {
    title: "Votre situation concerne peut-être votre banque.",
    steps: ["Vérifiez les opérations et conservez relevés, contrats et messages.", "Adressez d'abord une réclamation écrite au service réclamations de votre banque.", "Si le désaccord persiste et que le litige entre dans son champ de compétence, vous pouvez saisir le médiateur bancaire."],
    contact: "La Banque de France présente les démarches et les voies de recours sur banque-france.fr."
  },
  assurance: {
    title: "Votre situation concerne peut-être une assurance.",
    steps: ["Relisez les garanties, exclusions et délais prévus au contrat.", "Conservez le numéro de dossier, les déclarations, photos et échanges avec l'assureur.", "En cas de désaccord, adressez une réclamation écrite au service réclamations avant d'envisager la médiation."],
    contact: "La Médiation de l'Assurance : mediation-assurance.org. Vérifiez les conditions de recevabilité."
  },
  administratif: {
    title: "Votre situation concerne peut-être une démarche administrative.",
    steps: ["Identifiez l'organisme qui a envoyé le courrier et l'objet exact de la demande.", "Repérez la date de réception, le délai de réponse et les voies de recours mentionnées.", "Contactez l'organisme par un canal officiel et gardez une preuve de votre démarche."],
    contact: "Service-Public.fr rassemble les démarches et les coordonnées officielles des administrations."
  },
  consommation: {
    title: "Votre situation concerne peut-être un litige de consommation.",
    steps: ["Conservez la preuve d'achat, les conditions de vente et les échanges avec le professionnel.", "Adressez une réclamation écrite au vendeur ou au prestataire en indiquant clairement la solution demandée.", "En l'absence de réponse satisfaisante, vous pouvez envisager un médiateur de la consommation."],
    contact: "SignalConso (signal.conso.gouv.fr) permet de signaler un problème avec une entreprise."
  }
};

function renderGuidance(text) {
  const lower = text.toLocaleLowerCase("fr");
  const match = Object.keys(guidance).find(key => {
    const words = {
      logement: ["logement","loyer","locataire","propriétaire","caution","bail","appartement"],
      travail: ["travail","employeur","salaire","licenciement","contrat","collègue","heures supplémentaires"],
      banque: ["banque","compte","virement","prélèvement","carte bancaire","frais bancaires"],
      assurance: ["assurance","assureur","sinistre","indemnisation","contrat auto"],
      administratif: ["administration","préfecture","caf","impôts","courrier","démarche","titre de séjour"],
      consommation: ["achat","commande","livraison","remboursement","abonnement","vendeur","consommation"]
    };
    return words[key].some(word => lower.includes(word));
  });
  const result = match ? guidance[match] : null;
  responseBox.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = result ? result.title : "Commençons par clarifier votre situation.";
  responseBox.append(heading);

  const intro = document.createElement("p");
  intro.textContent = result
    ? "Voici quelques premières pistes générales. Elles devront être adaptées à votre situation précise :"
    : "Je n'ai pas encore assez d'éléments pour identifier le bon domaine. Pour vous orienter, précisez simplement qui est concerné, ce qui s'est passé et depuis quand.";
  responseBox.append(intro);

  if (result) {
    const list = document.createElement("ul");
    result.steps.forEach(step => {
      const item = document.createElement("li");
      item.textContent = step;
      list.append(item);
    });
    responseBox.append(list);
    const contact = document.createElement("p");
    contact.textContent = result.contact;
    responseBox.append(contact);
  } else {
    const prompt = document.createElement("p");
    prompt.textContent = "Exemple : « J'ai reçu un courrier de mon assurance qui refuse de m'indemniser après un dégât des eaux. »";
    responseBox.append(prompt);
  }

  const notice = document.createElement("div");
  notice.className = "notice";
  notice.textContent = "Prototype de démonstration : ces pistes ne constituent pas une analyse juridique ou administrative personnalisée. Vérifiez toujours les délais et informations auprès d'une source officielle. En cas de danger immédiat ou d'urgence, contactez les services d'urgence compétents.";
  responseBox.append(notice);
  responseBox.hidden = false;
  responseBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

sendButton.addEventListener("click", () => {
  const value = problemInput.value.trim();
  if (!value) {
    problemInput.focus();
    problemInput.placeholder = "Décrivez votre situation en quelques mots pour commencer…";
    return;
  }
  renderGuidance(value);
});

problemInput.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") sendButton.click();
});

document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    problemInput.value = "J'ai une question concernant : " + topic.toLowerCase() + ". ";
    problemInput.focus();
    document.querySelector("#assistant").scrollIntoView({ behavior: "smooth" });
  });
});