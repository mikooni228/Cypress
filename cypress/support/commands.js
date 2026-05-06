// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

//my commands ->
Cypress.Commands.add('checkSum', () => {
  let total = 0;
  return cy.get('tr td.text-center:nth-child(4) strong')
    .each(($el) => {
      const amount = Number($el.text().split(' ')[1].trim());
      total += amount; //means total=total+amount
    })
    .then(() => cy.wrap(total));
});


Cypress.Commands.add('Login', () => {
  //Login - it's our new method name
  cy.request("POST", "https://rahulshettyacademy.com/api/ecom/auth/login",
    {
      userEmail: "daycen.mitchell@milkads.org",
      userPassword: "Test1234"
    })
    //where POST - it's our method, url - endpoint, array - payload
    .then(function (response) {
      expect(response.status).to.equal(200)
      //simple assertion for status 200 to be sure that all is good here and credentials are valid
      Cypress.env("token", response.body.token)
      //Environmental variable contains key value (token) and the actual value (response.body.token). To call this variable we need to write whatever we want in the framework Cypress.env("token")
    })
})
