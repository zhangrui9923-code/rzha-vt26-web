import { PROXY_URL, PROXY_KEY } from "./apiConfig.js";

export function searchDishes(params) {
    const query = new URLSearchParams(params);

    return fetch(`${PROXY_URL}/recipes/complexSearch?${query}`, {
        headers: {
            "X-DH2642-Group": "743",
            "X-DH2642-Key": PROXY_KEY
        }
    })
        .then(gotResponseACB)
        .then(keepResultsACB);

    function gotResponseACB(r) {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
    }

    function keepResultsACB(data) {
        return data.results;
    }
}

export function getMenuDetails(ids) {
    const params = new URLSearchParams({ ids: ids });

    return fetch(`${PROXY_URL}/recipes/informationBulk?${params}`, {
        headers: {
            "X-DH2642-Group": "743",
            "X-DH2642-Key": PROXY_KEY
        }
    })
        .then(gotResponseACB);

    function gotResponseACB(r) {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
    }
}

export function getDishDetails(id) {
    return getMenuDetails([id]).then(keepFirstACB);

    function keepFirstACB(arr) {
        return arr[0];
    }
}