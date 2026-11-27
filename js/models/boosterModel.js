import { baseUrl, apiErrorMessage } from "../utils/global.js";

export async function getBoosters(token) {
    try {

        const response = await fetch(`${baseUrl}/boosters`, {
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

export async function buyBooster(token) {
    try {

        const response = await fetch(`${baseUrl}/boosters`, {
            method: "POST",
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

export async function openBooster(id, token) {
    try {

        const response = await fetch(`${baseUrl}/boosters/${id}/open`, {
            method: "POST",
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
