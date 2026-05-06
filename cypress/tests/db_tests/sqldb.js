/// <reference types="cypress" />

describe('Aurora DB Test', function () {
  it('runs a simple query and uses the result', function () {
    cy.task('queryDb', 'SELECT * FROM test_table').then((result) => {
      const data = result[0]; // Get the first row
      cy.log(data.age.toString())

      cy.visit('https://google.com')

      // Interact after visit
      cy.get("#APjFqb").type(data.age.toString()).type('{Enter}')
    })
  })
})
