// The login API is stubbed, so these tests need no real account on the shared demo site.
const submitLogin = (username: string, password: string) => {
  cy.visitHome();
  cy.get('#login2').click();
  cy.modalReady('logInModal');
  if (username) cy.get('#loginusername').type(username);
  if (password) cy.get('#loginpassword').type(password);
  cy.get('#logInModal').contains('button', 'Log in').click();
};

describe('Login', () => {
  [
    { title: 'wrong password', message: 'Wrong password.' },
    { title: 'unknown user', message: 'User does not exist.' },
  ].forEach(({ title, message }) => {
    it(`shows the API error: ${title}`, () => {
      const alert = cy.stub().as('alert');
      cy.on('window:alert', alert);
      cy.intercept('POST', '**/login', { body: { errorMessage: message } }).as('login');
      submitLogin('someone', 'secret');
      cy.wait('@login');
      cy.get('@alert').should('have.been.calledWith', message);
      cy.get('#nameofuser').should('not.be.visible');
    });
  });

  it('asks for both fields and sends no request when they are empty', () => {
    const alert = cy.stub().as('alert');
    cy.on('window:alert', alert);
    cy.intercept('POST', '**/login', cy.spy().as('loginRequest'));
    submitLogin('', '');
    cy.get('@alert').should('have.been.calledWith', 'Please fill out Username and Password.');
    cy.get('@loginRequest').should('not.have.been.called');
  });
});
