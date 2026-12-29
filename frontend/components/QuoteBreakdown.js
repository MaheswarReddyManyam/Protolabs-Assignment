
export default function QuoteBreakdown({ quote }) {
    if (!quote) return null;

    const rows = [
        ["Volume", quote.volume_cm3],
        ["Material cost per part", quote.material_cost_per_part],
        ["Machining cost per part", quote.machining_cost_per_part],
        ["Parts subtotal", quote.parts_subtotal],
        ["Setup fee", quote.setup_fee],
    ];

    return (
        <section className="bg-white border rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold">
                    Price Breakdown
                </h2>

                <span className="text-sm text-gray-500 capitalize">
                    ({quote.lead_time} delivery)
                </span>
            </div>

            <div className="space-y-3">
                {rows.map(([label, value]) => (
                    value !== undefined && value !== null && (
                        <div key={label}
                            className="flex justify-between text-sm">
                            <span className="text-gray-600">{label}</span>
                            <span className="font-medium">
                                {label === "Volume"
                                    ? `${Number(value).toFixed(2)} cm³`
                                    : `$${Number(value).toFixed(2)}`}
                            </span>
                        </div>
                    )
                ))}
                {Number(quote.discount_amount) > 0 && (
                    <div className="flex justify-between text-sm text-green-700">
                        <span>
                            Discount ({Number(quote.discount_rate) * 100}%)
                        </span>
                        <span>−${Number(quote.discount_amount).toFixed(2)}</span>
                    </div>
                )}
            </div>

            <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${Number(quote.total).toFixed(2)}</span>
            </div>
        </section>
    );
}
