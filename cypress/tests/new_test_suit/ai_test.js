/// <reference types= 'cypress'/>

import LoginPage from '../../support/page_object_ai/loginPage1'
import HomePage from '../../support/page_object_ai/homePage1'
import CartPage from '../../support/page_object_ai/cartPage1'

describe('Cypress studio', function(){
    beforeEach(function(){
        // You can use fixtures if needed for credentials
        this.loginPage = new LoginPage()
        this.homePage = new HomePage()
        this.cartPage = new CartPage()
    })

    it('should login, add products, and complete order', function(){
        // Login
        this.loginPage.goTo('https://rahulshettyacademy.com/client')
        this.loginPage.loginWithEmail('daycen.mitchell@milkads.org', 'Test1234')
        this.loginPage.verifySidebarText(' Home | Search')

        // Home Page actions
        this.homePage.addProductByIndex(1)
        this.homePage.addProductByIndex(2)
        this.homePage.verifyProductAddedMessage(' Product Added To Cart ')
        this.homePage.goToCart()

        // Cart Page actions
        this.cartPage.checkout()
        this.cartPage.enterCountry('Ukr')
        this.cartPage.selectCountrySuggestion()
        this.cartPage.placeOrder()
    })
})