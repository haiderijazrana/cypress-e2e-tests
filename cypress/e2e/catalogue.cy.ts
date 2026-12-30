describe('Catalogue', () => {
  it('lists products from the live API', () => {
    cy.visit('/');
    cy.get('#tbodyid .card').should('have.length', 9);
    cy.get('#tbodyid .card h5').each(($price) => {
      expect($price.text()).to.match(/^\$\d+/);
    });
  });

  it('filters products by category', () => {
    cy.intercept('POST', '**/bycat').as('byCategory');
    cy.visit('/');
    cy.get('#tbodyid .card').should('have.length', 9);
    cy.contains('.list-group-item', 'Laptops').click();
    cy.wait('@byCategory').then(({ request, response }) => {
      const body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
      expect(body).to.deep.equal({ cat: 'notebook' });
      cy.get('#tbodyid .card').should('have.length', response?.body.Items.length);
    });
    cy.contains('.hrefch', 'MacBook air').should('be.visible');
    cy.contains('.hrefch', 'Samsung galaxy s6').should('not.exist');
  });

  it('shows exactly what the API returns', () => {
    cy.intercept('GET', '**/entries', { fixture: 'products.json' }).as('entries');
    cy.visit('/');
    cy.wait('@entries');
    cy.get('#tbodyid .card').should('have.length', 2);
    cy.contains('.card', 'Stub Phone Plus').should('contain', '$250');
  });

  it('keeps the menu usable when the product API is down', () => {
    cy.intercept('GET', '**/entries', { statusCode: 500, body: {} }).as('entries');
    cy.visit('/');
    cy.wait('@entries');
    cy.get('#tbodyid .card').should('not.exist');
    cy.get('#cartur').should('be.visible');
  });
});
