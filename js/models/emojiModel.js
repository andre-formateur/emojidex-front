import { baseUrl, apiErrorMessage } from "../utils/global.js";

export async function getEmojis(filters, token) {
    try {

        // { type: "animaux", rarity: "tous", owned: "false" } => type=animaux&rarity=tous&owned=false
        const params = new URLSearchParams(filters);

        const response = await fetch(`${baseUrl}/emojis?${params}`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });
        const data = await response.json();

        if(!response.ok) {
            throw data;
        }

        return data;

    } catch(data) {

        if(data.error) {
            throw new Error(data.error);
        }

        throw new Error(apiErrorMessage);
    }

}

export async function getRarities() {
    try {

        const response = await fetch(`${baseUrl}/rarities`);
        const rarities = await response.json();
        return rarities;

    } catch(error) {

        throw new Error(apiErrorMessage);
    }

}
