import { getEmojis } from "../models/emojiModel.js";
import { getToken, removeToken, isUserLogged } from "../utils/auth.js";
import { displayHeader, initLogout } from "../utils/header.js";
import { buildEmojiTile } from "../builders/builder.js";
import { showError, hideError } from "../utils/error.js";

const container = document.querySelector("#emoji-grid");

async function onPageLoad() {

    !isUserLogged() ? window.location.href = "index.html" : null;

    // Récupérer l'utilisateur courant et remplir l'en-tête
    try {
        const currentUser = await displayHeader();

        displayProgress(currentUser);
        displayEmojis();

    } catch (error) {
        removeToken();
        window.location.href = "index.html";
    }

}

function displayProgress(user) {
    document.querySelector("#owned-count").textContent = user.collectionCount;
    document.querySelector("#total-count").textContent = user.collectionTotal;

    const progress = document.querySelector("#progress");
    progress.max = user.collectionTotal;
    progress.value = user.collectionCount;
}

async function displayEmojis() {
    const token = getToken();
    hideError("error");

    // On récupère la valeur des 3 filtres
    const filters = {
        type: document.querySelector("#type-filter").value,
        rarity: document.querySelector("#rarity-filter").value,
        owned: document.querySelector("#owned-filter").value
    };

    try {
        const emojis = await getEmojis(filters, token.token);

        // On vide la grille avant de la remplir
        container.innerHTML = "";

        emojis.forEach(emoji => {
            const tile = buildEmojiTile(emoji);
            container.appendChild(tile);
        })

        document.querySelector("#result-count").textContent = `${emojis.length} emoji(s) affiché(s)`;
    } catch (error) {
        showError("error", error.message);
    }
}

onPageLoad();
initLogout();

// Changement d'un des filtres
document.querySelector("#filters").addEventListener("change", () => {
    displayEmojis();
})
