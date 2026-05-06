/// <reference types= 'cypress'/>

describe('Cypress studio', function(){
    it('1', function(){
        /* ==== Generated with Cypress Studio ==== */
        //below code belongs to loginPage.js
        cy.visit('https://rahulshettyacademy.com/client');
        cy.get('#userEmail').type('daycen.mitchell@milkads.org');
        cy.get('#userPassword').type('Test1234');
        cy.get('#login').click();
        cy.get('#sidebar > p').should('have.text', ' Home | Search');
        //below code belongs to homePage.js
        cy.get(':nth-child(1) > .card > .card-body > .w-10').click();
        cy.get(':nth-child(2) > .card > .card-body > .w-10').click();
        cy.get('.ng-trigger > .ng-tns-c4-2').should('have.text', ' Product Added To Cart ');
        cy.get(':nth-child(4) > .btn').click();
        //below code belongs to cartPage.js
        cy.get('.subtotal > ul > :nth-child(3) > .btn').click();
        cy.get('.form-group > .input').type('Ukr');
        cy.get('.ta-item > .ng-star-inserted').click();
        cy.get('.btnn').click();
        /* ==== End Cypress Studio ==== */
    })
})