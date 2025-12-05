describe('Sauce Demo Login', () => {
  it('should login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('#shopping_cart_container').click()
    cy.get('#checkout').click()

    cy.get('#first-name').type('John')
    cy.get('#last-name').type('Doe')
    cy.get('#postal-code').type('12345')
    cy.get('#continue').click()
    cy.get('#finish').click()

    cy.get('.complete-header').should('have.text', 'Thank you for your order!')

    cy.get('#back-to-products').click()

  })
})