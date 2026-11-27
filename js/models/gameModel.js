import { baseUrl, apiErrorMessage } from "../utils/global.js";

export async function playMove(move, token) {
    try {

        const response = await fetch(`${baseUrl}/game/play`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({move})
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
