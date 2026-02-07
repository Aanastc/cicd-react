describe("Counter E2E", () => {
	it("incrementa o contador", () => {
		cy.visit("http://localhost:5173");
		cy.contains("Increment").click();
		cy.contains("Count: 1");
	});
});
