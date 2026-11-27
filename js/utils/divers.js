export function formatDate(date) {
    return new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Europe/Paris",
    }).format(new Date(date));
}

// 12.3 => "12,3"
export function formatCredits(credits) {
    return credits.toLocaleString("fr-FR");
}

export const moveIcons = {
    pierre: "✊",
    feuille: "✋",
    ciseaux: "✌️"
};

export const resultTexts = {
    victoire: "Victoire ! +1 crédit",
    egalite: "Égalité !",
    defaite: "Défaite..."
};

export const rarityLabels = {
    commune: "Commune",
    rare: "Rare",
    epique: "Épique",
    legendaire: "Légendaire"
};
