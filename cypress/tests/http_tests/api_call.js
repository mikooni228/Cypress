describe('First test suite', function () {
    it('First test case', function () {
        cy.request('POST', 'https://petstore.swagger.io/v2/user',
            {
                id: 555,
                username: "string",
                firstName: "string",
                lastName: "string",
                email: "string",
                password: "string",
                phone: "string",
                userStatus: 0
            })
            .then(
                (response) => {
                    // response.body is automatically serialized into JSON
                    expect(response.body).to.have.property('message', '555') // true
                })
    })
})