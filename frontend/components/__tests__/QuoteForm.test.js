import { render, screen, fireEvent } from "@testing-library/react";
import QuoteForm from "../QuoteForm";

const materials = [
    { code: "aluminium-6061", name: "Aluminium 6061" },
    { code: "stainless-304", name: "Stainless Steel 304" },
];

describe("QuoteForm", () => {
    test("renders material, dimensions and quantity fields", () => {
        render(
            <QuoteForm
                materials={materials}
                onFormChange={jest.fn()}
            />
        );

        expect(screen.getByText("Material")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("length")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("width")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("height")).toBeInTheDocument();
        expect(screen.getByLabelText("Quantity")).toBeInTheDocument();
    });

    test("shows an error when an invalid dimension is entered", () => {
        render(
            <QuoteForm
                materials={materials}
                onFormChange={jest.fn()}
            />
        );

        fireEvent.change(screen.getByPlaceholderText("length"), {
            target: { value: "-5" },
        });

        expect(screen.getByText("Enter a valid positive dimension")).toBeInTheDocument();
    });
    test("shows an error for zero quantity", ()=>{
        render(
            <QuoteForm
                materials={materials}
                onFormChange={jest.fn()}
            />
        )

        fireEvent.change(screen.getByLabelText("Quantity"), {
            target: {value: "0"}
        });
        expect(screen.getByText("Quantity must be a positive integer")).toBeInTheDocument()
    });
    test("shows an error when length exceeds maximum", () => {
        render(
            <QuoteForm materials={materials} onFormChange={jest.fn()} />
        );

        fireEvent.change(screen.getByPlaceholderText("length"), {
            target: { value: "450" },
        });

        expect(screen.getByText("Maximum length is 400 mm")).toBeInTheDocument();
    });

    test("shows discount message for quantity of 10", () => {
        render(
            <QuoteForm materials={materials} onFormChange={jest.fn()} />
        );

        fireEvent.change(screen.getByLabelText("Quantity"), {
            target: { value: "10" },
        });

        expect(screen.getByText("You're saving 10% with this quantity.")).toBeInTheDocument();
    });
});