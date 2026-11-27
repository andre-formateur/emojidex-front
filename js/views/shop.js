import { buyBooster } from "../models/boosterModel.js";
import { getRarities } from "../models/emojiModel.js";
import { getToken, removeToken, isUserLogged } from "../utils/auth.js";
import { displayHeader, initLogout } from "../utils/header.js";
import { buildChance } from "../builders/builder.js";
import { showError, hideError } from "../utils/error.js";

async function onPageLoad() {

    !isUserLogged() ? window.location.href = "index.html" : null;

    try {
        await displayHeader();
        displayChances();
    } catch (error) {
        removeToken();
        window.location.href = "index.html";
    }

}

async function displayChances() {
    const container = document.querySelector("#chances");

    try {
        const rarities = await getRarities();

        rarities.forEach(rarity => {
            container.appendChild(buildChance(rarity));
        })
    } catch (error) {
        showError("error", error.message);
    }
}

onPageLoad();
initLogout();

// Clique sur le bouton d'achat
document.querySelector("#buy-button").addEventListener("click", async () => {
    hideError("error");

    const success = document.querySelector("#success");
    success.textContent = "";

    const token = getToken();

    try {
        await buyBooster(token.token);

        success.textContent = "Booster acheté ! Allez dans l'onglet Boosters pour l'ouvrir.";

        // Les crédits et le nombre de boosters ont changé : on recharge l'en-tête
        await displayHeader();
    } catch (error) {
        showError("error", error.message);
    }
})
