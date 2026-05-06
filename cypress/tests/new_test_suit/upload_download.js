/// <reference types= 'cypress'/>

describe ('excel', function(){
    it ('excel', function(){
        const replaceNum = 350
        const replaceSearchText = 'Apple'
        cy.visit('https://rahulshettyacademy.com/upload-download-test/index.html')
        cy.get('#downloadButton').click()
        const filePath1 = (Cypress.config('downloadsFolder') + '/download.xlsx')
        cy.task('writeExcelTest', {searchText:replaceSearchText, replaceText:replaceNum, change:{ rowChange: 0, colChange: 2 }, filePath:filePath1})

        cy.get('#fileinput').selectFile(filePath1)
        cy.contains(replaceSearchText).parent().parent().find('#cell-4-undefined').should('have.text', replaceNum)
    })
})