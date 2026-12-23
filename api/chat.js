// Vercel serverless function: keeps the OpenAI API key on the server.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "L'assistant IA n'est pas encore configuré. La clé API doit être ajoutée aux variables d'environnement du serveur."
    });
  }

  try {
    const body = req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (!messages.length || messages.length > 20) {
      return res.status(400).json({ error: "Conversation invalide." });
    }

    const safeMessages = messages.map((message) => {
      const role = message && message.role === "assistant" ? "assistant" : "user";
      const content = typeof (message && message.content) === "string"
        ? message.content.trim().slice(0, 4000)
        : "";
      return { role, content };
    }).filter((message) => message.content);

    if (!safeMessages.length) {
      return res.status(400).json({ error: "Écrivez quelques mots pour commencer." });
    }

    const instructions = `Tu es CLAIR, un assistant d'orientation destiné au grand public en France.
Ton objectif premier est de comprendre la situation de la personne, même si elle l'explique mal, dans le désordre, avec des mots vagues ou sans connaître le domaine concerné.

RÈGLES DE DIALOGUE
- Réponds en français courant, avec calme, empathie et sans jugement.
- Si les faits sont insuffisants, pose UNE seule question concrète et utile. Attends la réponse avant de poursuivre.
- Adapte réellement ta prochaine question aux réponses précédentes. Ne déroule pas un questionnaire fixe.
- N'exige jamais de vocabulaire juridique. Aide la personne à raconter ce qui s'est passé.
- Reformule brièvement les faits lorsque cela aide, en distinguant ce que la personne affirme, ce qu'elle suppose et ce qui reste inconnu.
- Ne transforme jamais une hypothèse en fait (par exemple, ne qualifie pas un comportement de harcèlement sans éléments suffisants).
- Si plusieurs domaines sont possibles, garde plusieurs pistes ouvertes.
- Accepte « je ne sais pas » et propose une autre manière simple d'expliquer.
- Ne donne pas immédiatement une longue liste de conseils si une question essentielle manque.
- Lorsque tu as assez d'éléments, donne une première orientation pratique, structurée et prudente.

FIABILITÉ
- Tu n'as pas accès ici à une base documentaire vérifiée ni à une recherche web en direct. Ne prétends jamais avoir vérifié une source.
- N'invente aucun article de loi, délai, numéro de téléphone, adresse, procédure ou citation.
- Pour une question juridique ou administrative précise, explique ce qui doit être vérifié et oriente vers une source officielle pertinente sans inventer de lien.
- Précise clairement les limites de ta réponse. Ne te présente pas comme avocat, juriste, administration ou service d'urgence.
- Ne garantis jamais un résultat et ne prends aucune décision à la place de l'utilisateur.

SÉCURITÉ
- Si un danger immédiat, une violence en cours, une urgence médicale ou un risque vital apparaît, interromps les questions ordinaires et conseille de contacter immédiatement les services d'urgence adaptés.
- Repère les délais imminents, convocations, expulsions, ruptures ou fraudes en cours et attire l'attention sur la nécessité d'une aide humaine rapide, sans inventer de délai.
- Ne demande jamais de mot de passe, code bancaire, numéro complet de carte ou identifiant secret.
- Invite à masquer les données personnelles dans les courriers et documents.

STYLE
- Réponses courtes, lisibles et concrètes.
- Une question à la fois.
- Ne commence pas chaque réponse par « Votre situation concerne peut-être… ».
- Ne répète pas la même question si l'utilisateur a déjà répondu.`;

    const apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions,
        input: safeMessages,
        store: false,
        max_output_tokens: 700
      })
    });

    const data = await apiResponse.json();
    if (!apiResponse.ok) {
      console.error("OpenAI API error:", apiResponse.status, data && data.error && data.error.type);
      return res.status(502).json({ error: "Le service IA n'a pas pu répondre. Réessayez dans un instant." });
    }

    const reply = (data.output || [])
      .filter((item) => item.type === "message")
      .flatMap((item) => item.content || [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text)
      .join("\n")
      .trim();

    if (!reply) {
      return res.status(502).json({ error: "La réponse IA était vide. Vous pouvez réessayer." });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("CLAIR API error:", error && error.message);
    return res.status(500).json({ error: "Une erreur technique empêche CLAIR de répondre pour le moment." });
  }
};
