class ConfirmationPage 
{
    choseCountry()
    {
        cy.get("#country").type('Ukraine')
        cy.wait(4000)
        cy.get('.suggestions').contains('Ukraine').click()
        cy.get("#country").should('have.value', 'Ukraine')
    }  
    
    checkboxAndButton()
    {
        cy.get('label[for="checkbox2"]').click()
        cy.contains('input', 'Purchase').click()
    }

    congratsMessageCheck()
    {
        return cy.get('.alert-success')
    }
}
  
  export default ConfirmationPage;
  