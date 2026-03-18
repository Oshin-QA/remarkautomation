describe('Recruiter Profile', () => {
    beforeEach(() => {
        cy.viewport('macbook-16');
        cy.session('Login Session', () => {
            cy.login2();
        })
        cy.visit('https://remarkhr.com/profile/employer/profile');
        cy.get('#stickyAppCard svg.h-4').click();

    });

    // it('Verify that profile page loads successfully', () => {       
    //     cy.get('h1.font-bold').should('have.text', ' Welcome, XYZ!');
    //     cy.get('h3.mb-6').should('have.text', ' Company Details ');
    //     cy.get('h4.mb-2.text-gray-800').should('have.text', 'test');
    // });

     it('Verify that profile page loads successfully', () => {       
        cy.get('h1.font-bold').should('have.text', ' Welcome, XYZ!');
        cy.get('h3.mb-6').should('have.text', ' Company Details ');
        cy.get('h4.mb-2.text-gray-800').should('have.text', 'test');
    });
});

