import CartPage from "./cartPage"

class HomePage
{
    goToHome(url)
    {
        cy.visit(url)
    }

    verifyItemsCount()
    {
        return cy.get("[class*='col-md-6']").as('get_products')
    }
    
    addProduct1(productName)
    {
        cy.get('@get_products').filter(`:contains(${productName})`).then($element =>{
            cy.wrap($element).should('have.length', 1)
            cy.wrap($element).contains('button', 'Add').click()

        })
    }  
    
    addProduct2()
    {
        cy.get("@get_products").eq(0).contains('button', 'Add').click()
    }

    navigateToCheckout()
    {
        cy.contains('a', 'Checkout').click()
        return new CartPage() //reffer to another page
    }
}

  
  export default HomePage;
  