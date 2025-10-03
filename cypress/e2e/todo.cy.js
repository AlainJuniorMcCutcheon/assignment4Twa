describe('Testing todo app', () => {
    it('Displays the title & 3 todos', () => {
        // Complete the code here
        cy.visit('http://localhost:3000')
        cy.contains('Todo List')
        cy.get('ul').find('li').should('have.length', 3)
        cy.contains('Wash dishes')
        cy.contains('Do laundry')
        cy.contains('Take shower')
    })

    it('Adds a new todo', () => {
        // Complete the code here
        cy.visit('http://localhost:3000')
        cy.get('input[placeholder="Add todo"]').type('New Task{enter}')
        cy.get('ul').find('li').should('have.length', 4)
        cy.contains('New Task')
    })

    it('Toggles a todo', () => {
        // Complete the code here
        cy.visit('http://localhost:3000')
        cy.contains('Wash dishes').dblclick()
        cy.contains('Wash dishes').should('have.class', 'completed')
    })

    it('Removes a todo', () => {
    // Complete the code here
    cy.visit('http://localhost:3000')
    cy.contains('Wash dishes').parent().find('span[role="button"]').first().click()
    cy.get('ul').find('li').should('have.length', 2)
    cy.contains('Wash dishes').should('not.exist')
    })


    it('Does not create an empty todo', () => {
        // Leave this code as is.
        // Modify the App.js until this test passes
        cy.visit('http://localhost:3000')

        cy.get('ul').find('li').should('have.length', 3)

        const stub = cy.stub()

        cy.on('window:alert', stub)

        cy.get('button[type="submit"]')
            .click()
            .then(() => {
                expect(stub.getCall(0)).to.be.calledWith('You must enter a todo text.')
            })

        cy.get('ul').find('li').should('have.length', 3)
    })
})
