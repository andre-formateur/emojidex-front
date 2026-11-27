import { getCurrentUser, disconnectUser } from "../models/authModel.js";
import { getToken, removeToken } from "./auth.js";
import { formatCredits } from "./divers.js";

// Récupère l'utilisateur courant et met à jour l'en-tête
export async function displayHeader() {
    const dataToken = getToken();
    const currentUser = await getCurrentUser(dataToken);

    displayCredits(currentUser.credits);
    displayBoosterCount(currentUser.unopenedBoosters);

    return currentUser;
}

export function displayCredits(credits) {
    document.querySelector("#credits").textContent = formatCredits(credits);
}

export function displayBoosterCount(count) {
    // Pastille vide = pastille cachée (voir .tabs__badge:empty)
    document.querySelector("#booster-count").textContent = count > 0 ? count : "";
}

// Clique sur le bouton de déconnexion
export function initLogout() {
    document.querySelector("#logout-button").addEventListener("click", async () => {
        const dataToken = getToken();
        removeToken();
        try {
            await disconnectUser(dataToken);
        } finally {
            window.location.href = "index.html"
        }
    })
}
