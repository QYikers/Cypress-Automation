describe('Login Test', () => {

  beforeEach(() => {
    cy.visit('https://the-internet.herokuapp.com/login')
  })
  it('it should be able to log in ', () => {
    
    cy.get('#username').type('tomsmith')
    cy.get('#password').type('SuperSecretPassword!')
    cy.get('button[type="submit"]').click()
    cy.get('#flash').should('contain.text', 'You logged into a secure area!')
    cy.get('a[href="/logout"]').click()
    
    cy.get('#flash').should('contain.text', 'You logged out of the secure area!')
  })
  it('it should not be able to log in with invalid credentials', () => {
   
    cy.get('#username').type('invalidUser')
    cy.get('#password').type('invalidPassword')
    cy.get('button[type="submit"]').click()
    cy.get('#flash').should('contain.text', 'Your username is invalid!')
  })
});

it('Testing of Checkboxes', function() {});