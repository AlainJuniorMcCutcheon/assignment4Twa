describe('Testing todo app', () => {
    it('Displays the title & 3 todos', () => {
        // Complete the code here
    })

    it('Adds a new todo', () => {
        // Complete the code here
    })

    it('Toggles a todo', () => {
        // Complete the code here
    })

    it('Removes a todo', () => {
        // Complete the code here
    })

    it('Does not create an empty todo', () => {
        // Leave this code as is.
        // Modify the App.js until this test passes

        cy.visit('http://localhost:3000')

        cy.get('ul').find('li').should('have.length', 3)

        const stub = cy.stub()

        cy.on('window:alert', stub)

        cy.get('#root > div > form > button')
            .click()
            .then(() => {
                expect(stub.getCall(0)).to.be.calledWith('You must enter a todo text.')
            })

        cy.get('ul').find('li').should('have.length', 3)
    })
})