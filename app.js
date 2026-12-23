const problemInput = document.querySelector("#problem");
const responseBox = document.querySelector("#response");
const sendButton = document.querySelector("#send");
const guidedBox = document.querySelector("#guided-dialogue");
const guidedStart = document.querySelector("#guided-start");

const guidance = {
  logement: { title: "Votre situation concerne peut-être le logement.", steps: ["Conservez le bail, l'état des lieux, les échanges écrits et les justificatifs de paiement.", "Notez les dates importantes et formulez précisément ce que vous demandez.", "Selon le problème, l'ADIL de votre département peut vous informer gratuitement."], contact: "ADIL — trouvez l'ADIL de votre département sur anil.org." },
  travail: { title: "Votre situation concerne peut-être le travail.", steps: ["Rassemblez votre contrat, vos bulletins de paie, plannings et échanges avec l'employeur.", "Notez les faits dans l'ordre chronologique, avec les dates et les personnes présentes.", "Selon la question, un représentant du personnel, un syndicat ou le service de renseignement en droit du travail peut vous orienter."], contact: "Informations officielles : travail-emploi.gouv.fr." },
  banque: { title: "Votre situation concerne peut-être votre banque.", steps: ["Vérifiez les opérations et conservez relevés, contrats et messages.", "Adressez d'abord une réclamation écrite au service réclamations de votre banque.", "Si le désaccord persiste, vérifiez si le médiateur bancaire est compétent."], contact: "Banque de France : banque-france.fr." },
  assurance: { title: "Votre situation concerne peut-être une assurance.", steps: ["Relisez les garanties, exclusions et délais prévus au contrat.", "Conservez le numéro de dossier, les déclarations, photos et échanges avec l'assureur.", "En cas de désaccord, adressez une réclamation écrite avant d'envisager la médiation."], contact: "La Médiation de l'Assurance : mediation-assurance.org." },
  administratif: { title: "Votre situation concerne peut-être une démarche administrative.", steps: ["Identifiez l'organisme qui a envoyé le courrier et l'objet exact de la demande.", "Repérez la date de réception, le délai de réponse et les voies de recours mentionnées.", "Gardez une copie du courrier et une preuve de vos démarches."], contact: "Service-Public.fr rassemble les démarches et coordonnées officielles." },
  consommation: { title: "Votre situation concerne peut-être un litige de consommation.", steps: ["Conservez la preuve d'achat, les conditions de vente et les échanges avec le professionnel.", "Adressez une réclamation écrite au vendeur en indiquant la solution demandée.", "En l'absence de réponse satisfaisante, vérifiez la possibilité de saisir un médiateur de la consommation."], contact: "SignalConso : signal.conso.gouv.fr." }
};

function showGuidance(text) {
  const lower = text.toLocaleLowerCase("fr");
  const terms = {
    logement:["logement","loyer","locataire","propriétaire","caution","bail","appartement"],
    travail:["travail","employeur","salaire","licenciement","contrat","collègue","heures supplémentaires","patron"],
    banque:["banque","compte","virement","prélèvement","carte bancaire","frais bancaires"],
    assurance:["assurance","assureur","sinistre","indemnisation","dégât des eaux"],
    administratif:["administration","préfecture","caf","impôts","courrier","démarche","titre de séjour"],
    consommation:["achat","commande","livraison","remboursement","abonnement","vendeur","consommation"]
  };
  const matches = Object.keys(terms).filter(key => terms[key].some(word => lower.includes(word)));
  responseBox.replaceChildren();
  const heading=document.createElement("h3");
  heading.textContent=matches.length===1 ? guidance[matches[0]].title : "Voici un premier point de départ.";
  responseBox.append(heading);
  const intro=document.createElement("p");
  intro.textContent=matches.length===1 ? "Quelques pistes générales à adapter à votre situation :" : "Je ne peux pas encore déterminer le bon domaine avec certitude. Vous pouvez utiliser le parcours guidé pour préciser les faits, sans avoir à connaître le nom du problème.";
  responseBox.append(intro);
  if(matches.length===1){
    const result=guidance[matches[0]], list=document.createElement("ul");
    result.steps.forEach(step=>{const li=document.createElement("li");li.textContent=step;list.append(li);});
    responseBox.append(list);
    const contact=document.createElement("p");contact.textContent=result.contact;responseBox.append(contact);
  }
  addNotice(responseBox);
  responseBox.hidden=false;
  guidedBox.hidden=true;
  responseBox.scrollIntoView({behavior:"smooth",block:"nearest"});
}

function addNotice(parent) {
  const notice=document.createElement("div");
  notice.className="notice";
  notice.textContent="Prototype de démonstration : cette orientation automatique n'est pas une analyse personnalisée et ne remplace pas une vérification des sources officielles. Aucun délai ou droit ne doit être déduit de ces seules indications.";
  parent.append(notice);
}

const guidedQuestions = [
  { title:"Pour commencer, qu'est-ce qui se rapproche le plus de votre situation ?", help:"Vous pouvez choisir une réponse approximative. Ce n'est pas un engagement.", options:["Un courrier ou un document que je ne comprends pas","Une personne ou un organisme me pose problème","Une question d'argent ou de paiement","Mon travail ou mon employeur","Mon logement ou mon propriétaire","Un achat, un service ou un abonnement","Autre chose","Je ne sais pas"] },
  { title:"Qu'est-ce qui s'est passé concrètement ?", help:"Racontez-le avec vos mots, même si c'est dans le désordre. Vous pouvez aussi écrire « je ne sais pas ».", free:true },
  { title:"Qu'est-ce qui vous inquiète le plus aujourd'hui ?", help:"Par exemple : perdre de l'argent, recevoir une sanction, ne pas avoir de réponse, devoir partir, ou simplement ne pas comprendre.", free:true },
  { title:"Y a-t-il une date ou une urgence à prendre en compte ?", help:"Avez-vous reçu un délai, une convocation, une menace ou une date limite ? Si vous ne savez pas, dites-le.", options:["Oui, il y a une date limite ou un délai écrit","Oui, la situation peut s'aggraver rapidement","Non, pas à ma connaissance","Je ne sais pas"] }
];
let guidedAnswers=[];
let guidedStep=0;

function startGuided() {
  guidedAnswers=[];guidedStep=0;responseBox.hidden=true;
  guidedBox.hidden=false;
  renderGuidedQuestion();
  guidedBox.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function renderGuidedQuestion() {
  guidedBox.replaceChildren();
  const q=guidedQuestions[guidedStep];
  const progress=document.createElement("div");progress.className="guided-progress";
  progress.textContent="ÉTAPE "+(guidedStep+1)+" SUR "+guidedQuestions.length;
  const title=document.createElement("h3");title.textContent=q.title;
  const help=document.createElement("p");help.className="guided-help";help.textContent=q.help;
  guidedBox.append(progress,title,help);
  if(q.options){
    const choices=document.createElement("div");choices.className="guided-options";
    q.options.forEach(option=>{
      const button=document.createElement("button");button.type="button";button.className="guided-option";button.textContent=option;
      button.addEventListener("click",()=>saveGuidedAnswer(option));
      choices.append(button);
    });
    guidedBox.append(choices);
  }
  if(q.free){
    const area=document.createElement("textarea");area.rows=3;area.className="guided-text";area.placeholder="Écrivez ici, avec vos mots…";area.setAttribute("aria-label",q.title);
    const submit=document.createElement("button");submit.type="button";submit.className="guided-next";submit.textContent="Continuer →";
    submit.addEventListener("click",()=>saveGuidedAnswer(area.value.trim()||"Je ne sais pas"));
    guidedBox.append(area,submit);
  }
  const controls=document.createElement("div");controls.className="guided-controls";
  const skip=document.createElement("button");skip.type="button";skip.className="text-button";skip.textContent="Je ne sais pas / passer";
  skip.addEventListener("click",()=>saveGuidedAnswer("Je ne sais pas"));
  controls.append(skip);
  if(guidedStep>0){const back=document.createElement("button");back.type="button";back.className="text-button";back.textContent="← Question précédente";back.addEventListener("click",()=>{guidedStep--;renderGuidedQuestion();});controls.append(back);}
  guidedBox.append(controls);
}
function saveGuidedAnswer(answer) {
  guidedAnswers[guidedStep]=answer;
  guidedStep++;
  if(guidedStep<guidedQuestions.length) renderGuidedQuestion(); else renderGuidedSummary();
}
function renderGuidedSummary() {
  guidedBox.replaceChildren();
  const title=document.createElement("h3");title.textContent="Merci. Voici ce que nous avons compris.";
  const intro=document.createElement("p");intro.textContent="Relisez ce résumé : il sert à organiser les informations, pas encore à conclure sur vos droits.";
  const list=document.createElement("ul");list.className="guided-summary";
  guidedQuestions.forEach((q,i)=>{const li=document.createElement("li");const strong=document.createElement("strong");strong.textContent=q.title+" ";li.append(strong,document.createTextNode(guidedAnswers[i]||"Non précisé"));list.append(li);});
  const note=document.createElement("p");note.className="guided-help";note.textContent="Cette version de démonstration ne dispose pas encore d'une IA capable d'analyser vos réponses. L'étape suivante sera de rechercher les fiches documentaires pertinentes et de poser une question complémentaire adaptée à votre cas.";
  const edit=document.createElement("button");edit.type="button";edit.className="guided-next";edit.textContent="Recommencer le parcours";
  edit.addEventListener("click",startGuided);
  const backToText=document.createElement("button");backToText.type="button";backToText.className="text-button";backToText.textContent="Ajouter des précisions dans mon message";
  backToText.addEventListener("click",()=>{problemInput.value=guidedAnswers.filter(a=>a&&a!=="Je ne sais pas").join("\n");problemInput.focus();});
  guidedBox.append(title,intro,list,note,edit,backToText);
  guidedBox.scrollIntoView({behavior:"smooth",block:"nearest"});
}

sendButton.addEventListener("click",()=>{
  const value=problemInput.value.trim();
  if(!value){problemInput.focus();problemInput.placeholder="Quelques mots suffisent. Vous pouvez aussi utiliser le parcours guidé.";return;}
  showGuidance(value);
});
problemInput.addEventListener("keydown",event=>{if((event.metaKey||event.ctrlKey)&&event.key==="Enter")sendButton.click();});
guidedStart.addEventListener("click",startGuided);
document.querySelectorAll("[data-topic]").forEach(button=>button.addEventListener("click",()=>{
  problemInput.value="J'ai une question concernant : "+button.dataset.topic.toLowerCase()+". ";
  problemInput.focus();document.querySelector("#assistant").scrollIntoView({behavior:"smooth"});
}));
