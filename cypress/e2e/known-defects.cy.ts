// Defects found on the demo site. Cypress has no "expected failure" marker, so these
// tests record the current wrong behaviour. If one fails, the defect was probably fixed.
describe('Known defects', () => {
  beforeEach(() => {
    cy.visitHome();
    cy.openCart();
    cy.placeOrder({ name: 'Test Buyer', card: '4111111111111111' });
  });

  it('DEFECT: an empty cart can be purchased', () => {
    cy.get('.sweet-alert').should('contain', 'Thank you for your purchase!').and('contain', 'Amount: 0 USD');
  });

  it('DEFECT: the order date shows the previous month', () => {
    const now = new Date();
    // getMonth() starts at 0 and the site prints it without adding 1.
    const shown = `Date: ${now.getDate()}/${now.getMonth()}/${now.getFullYear()}`;
    cy.get('.sweet-alert').should('contain', shown);
  });
});
