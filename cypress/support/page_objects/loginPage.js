import HomePage from "./homePage"

class LoginPage {
    
  goTo(url)
    {
        cy.visit(url)
    }
  
  login(username, password) {
      
      cy.get('#username').type(username)
      cy.get('#password').type(password)
      cy.get('#signInBtn').click()
      return new HomePage()

    }

    verify()
    {
      cy.contains('Shop Name')//assertion - leave it here
    }

  }
  
  export default LoginPage;
  