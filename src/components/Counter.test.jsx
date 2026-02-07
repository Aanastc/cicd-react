import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "./Counter";

describe("Counter component", () => {
	it("increments the counter value", () => {
		render(<Counter />);

		const count = screen.getByTestId("count");
		const button = screen.getByText("Increment");

		fireEvent.click(button);

		expect(count).toHaveTextContent("Count: 1");
	});
});
