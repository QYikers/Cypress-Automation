describe('Alert Test', () => {
  it('Testing Alerts', () => {
    cy.visit('https://the-internet.herokuapp.com/javascript_alerts')
    cy.contains('Click for JS Alert').click()
    cy.on('window:alert', (str) => {
      expect(str).to.equal('I am a JS Alert')
    })
    cy.get('#result').should('have.text', 'You successfully clicked an alert')

    cy.contains('Click for JS Confirm').click()
    cy.on('window:confirm', (str) => {
      expect(str).to.equal('I am a JS Confirm')
    })
    cy.get('#result').should('have.text', 'You clicked: Ok')


    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Luke')
    })
    cy.contains('Click for JS Prompt').click()
    cy.get('#result').should('have.text', 'You entered: Luke')
  })
})