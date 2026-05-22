//Funcionalidade
describe('Login', () => {
 
    // Cenário 1
    it('Login com sucesso', () => {
        cy.visit('https://automationpratice.com.br/login')
        //cy.wait(300) //Aguardar a tela de login 'Esperar'

        cy.get('#user').type('teste@teste.com')
        cy.get('#password').type('123456')

        cy.get('#btnLogin').click()

        cy.get('.swal2-confirm').click()

        cy.get('#swal2-title')
        .should('have.text','Login realizado')
    });

    
    // Cenário 2
    it('Login com senha inválida', () => {
        cy.visit('https://automationpratice.com.br/login')

        cy.get('#user').type('teste@teste.com')
        cy.get('#password').type('123')

        cy.get('#btnLogin').click()

        cy.get('.invalid_input')
        .should('have.text','Senha inválida.')
        .should('be.visible')
    });

    //Cenário 3
    it('Login com e-mail vazio', () => {
        cy.visit('https://automationpratice.com.br/login')

        cy.get('#user').type('hahahaha')
        cy.get('#password').type('123456')

        cy.get('#btnLogin').click()

        cy.get('.invalid_input')
        .should('have.text','E-mail inválido.')
        .should('be.visible')
    
    });
    
});