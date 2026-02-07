import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "./Counter";

test("incrementa o contador", () => {
	render(<Counter />);

	const count = screen.getByTestId("count");
	const button = screen.getByText("Increment");

	fireEvent.click(button);

	expect(count).toHaveTextContent("Count: 1");
});
