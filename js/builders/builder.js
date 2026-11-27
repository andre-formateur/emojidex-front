import { formatDate, formatCredits, moveIcons, resultTexts, rarityLabels } from "../utils/divers.js";

function buildElement(tag, className = null) {
    const element = document.createElement(tag);
    className !== null ? element.classList.add(className) : null;
    return element;
}

// COLLECTION

export function buildEmojiTile(emoji) {

    // .emoji-tile
    const tile = buildElement("li", "emoji-tile");
    tile.classList.add(`rarity-${emoji.rarity}`);

    // .emoji-tile__char
    const char = buildElement("span", "emoji-tile__char");

    // .emoji-tile__name
    const name = buildElement("span", "emoji-tile__name");

    // CONDITIONNEL

    if(emoji.owned) {
        char.textContent = emoji.char;
        name.textContent = emoji.name;
    } else {
        tile.classList.add("emoji-tile--missing");
        char.textContent = "❔";
        name.textContent = "???";
    }

    tile.appendChild(char);
    tile.appendChild(name);

    return tile;

}

/*

    <li class="emoji-tile rarity-rare">
        <span class="emoji-tile__char">😎</span>
        <span class="emoji-tile__name">Lunettes de soleil</span>
    </li>

    <li class="emoji-tile emoji-tile--missing rarity-legendaire">
        <span class="emoji-tile__char">❔</span>
        <span class="emoji-tile__name">???</span>
    </li>

*/

// JEU

export function buildResult(game) {

    // .result
    const result = buildElement("div", "result");
    result.classList.add(`result--${game.result}`, "flex", "flex-column", "flex-ai-center", "gap-1");

    // .result__duel
    const duel = buildElement("div", "result__duel");
    duel.classList.add("flex", "flex-row", "flex-ai-center", "gap-2");

    const playerHand = buildElement("span", "result__hand");
    playerHand.textContent = moveIcons[game.playerMove];

    const versus = buildElement("span", "result__versus");
    versus.textContent = "VS";

    const apiHand = buildElement("span", "result__hand");
    apiHand.textContent = moveIcons[game.apiMove];

    duel.appendChild(playerHand);
    duel.appendChild(versus);
    duel.appendChild(apiHand);

    // Vous / API
    const players = buildElement("div", "flex");
    players.classList.add("flex-row", "gap-6");

    const player = buildElement("span", "small-text");
    player.classList.add("muted-text");
    player.textContent = "Vous";

    const api = buildElement("span", "small-text");
    api.classList.add("muted-text");
    api.textContent = "API";

    players.appendChild(player);
    players.appendChild(api);

    // .result__text
    const text = buildElement("p", "result__text");
    text.textContent = resultTexts[game.result];

    result.appendChild(duel);
    result.appendChild(players);
    result.appendChild(text);

    return result;

}

/*

    <div class="result result--victoire flex flex-column flex-ai-center gap-1">
        <div class="result__duel flex flex-row flex-ai-center gap-2">
            <span class="result__hand">✊</span>
            <span class="result__versus">VS</span>
            <span class="result__hand">✌️</span>
        </div>
        <div class="flex flex-row gap-6">
            <span class="small-text muted-text">Vous</span>
            <span class="small-text muted-text">API</span>
        </div>
        <p class="result__text">Victoire ! +1 crédit</p>
    </div>

*/

// BOUTIQUE

export function buildChance(rarity) {

    const chance = buildElement("li", `rarity-${rarity.slug}`);

    const label = buildElement("span");
    label.textContent = rarity.label;

    const percent = buildElement("strong");
    percent.textContent = `${rarity.chance} %`;

    chance.appendChild(label);
    chance.appendChild(percent);

    return chance;

}

/*

    <li class="rarity-commune"><span>Commune</span><strong>60 %</strong></li>

*/

// BOOSTERS

export function buildBoosterItem(booster, onOpen) {

    // .booster-item
    const item = buildElement("li", "booster-item");
    item.classList.add("flex", "flex-row", "flex-ai-center", "gap-2");

    // .booster-item__icon
    const icon = buildElement("span", "booster-item__icon");
    icon.textContent = "🎁";

    // Nom et date
    const infos = buildElement("div", "flex");
    infos.classList.add("flex-column", "flex-1");

    const name = buildElement("strong");
    name.textContent = `Booster n°${booster.id}`;

    const date = buildElement("span", "small-text");
    date.classList.add("muted-text");
    date.textContent = `Acheté le ${formatDate(booster.boughtAt)}`;

    infos.appendChild(name);
    infos.appendChild(date);

    // Bouton Ouvrir
    const openButton = buildElement("button", "button-primary");
    openButton.classList.add("button-small");
    openButton.setAttribute("type", "button");
    openButton.textContent = "Ouvrir";
    openButton.addEventListener("click", () => onOpen(booster.id, item));

    item.appendChild(icon);
    item.appendChild(infos);
    item.appendChild(openButton);

    return item;

}

/*

    <li class="booster-item flex flex-row flex-ai-center gap-2">
        <span class="booster-item__icon">🎁</span>
        <div class="flex flex-column flex-1">
            <strong>Booster n°3</strong>
            <span class="small-text muted-text">Acheté le 26 nov. 2026, 18:00</span>
        </div>
        <button type="button" class="button-primary button-small">Ouvrir</button>
    </li>

*/

export function buildEmptyBoosters() {

    const empty = buildElement("li", "empty");
    empty.textContent = "Aucun booster à ouvrir. ";

    const link = buildElement("a");
    link.setAttribute("href", "shop.html");
    link.textContent = "Aller à la boutique";

    empty.appendChild(link);

    return empty;

}

/*

    <li class="empty">Aucun booster à ouvrir. <a href="shop.html">Aller à la boutique</a></li>

*/

export function buildRevealCard(emoji) {

    // .reveal-card
    const card = buildElement("li", "reveal-card");
    card.classList.add(`rarity-${emoji.rarity}`);

    const char = buildElement("span", "reveal-card__char");
    char.textContent = emoji.char;

    const name = buildElement("span", "reveal-card__name");
    name.textContent = emoji.name;

    const rarity = buildElement("span", "reveal-card__rarity");
    rarity.textContent = rarityLabels[emoji.rarity];

    // .reveal-card__tag
    const tag = buildElement("span", "reveal-card__tag");

    // CONDITIONNEL

    if(emoji.isNew) {
        tag.classList.add("reveal-card__tag--new");
        tag.textContent = "Nouveau !";
    } else {
        tag.classList.add("reveal-card__tag--duplicate");
        tag.textContent = "Doublon +0,1";
    }

    card.appendChild(char);
    card.appendChild(name);
    card.appendChild(rarity);
    card.appendChild(tag);

    return card;

}

/*

    <li class="reveal-card rarity-rare">
        <span class="reveal-card__char">🍕</span>
        <span class="reveal-card__name">Pizza</span>
        <span class="reveal-card__rarity">Rare</span>
        <span class="reveal-card__tag reveal-card__tag--new">Nouveau !</span>
    </li>

*/

export function buildReveal(opening) {

    // .reveal
    const reveal = buildElement("div", "reveal");
    reveal.classList.add("flex", "flex-column", "gap-2");

    // Titre
    const title = buildElement("h2");
    title.textContent = `🎉 Booster n°${opening.booster.id}`;

    // Grille des 5 emojis
    const grid = buildElement("ul", "grid");
    grid.classList.add("grid-3", "md-grid-5", "gap-1");

    opening.emojis.forEach(emoji => {
        grid.appendChild(buildRevealCard(emoji));
    })

    // Récapitulatif
    const newEmojis = opening.emojis.filter(emoji => emoji.isNew);

    const summary = buildElement("p", "reveal-summary");
    summary.textContent = `${newEmojis.length} nouvel(s) emoji(s)`;

    if(opening.duplicatesCredits > 0) {
        summary.textContent += ` · +${formatCredits(opening.duplicatesCredits)} crédit grâce aux doublons`;
    }

    reveal.appendChild(title);
    reveal.appendChild(grid);
    reveal.appendChild(summary);

    return reveal;

}

/*

    <div class="reveal flex flex-column gap-2">
        <h2>🎉 Booster n°2</h2>
        <ul class="grid grid-3 md-grid-5 gap-1">
            ... 5 x buildRevealCard ...
        </ul>
        <p class="reveal-summary">4 nouvel(s) emoji(s) · +0,1 crédit grâce aux doublons</p>
    </div>

*/
