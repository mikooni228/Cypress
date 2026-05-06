/// <reference types='cypress'/>

describe('jwt suit', () => {
    it('jwt case', () => {
        cy.Login().then(function () {
            cy.visit('https://rahulshettyacademy.com/client', {
                onBeforeLoad: function (window) {
                    window.localStorage.setItem('token', Cypress.env('token'))
                }
            })
        })

        cy.get('div h5 b').eq(1).as('ProductName') // Set alias
        cy.get("button.btn.w-10.rounded").eq(1).click()
        cy.get("[routerlink='/dashboard/cart']").click()
        cy.get("button.btn.btn-primary").eq(1).click()
        cy.get('[placeholder="Select Country"]').click().type('Uga')
        cy.get('[class*="ta-results"]').find('[class*="ta-item"]').each(($el) => {
            if ($el.text().includes('Uganda')) {
                cy.wrap($el).click()
            }
        })
        let prodTitle //set it as dynamic variable
        cy.get('[class*="action__submit"]').click()
        //find the product title
        cy.get('td [class*="m-3"] div.title').then(function (title) {
            prodTitle = title.text().trim()
        })
        cy.wait(2000)
        cy.contains('button', 'CSV').click()

        const filename = (Cypress.config('downloadsFolder')+'/order-invoice_daycen.mitchell.csv')
        // Parse and assert CSV content
        cy.readFile(filename).then(() => {
            cy.task('parseCsv', filename).then((csvData) => {
                expect(csvData[0]['Product Name']).to.eq(prodTitle)
            })
        })
    })
})
