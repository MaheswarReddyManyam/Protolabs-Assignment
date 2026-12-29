"use client";

import { useEffect, useRef, useState } from "react";
import { getQuotes } from "../api/client";

export default function useQuote(formData) {
    const [quotes, setQuotes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const requestId = useRef(0);

    useEffect(() => {
        if (!formData) return;
        const quantity = Number(formData.quantity);
        const length = Number(formData.length);
        const width = Number(formData.width);
        const height = Number(formData.height);

        const isValid =
            formData.material &&
            Number.isInteger(quantity) && quantity > 0 &&
            Number.isFinite(length) && length > 0 && length <= 400 &&
            Number.isFinite(width) && width > 0 && width <= 400 &&
            Number.isFinite(height) && height > 0 && height <= 150;

        // Invalidate previous requests and results.
        // Every new input invalidates previous requests.
        const currentRequestId = ++requestId.current;

        if (!isValid) {
            setQuotes([]);
            setIsLoading(false);
            setError("");
            return;
        }

        const controller = new AbortController();
        // Do not display prices belonging to previous form values.
        setQuotes([]);
        setError("");

        // Wait until the user stops editing.
        const timer = setTimeout(async () => {
            setIsLoading(true);

            try {
                const payload = {
                    material: formData.material,
                    quantity,
                    dimensions: {
                        length,
                        width,
                        height
                    }
                };

                const result = await getQuotes(payload, controller.signal);

                // Ignore responses from older requests.
                if (currentRequestId !== requestId.current) return;

                const quoteList = Array.isArray(result) ? result : result.data ?? [];

                setQuotes(quoteList);
            } catch (err) {
                if (err.name === "AbortError") return;

                if (currentRequestId === requestId.current) {
                    setError(err.message || "Unable to generate quote");
                }
            } finally {
                if (currentRequestId === requestId.current) {
                    setIsLoading(false);
                }
            }
        }, 500);

        // Cleanup runs when formData changes or the component unmounts.
        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [formData]);

    return { quotes, isLoading, error };
}