import { getBoosters, openBooster } from "../models/boosterModel.js";
import { getToken, removeToken, isUserLogged } from "../utils/auth.js";
import { displayHeader, displayCredits, displayBoosterCount, initLogout } from "../utils/header.js";
import { buildBoosterItem, buildEmptyBoosters, buildReveal } from "../builders/builder.js";
import { showError, hideError } from "../utils/error.js";

const container = document.querySelector("#booster-list");
const revealContainer = document.querySelector("#reveal");

async function onPageLoad() {

    !isUserLogged() ? window.location.href = "index.html" : null;

    try {
        await displayHeader();
        displayBoosters();
    } catch (error) {
        removeToken();
        window.location.href = "index.html";
    }

}

async function displayBoosters() {
    const token = getToken();

    try {
        const boosters = await getBoosters(token.token);

        // On vide la liste avant de la remplir
        container.innerHTML = "";

        boosters.forEach(booster => {
            const item = buildBoosterItem(booster, onBoosterOpen);
            container.appendChild(item);
        })

        displayBoosterCount(boosters.length);
        addEmptyBoosterMessage();
    } catch (error) {
        showError("error", error.message);
    }
}

async function onBoosterOpen(id, item) {
    hideError("error");

    const token = getToken();

    try {
        const opening = await openBooster(id, token.token);

        // Afficher les 5 emojis (l'animation est faite en CSS)
        revealContainer.innerHTML = "";
        revealContainer.appendChild(buildReveal(opening));

        // Retirer le booster de la liste
        item.remove();
        addEmptyBoosterMessage();

        // Mettre à jour l'en-tête
        displayCredits(opening.credits);
        displayBoosterCount(container.querySelectorAll(".booster-item").length);
    } catch (error) {
        showError("error", error.message);

        // Ex. : booster déjà ouvert dans un autre onglet => on recharge la liste
        displayBoosters();
    }
}

function addEmptyBoosterMessage() {
    const items = container.querySelectorAll("li");

    if(items.length === 0) {
        container.appendChild(buildEmptyBoosters());
    }
}

onPageLoad();
initLogout();
