class HomePage {
  addProductByIndex(index) {
    cy.get(`:nth-child(${index}) > .card > .card-body > .w-10`).click()
  }

  verifyProductAddedMessage(expectedText) {
    cy.get('.ng-trigger > .ng-tns-c4-2').should('have.text', expectedText)
  }

  goToCart() {
    cy.get(':nth-child(4) > .btn').click()
  }
}

export default HomePage;