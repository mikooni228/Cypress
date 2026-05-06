/// <reference types="cypress" />

describe('First test suite', function () {
    it('First test case', function () {
        cy.visit('https://rahulshettyacademy.com/angularAppdemo/')
        cy.intercept('GET', "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty", (req) => {
            req.url = "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=malhotra"
            req.continue((res) => {
                expect(res.statusCode).to.equal(403)
                //we will not get 403, coz it's not implemented
                // but if remove/comment this interception we will get the result and it's a huge security issue in the system
            })
        }).as("URL")
        cy.get('.btn-primary').click()
        cy.wait('@URL')
    })
})