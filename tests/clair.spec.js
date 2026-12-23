const { test, expect } = require("@playwright/test");
const fs = require("node:fs/promises");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("la page d'accueil présente clairement la promesse de CLAIR", async ({ page }) => {
  await expect(page).toHaveTitle(/CLAIR/);
  await expect(page.getByRole("heading", { name: /Un problème/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Qu'est-ce qui vous arrive/i })).toBeVisible();
  await expect(page.getByLabel(/Expliquez ce qui se passe/i)).toBeVisible();
  await expect(page.getByText(/Aucune action externe sans votre accord/i)).toBeVisible();
});

test("un utilisateur peut créer un dossier et suivre ses tâches", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Je dois organiser mon déménagement et prévenir plusieurs organismes.");
  await page.getByRole("button", { name: /Créer mon espace de suivi/i }).click();

  const card = page.locator(".dossier-card").first();
  await expect(card).toBeVisible();
  await expect(card.getByRole("heading", { name: /Je dois organiser mon déménagement/i })).toBeVisible();
  await expect(page.locator("#dossier-count")).toHaveText("1 dossier");
  await card.getByRole("button", { name: /Ouvrir le dossier/i }).click();

  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: /Je dois organiser mon déménagement/i })).toBeVisible();
  await expect(dialog.getByText(/Prochaines étapes/i)).toBeVisible();
  await dialog.getByLabel(/Clarifier le résultat/i).check();
  await expect(dialog.getByText("1/2")).toBeVisible();
});

test("les dossiers restent temporaires sans consentement au stockage local", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Préparer un rendez-vous important.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await expect(page.locator(".dossier-card")).toHaveCount(1);
  await expect(page.locator("#creation-feedback")).toContainText(/cette session/i);
  await page.reload();
  await expect(page.locator(".dossier-card")).toHaveCount(0);
});

test("un dossier choisi pour l'enregistrement local survit au rechargement", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Suivre un contrat de location.");
  await page.getByLabel(/Enregistrer ce dossier sur cet appareil/i).check();
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await expect(page.locator("#creation-feedback")).toContainText(/enregistré sur cet appareil/i);
  await page.reload();
  await expect(page.locator(".dossier-card")).toHaveCount(1);
  await expect(page.locator("#dossier-count")).toHaveText("1 dossier");
});

test("le texte fourni par l'utilisateur est affiché sans exécuter de HTML", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill('<img src=x onerror="window.__clairXss=true">');
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await expect(page.locator(".dossier-card")).toContainText("<img");
  await expect(page.locator(".dossier-card img")).toHaveCount(0);
  expect(await page.evaluate(() => window.__clairXss)).toBeUndefined();
});

test("un utilisateur peut supprimer un dossier après confirmation", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Une situation à clôturer.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  page.on("dialog", dialog => dialog.accept());
  await page.locator(".dossier-card").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.locator(".dossier-card")).toHaveCount(0);
  await expect(page.locator("#creation-feedback")).toContainText(/supprimé/i);
});

test("le parcours de création reste utilisable sur un petit écran", async ({ page }) => {
  if ((page.viewportSize()?.width || 999) > 600) test.skip();
  await expect(page.getByRole("heading", { name: /Qu'aimeriez-vous résoudre/i })).toBeVisible();
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("J'ai besoin d'aide pour planifier mes démarches.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await expect(page.locator(".dossier-card")).toHaveCount(1);
});

test("un utilisateur peut exporter un dossier lisible", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Préparer un courrier de résiliation.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await page.locator(".dossier-card").getByRole("button", { name: /Ouvrir le dossier/i }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /Exporter mon dossier/i }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^clair-dossier-.*\.txt$/);
  const file = await download.path();
  const content = await fs.readFile(file, "utf8");
  expect(content.charCodeAt(0)).toBe(0xfeff);
  expect(content).toContain("DOSSIER CLAIR\n");
});

test("désactiver le stockage supprime la copie locale après confirmation", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Suivre une démarche.");
  await page.getByLabel(/Enregistrer ce dossier sur cet appareil/i).check();
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  page.once("dialog", dialog => dialog.accept());
  await page.getByLabel(/Enregistrer ce dossier sur cet appareil/i).uncheck();
  expect(await page.evaluate(() => localStorage.getItem("clair.dossiers.v1"))).toBeNull();
  await expect(page.locator("#creation-feedback")).toContainText(/enregistrement est désactivé/i);
});


test("les prochaines étapes regroupent les tâches de tous les dossiers", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Organiser un changement de logement.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  const firstTask = page.locator(".task-overview-row").first();
  await expect(firstTask).toBeVisible();
  await expect(page.locator("#task-count")).toHaveText("2 étapes");
  await firstTask.locator('input[type="checkbox"]').click();
  await expect(page.locator("#task-count")).toHaveText("1 étape");
});


test("la tâche globale ouvre le bon dossier et Échap ferme sa fenêtre", async ({ page }) => {
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Suivre une facture contestée.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  await page.locator("[data-open-task]").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: /Suivre une facture contestée/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("l'interface ne déborde pas sur un écran de 320 pixels", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.getByLabel(/Racontez-nous ce qui se passe/i).fill("Préparer une démarche.");
  await page.getByRole("button", { name: /Créer mon dossier/i }).click();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
});


test("la personne qui ne sait pas expliquer peut être guidée pour commencer", async ({ page }) => {
  await page.getByRole("button", { name: /Je ne sais pas comment expliquer/i }).click();
  const field = page.getByLabel(/Expliquez ce qui se passe/i);
  await expect(field).toContainText("");
  await expect(field).toHaveValue(/Je ne sais pas exactement comment expliquer ma situation/);
  await expect(field).toHaveValue(/Ce qui m'inquiète ou me bloque/);
});
