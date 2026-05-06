/// <reference types= 'cypress'/>

describe('test',()=>{
    it('case', ()=>{
        const monthName = "June";
        const monthNum = "6";
        const date = "15";
        const year = "2027";


        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers')
        cy.get('button[class*="calendar-button"]').click()
        cy.get('button[class*="label"]').click().click()
        cy.get('div[class*="years"]').contains(year).click()
        cy.get('div[class*="months"]').contains(monthName).click()
        cy.get('div[class*="days"]').contains(date).click()
        cy.get('div[class*="inputGroup"]').as('datep').find('input[name*="day"]').should('have.value', date)
        cy.get('@datep').find('input[name*="month"]').should('have.value', monthNum)
        cy.get('@datep').find('input[name*="year"]').should('have.value', year)

    })
})