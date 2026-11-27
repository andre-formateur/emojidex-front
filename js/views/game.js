import { playMove } from "../models/gameModel.js";
import { getToken, removeToken, isUserLogged } from "../utils/auth.js";
import { displayHeader, displayCredits, initLogout } from "../utils/header.js";
import { buildResult } from "../builders/builder.js";
import { showError, hideError } from "../utils/error.js";

const container = document.querySelector("#result");

// Compteurs de la page (remis à zéro quand on recharge la page)
const stats = {
    victoire: 0,
    egalite: 0,
    defaite: 0
};

async function onPageLoad() {

    !isUserLogged() ? window.location.href = "index.html" : null;

    try {
        await displayHeader();
    } catch (error) {
        removeToken();
        window.location.href = "index.html";
    }

}

function displayStats() {
    document.querySelector("#wins").textContent = stats.victoire;
    document.querySelector("#draws").textContent = stats.egalite;
    document.querySelector("#losses").textContent = stats.defaite;
}

onPageLoad();
initLogout();

// Clique sur pierre, feuille ou ciseaux
document.querySelectorAll(".move-button").forEach(button => {
    button.addEventListener("click", async () => {
        hideError("error");

        const token = getToken();

        // data-move="pierre" => button.dataset.move
        const move = button.dataset.move;

        try {
            const game = await playMove(move, token.token);

            // Afficher le résultat
            container.innerHTML = "";
            container.appendChild(buildResult(game));

            // Mettre à jour les crédits et les compteurs
            displayCredits(game.credits);
            stats[game.result]++;
            displayStats();
        } catch (error) {
            showError("error", error.message);
        }
    })
})
