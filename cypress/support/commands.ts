declare global {
  namespace Cypress {
    interface Chainable {
      /** Open the home page and wait until the site has given this visitor a cart. */
      visitHome(): Chainable<void>;
      /** Open a product from the home page and add it to the cart. */
      addToCart(productName: string): Chainable<void>;
      /** Open the cart and wait until its contents have loaded. */
      openCart(): Chainable<void>;
      /** Wait until a pop-up form is ready for typing. */
      modalReady(id: string): Chainable<void>;
      /** Fill in the order form on the cart page and submit it. */
      placeOrder(order?: { name?: string; card?: string }): Chainable<void>;
    }
  }
}

Cypress.Commands.add('visitHome', () => {
  cy.visit('/');
  // Without this cookie the site uses one cart shared by all such visitors.
  cy.document().its('cookie').should('contain', 'user=');
});

Cypress.Commands.add('addToCart', (productName) => {
  cy.intercept('POST', '**/addtocart').as('addToCart');
  cy.visitHome();
  cy.contains('.hrefch', productName).click();
  cy.contains('h2.name', productName).should('be.visible');
  cy.contains('a', 'Add to cart').click();
  cy.wait('@addToCart').its('response.statusCode').should('eq', 200);
});

Cypress.Commands.add('openCart', () => {
  cy.intercept('POST', '**/viewcart').as('viewCart');
  cy.visit('/cart.html');
  cy.wait('@viewCart');
});

Cypress.Commands.add('modalReady', (id) => {
  // The pop-up takes focus when its opening animation ends. Typing before that loses text.
  cy.focused().should('have.id', id);
});

Cypress.Commands.add('placeOrder', ({ name, card } = {}) => {
  cy.contains('button', 'Place Order').click();
  cy.modalReady('orderModal');
  if (name) cy.get('#name').type(name);
  if (card) cy.get('#card').type(card);
  cy.contains('button', 'Purchase').click();
});

export {};
