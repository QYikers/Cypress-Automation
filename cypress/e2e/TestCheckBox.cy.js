describe('TextBox Checking', () => {
  it('passes', () => {
    cy.visit('https://the-internet.herokuapp.com/checkboxes')

    cy.get('input[type="checkbox"]').eq(0).as('checkbox1')
    cy.get('input[type="checkbox"]').eq(1).as('checkbox2')

    cy.get('@checkbox1').should('not.be.checked')
    cy.get('@checkbox2').should('be.checked')

    cy.get('@checkbox1').check().should('be.checked')
    cy.get('@checkbox2').uncheck().should('not.be.checked')

  })
})