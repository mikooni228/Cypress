/// <reference types= 'cypress'/>

describe('fake suit', function () {
    it('fake case', function () {
        cy.visit('https://rahulshettyacademy.com/angularAppdemo/')
        cy.intercept({
            method: 'GET',
            url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
        },

            {
                statusCode: 200,
                body: [{
                    "book_name": "RestAssured with Java",
                    "isbn": "LSA",
                    "aisle": "2303"
                }]
            }
        ).as('bookInterseption')
        cy.get('button.btn.btn-primary').click()
        cy.wait('@bookInterseption').then(({response}) => {
            cy.get('tr').should('have.length', response.body.length + 1)
        })
        cy.get('p').should('have.text', 'Oops only 1 Book available')

    })
})