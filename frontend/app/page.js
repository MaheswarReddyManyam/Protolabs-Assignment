"use client";

import { useEffect, useState } from "react";
import { getCatalogue } from "../api/client";

import QuoteForm from "@/components/QuoteForm";
import QuoteBreakdown from "@/components/QuoteBreakdown";
import QuoteOptions from "@/components/QuoteOptions";
import useQuote from "@/hooks/useQuote";

export default function Home() {

  const [materials, setMaterials] = useState([]);
  const [isCatalogueLoading, setIsCatalogueLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState("");

  const [quoteInput, setQuoteInput] = useState(null);

  const [selectedQuote, setSelectedQuote] = useState(null);

  const {
    quotes,
    isLoading: isQuoteLoading,
    error: quoteError,
  } = useQuote(quoteInput);

  // Load material catalogue once when the page loads
  useEffect(() => {
    async function loadCatalogue() {
      try {
        const result = await getCatalogue();

        const catalogueMaterials =result.data?.materials ?? [];

        setMaterials(
          catalogueMaterials.map((material) => ({
            code: material.code,
            name: material.name,
          })),
        );
      } catch (err) {
        setCatalogueError(err.message || "Unable to load materials");
      } finally {
        setIsCatalogueLoading(false);
      }
    }

    loadCatalogue();
  }, []);

  function handleFormChange(formData) {
    setQuoteInput(formData);

    // Previous selection belongs to previous form values.
    setSelectedQuote(null);
  }

  // Select Standard by default whenever new quotes arrive
  useEffect(() => {
    if (quotes.length === 0) {
      setSelectedQuote(null);
      return;
    }

    setSelectedQuote(quotes.find(
      (quote) => quote.lead_time?.toLowerCase() === "standard",
    ) || quotes[0]);

  }, [quotes]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold">Instant CNC Quote</h1>

          <p className="text-gray-600 mt-2">
            Configure your part and get instant pricing.
          </p>
        </header>

        {isCatalogueLoading ? (
          <p>Loading materials...</p>
        ) : catalogueError ? (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
            {catalogueError}
          </div>
        ) : (
          <QuoteForm
            materials={materials}
            onFormChange={handleFormChange}
          />
        )}

        {isQuoteLoading && (
          <p className="text-sm text-gray-500">Updating your quote...</p>
        )}

        {/* Quote API error */}
        {quoteError && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
            {quoteError}
          </div>
        )}

        {quotes.length > 0 && (
          <>
            <QuoteOptions
              quotes={quotes}
              selectedQuote={selectedQuote}
              onSelectQuote={setSelectedQuote}
            />

            <QuoteBreakdown quote={selectedQuote} />
          </>
        )}
      </div>
    </main>
  );
}
