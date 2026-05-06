import {Given, When, Then, Before} from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from '../../support/page_objects/loginPage'
const loginpage = new LoginPage()
//const homepage = loginpage
//const cartpage = homepage
//const confirmationpage = cartpage

Before(function () {
  cy.fixture('example').then((data) => {
    this.data = data;
  });
});

Given ('Navigate to login page', function(){
    loginpage.goTo(Cypress.env('url')+'loginpagePractise/')
})
When ('Login, redirect and verify home page', function(){
    this.homepage = loginpage.login(this.data.username, this.data.password)
    loginpage.verify()
})

When ('Login with data, redirect and verify home page', function(dataTable){
    this.homepage = loginpage.login(dataTable.rawTable[1][0],dataTable.rawTable[1][1])
    loginpage.verify() 
})

When ('On the home page', function(){
    this.homepage.goToHome('https://rahulshettyacademy.com/angularpractice/shop')
})
When ('Check the item count in the line, and add items to cart', function(){
    const productName = this.data.itemname
    this.homepage.verifyItemsCount().should("have.length", 4) //assertion
    this.homepage.addProduct1(productName)
    this.homepage.addProduct2()
    this.cartpage = this.homepage.navigateToCheckout()
})
When ('Validate the total sum', function(){
     
    const expectedTotal = 165000;
    this.cartpage.checkItemSum().then((actualTotal) => {
    expect(actualTotal).to.equal(expectedTotal) //assertion
    })
    this.confirmationpage = this.cartpage.navigateToConfirmation()
})
Then ('Select the country, submit and verify', function(){
    this.confirmationpage.choseCountry()
    this.confirmationpage.checkboxAndButton()
    this.confirmationpage.congratsMessageCheck().should('contain.text', "Success! Thank you! Your order will be delivered in next few weeks :-).") //assertion
})