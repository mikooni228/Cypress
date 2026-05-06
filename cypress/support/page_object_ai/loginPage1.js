class LoginPage {
  goTo(url) {
    cy.visit(url)
  }

  loginWithEmail(email, password) {
    cy.get('#userEmail').type(email)
    cy.get('#userPassword').type(password)
    cy.get('#login').click()
  }

  verifySidebarText(expectedText) {
    cy.get('#sidebar > p').should('have.text', expectedText)
  }
}

export default LoginPage;