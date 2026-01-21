
import fetch from 'node-fetch'; // Try utilizing node-fetch if available, or native fetch in newer node
// In a "type": "module" package, we can use top-level await or standard imports if node is recent.
// Since we don't know if node-fetch is installed, let's use standard http/https or native fetch.
// Given "type": "module" in package.json, native globalThis.fetch is likely available in Node 18+.
// If not, we'll use a simple https request.

const WEBHOOK_URL = "://primary-needlessly-dinosaur.ngrok-free.app/webhook-test/generer-cvhttps";

const sampleData = {
    prenom: "Jean",
    nom: "Dupont",
    email: "jean.dupont@test.com",
    template: "modern",
    telephone: "0600000000",
    localisation: "Paris",
    poste: "Développeur Test",
    resume: "Ceci est un test automatisé pour vérifier la connexion.",
    experiences: [
        {
            poste: "Développeur Junior",
            entreprise: "Tech Corp",
            date_debut: "2020",
            date_fin: "2022",
            description: "Développement React."
        }
    ],
    education: [
        {
            ecole: "Université Test",
            diplome: "Master Info",
            annee_debut: "2018",
            annee_fin: "2020"
        }
    ],
    competences: ["Javascript", "N8N", "React"],
    langues: ["Français", "Anglais"],
    projets: [],
    loisirs: []
};

console.log("🚀 Envoi des données de test au webhook...");
console.log("URL:", WEBHOOK_URL);

try {
    const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(sampleData)
    });

    const text = await response.text();

    console.log(`\n📬 Code statut: ${response.status}`);
    console.log(`📄 Réponse du serveur:`);
    console.log(text);

} catch (error) {
    console.error("\n❌ Erreur lors de l'envoi:", error.message);
    console.log("Vérifiez que l'URL est correcte et que le tunnel ngrok est actif.");
}
