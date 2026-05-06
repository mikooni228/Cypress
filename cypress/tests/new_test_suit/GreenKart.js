/// <reference types= 'cypress'/>

describe('suit', ()=>{
    it('case', ()=>{
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/')

        //find products by ca and add to cart the 3rd item in the array
        cy.get('.search-keyword').type('ca')
        cy.wait(2000) // to allow page elements after search load and avoid errors
        //validation to check if we have 4 products in the row (array)
        cy.get(".products").find('.product').as('get_products').should("have.length", 4).then(function(){
            console.log('test syn') // check syncronized log in the console - will be shown in this step
        })
        cy.get('@get_products').eq(2).contains("ADD TO CART").click()

        //find and add to cart a product using "each" loop
        // add to cart the item with the name Carrot
        cy.get('@get_products').each(($el) => {
            const text = $el.find('h4.product-name').text()
            if(text.includes('Carrot')){
                cy.wrap($el).contains("ADD TO CART").click()
            }
        })

        // verify that logo contain the correct text
        cy.get('.brand').as('logo').should("have.text", 'GREENKART')
        cy.get('@logo').then(function(logotext){
            cy.log(logotext.text())
            })
        console.log('test not syn') // this log will be shown immediately

        // navigate to the cart
        cy.get('a.cart-icon').click()
        cy.get('ul.cart-items').find('li.cart-item:visible').should('have.length', 2)
        cy.get('button').contains('PROCEED TO CHECKOUT').click()
        cy.get('button').contains('Place Order').click()
    })
})