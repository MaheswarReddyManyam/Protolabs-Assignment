
"use client";
import { getDeliveryDate } from "@/utils/date";

export default function QuoteOptions({ quotes, selectedQuote, onSelectQuote }) {
    function getOptionName(quote) {
        return quote.lead_time;
    }

    function getTotal(quote) {
        return Number(quote.total ?? 0).toFixed(2);
    }

    function getUnitPrice(quote) {
        return Number(quote.unit_price ?? 0).toFixed(2);
    }

    function getDeliveryDays(quote) {
        return quote.delivery_days ?? "-";
    }

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold">Available Quote Options</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quotes.map((quote, index) => {
                    const name = getOptionName(quote);
                    const selected = selectedQuote?.lead_time === quote.lead_time;

                    return (
                        <button
                            type="button"
                            key={name}
                            onClick={() => onSelectQuote(quote)}
                            className={`text-left bg-white border rounded-xl p-5 transition cursor-pointer ${selected
                                ? "border-blue-600 ring-2 ring-blue-100 shadow-lg"
                                : "hover:border-gray-400"
                                }`}
                            aria-pressed={selected}
                        >
                            <h3 className="font-semibold text-lg capitalize">
                                {name}
                            </h3>

                            <p className="text-2xl font-bold mt-3">
                                ${getTotal(quote)}
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                ${getUnitPrice(quote)} / part
                            </p>

                            <p className="text-gray-600 mt-3">
                                Delivery: {getDeliveryDays(quote)} days
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                Expected by {getDeliveryDate(quote.delivery_days)}
                            </p>
                            {/* <p className="text-sm text-blue-600 mt-3">
                                {selected ? "Selected" : "Select option"}
                            </p> */}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
