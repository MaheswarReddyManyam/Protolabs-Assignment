
"use client";

import { useState } from "react";

const MAX_DIMENSIONS = {
    length: 400,
    width: 400,
    height: 150
};

export default function QuoteForm({ materials, onFormChange }) {
    const [formData, setFormData] = useState({
        material: "",
        length: "",
        width: "",
        height: "",
        quantity: "1"
    });

    const [errors, setErrors] = useState({});

    function validateField(name, value) {
        if (name === "material") {
            return value ? "" : "Please select a material";
        }

        if (["length", "width", "height"].includes(name)) {
            const number = Number(value);

            if (value === "" || !Number.isFinite(number) || number <= 0) {
                return "Enter a valid positive dimension";
            }

            if (number > MAX_DIMENSIONS[name]) {
                return `Maximum ${name} is ${MAX_DIMENSIONS[name]} mm`;
            }
        }

        if (name === "quantity") {
            const number = Number(value);

            if (!Number.isInteger(number) || number <= 0) {
                return "Quantity must be a positive integer";
            }
        }

        return "";
    }

    function handleChange(event) {
        const { name, value } = event.target;

        const updatedForm = {
            ...formData,
            [name]: value
        };

        setFormData(updatedForm);

        setErrors(prev => ({
            ...prev,
            [name]: validateField(name, value)
        }));

        // Send updated values to page.js.
        onFormChange(updatedForm);
    }

    // Discount message
    const quantity = Number(formData.quantity);
    let discountMessage = "";

    if (Number.isInteger(quantity) && quantity > 0) {
        if (quantity < 10) {
            discountMessage =
                `Add ${10 - quantity} more parts to save 10%.`;
        } else if (quantity < 100) {
            const remaining = 100 - quantity;

            discountMessage =
                remaining <= 10
                    ? `You're saving 10%! Add ${remaining} more parts to unlock 20% savings.`
                    : "You're saving 10% with this quantity.";
        } else {
            discountMessage =
                "You've unlocked our best volume discount!";
        }
    }

    return (
        <form
            onSubmit={event => event.preventDefault()}
            className="bg-white border rounded-xl p-6 space-y-5 shadow-sm"
        >
            <h2 className="text-xl font-semibold">
                Configure Your Part
            </h2>

            {/* Material */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Material
                </label>

                <select
                    name="material"
                    value={formData.material}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="">Select material</option>

                    {materials.map(material => (
                        <option
                            key={material.code}
                            value={material.code}
                        >
                            {material.name}
                        </option>
                    ))}
                </select>

                {errors.material && (
                    <p className="text-red-600 text-sm mt-1">
                        {errors.material}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">
                    Dimensions (mm)
                </label>

                <div className="grid grid-cols-3 gap-3">
                    {["length", "width", "height"].map(field => (
                        <div key={field}>
                            <input
                                type="number"
                                name={field}
                                placeholder={field}
                                value={formData[field]}
                                onChange={handleChange}
                                min="0.01"
                                max={MAX_DIMENSIONS[field]}
                                step="any"
                                className="w-full border rounded-lg p-3"
                            />

                            {errors[field] && (
                                <p className="text-red-600 text-xs mt-1">
                                    {errors[field]}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="quantity" className="block text-sm font-medium mb-2">
                    Quantity
                </label>

                <input
                    id="quantity"
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    step="1"
                    className="w-full border rounded-lg p-3"
                />

                {errors.quantity && (
                    <p className="text-red-600 text-sm mt-1">
                        {errors.quantity}
                    </p>
                )}
            </div>

            {discountMessage && (
                <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                    <p className="text-sm text-green-700">
                        {discountMessage}
                    </p>
                </div>
            )}
        </form>
    );
}