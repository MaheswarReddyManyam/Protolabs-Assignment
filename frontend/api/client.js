
const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

async function handleResponse(response) {
    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.err || result.msg || "Something went wrong"
        );

        error.status = response.status;
        error.code = result.err;
        error.details = result.data;

        throw error;
    }

    return result;
}

export async function getCatalogue() {
    const response = await fetch(`${API_URL}/ops/catalogue/get`);

    return handleResponse(response);
}

export async function getQuotes(payload, signal) {
    const response = await fetch(`${API_URL}/ops/quotes/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal // allows AbortController to cancel the fetch request.
    });

    return handleResponse(response);
}