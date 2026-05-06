/// <reference types= 'cypress'/>

describe ('testtest', function (){
    it('filter test', function(){
        const possitionName = "Engineer"
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('.tableFixHead #product td:nth-child(2)').filter(`:contains(${possitionName})`).should('have.length', 2)
    })
})