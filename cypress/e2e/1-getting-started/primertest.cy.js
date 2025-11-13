describe('REgistro de usuario',() => {

    it('Happy path' , () => {
        //cy.visit('http://localhost:3000/auth/login')
        //cy.wait(3000)
        cy.visit('ticketazo.com.ar/auth/login')
        //cy.get()
        cy.visit('ticketazo.com.ar/auth/registerUser')
        //cy.get('[data-cy="input-nombres"]').click();
        /*cy.get('[data-cy="input-apellido"]').click();
        cy.get('[data-cy="input-telefono"]').click();
        cy.get('div[data-slot="input-wrapper"][data-hover="true"] div.h-full').click();
        cy.get('[data-cy="select-provincia"]').click();
        cy.get('[data-cy="select-localidad"]').click();
        cy.get('[data-cy="input-fecha-nacimiento"] span.block').click();
        cy.get('[data-cy="input-email"]').click();
        cy.get('div[data-slot="input-wrapper"][data-hover="true"] div.h-full').click();
        cy.get('[data-cy="input-password"]').click();
        cy.get('[data-cy="input-repetir-password"]').click();
        cy.get('[data-cy="btn-registrarse"]').click();
        cy.get('[data-cy="btn-login-link"]').click();
        */
    })



    it ('Happy path' , () => {
        cy.visit('ticketazo.com.ar/auth/registerUser')
        cy.get('[data-cy="input-nombres"]').type('Juan Carlos');
        cy.get('[data-cy="input-apellido"]').type('Lopez');
        cy.get('[data-cy="input-telefono"]').type('00123654789')
        cy.get('[data-cy="input-dni"]').type('34521012')
        cy.get('[data-cy="select-provincia"]').type('Córdoba')
        cy.press(Cypress.Keyboard.Keys.ENTER)
        cy.get('[data-cy="select-localidad"]').type('Santa Rosa de Calamuchita')
        cy.press(Cypress.Keyboard.Keys.ENTER)
        cy.get('[data-type="day"]').type('14')
        cy.get('[data-type="month"]').type('01')
        cy.get('[data-type="year"]').type('1992')
        cy.get('[data-cy="input-email"]').type('yessicaaangulo.1992@gmail.com');
        cy.get('[data-cy="input-confirmar-email"]').type('yessicaaangulo.1992@gmail.com');
        cy.get('[data-cy="input-password"]').type('12345678');
        cy.get('[data-cy="input-repetir-password"]').type('12345678');
        cy.get('[data-cy="btn-registrarse"]').click();
        cy.get('[data-cy="btn-login-link"]').click();
        




        
    })







})