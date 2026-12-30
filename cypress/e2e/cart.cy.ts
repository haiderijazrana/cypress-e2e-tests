describe('Cart and checkout', () => {
  it('buys a product and shows the right amount', () => {
    const alert = cy.stub().as('alert');
    cy.on('window:alert', alert);
    cy.addToCart('Samsung galaxy s6');
    cy.get('@alert').should('have.been.calledWith', 'Product added');
    cy.openCart();
    cy.get('#tbodyid tr').should('have.length', 1).and('contain', 'Samsung galaxy s6');
    cy.get('#totalp').should('have.text', '360');

    cy.placeOrder({ name: 'Test Buyer', card: '4111111111111111' });
    cy.get('.sweet-alert')
      .should('contain', 'Thank you for your purchase!')
      .and('contain', 'Amount: 360 USD')
      .and('contain', 'Name: Test Buyer');
  });

  it('adds up the total for several products', () => {
    cy.addToCart('Samsung galaxy s6');
    cy.addToCart('Nokia lumia 1520');
    cy.openCart();
    cy.get('#tbodyid tr').should('have.length', 2);
    cy.get('#totalp').should('have.text', '1180');
  });

  it('removes a product from the cart', () => {
    cy.addToCart('Samsung galaxy s6');
    cy.openCart();
    cy.intercept('POST', '**/deleteitem').as('deleteItem');
    cy.contains('#tbodyid tr', 'Samsung galaxy s6').contains('a', 'Delete').click();
    cy.wait('@deleteItem').its('response.statusCode').should('eq', 200);
    cy.openCart();
    cy.get('#tbodyid tr').should('not.exist');
  });

  it('does not place an order without a name and card', () => {
    const alert = cy.stub().as('alert');
    cy.on('window:alert', alert);
    cy.visitHome();
    cy.openCart();
    cy.placeOrder();
    cy.get('@alert').should('have.been.calledWith', 'Please fill out Name and Creditcard.');
    cy.get('.sweet-alert.visible').should('not.exist');
  });
});
