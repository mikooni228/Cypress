/// <reference types= 'cypress'/>

import LoginPage from '../../support/page_objects/loginPage'

describe('Market tests', function(){
  beforeEach(function(){
    cy.fixture('example').then(function(data){
      this.data=data
      this.loginpage = new LoginPage()
    })

  })
    it('login and confirm order', function(){
      this.loginpage.goTo(Cypress.env('url')+'loginpagePractise/')
      const homepage = this.loginpage.login(this.data.username, this.data.password)
      this.loginpage.verify()

      const productName = this.data.itemname
      homepage.goToHome('https://rahulshettyacademy.com/angularpractice/shop')
      homepage.verifyItemsCount().should("have.length", 4) //assertion
      homepage.addProduct1(productName)
      homepage.addProduct2()
      const cartpage = homepage.navigateToCheckout()

      const expectedTotal = 165000;
      cartpage.checkItemSum().then((actualTotal) => {
        expect(actualTotal).to.equal(expectedTotal) //assertion
      })
      const confirmationpage = cartpage.navigateToConfirmation()

      confirmationpage.choseCountry()
      confirmationpage.checkboxAndButton()
      confirmationpage.congratsMessageCheck().should('contain.text', "Success! Thank you! Your order will be delivered in next few weeks :-).") //assertion
    })
})
