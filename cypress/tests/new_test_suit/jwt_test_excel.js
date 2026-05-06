/// <reference types='cypress'/>

describe('Data refresh suit', () => {
    it('download and valdiate sample data excel file case', function () {
        const nameTest = 'ABC'
        cy.visit('https://www.wisdomaxis.com/technology/software/data/for-reports/')
        cy.get('[download="Data Join vs Data Blending.xlsx"]').click()
        const filePath1 = (Cypress.config('downloadsFolder') + '/Data Join vs Data Blending.xlsx')
        cy.task('excelToJsonConverter', filePath1).then((rows) => {
            console.log(rows.Department[1].C)
            expect(nameTest).to.equal(rows.Department[1].C)
        })
    })
})
