export function getDeliveryDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}