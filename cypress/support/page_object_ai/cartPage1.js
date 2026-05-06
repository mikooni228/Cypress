class CartPage {
  checkout() {
    cy.get('.subtotal > ul > :nth-child(3) > .btn').click()
  }

  enterCountry(country) {
    cy.get('.form-group > .input').type(country)
  }

  selectCountrySuggestion() {
    cy.get('.ta-item > .ng-star-inserted').click()
  }

  placeOrder() {
    cy.get('.btnn').click()
  }
}

export default CartPage;