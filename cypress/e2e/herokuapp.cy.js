it('should remove and add an element', () => {
  cy.visit('https://the-internet.herokuapp.com/add_remove_elements/');

  for (let i = 0; i < 5; i++) {
    cy.contains('Add Element').click();
  }
  cy.get('.added-manually').should('have.length', 5);
  cy.get('.added-manually').eq(4).click();
  cy.get('.added-manually').should('have.length', 4);

 cy.get('.added-manually').each(($btn) => {
   cy.wrap($btn).should('have.text', 'Delete');
 });

});