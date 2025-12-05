describe('DropDown Text', () => {
  it('Testing DropDown', () => {
    cy.visit('https://the-internet.herokuapp.com/dropdown')  

    cy.get('#dropdown').as('dropdownMenu')

    cy.get('@dropdownMenu').select('Option 1').should('have.value', '1')
    cy.get('@dropdownMenu').select('Option 2').should('have.value', '2')
  })
})