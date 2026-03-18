describe('Manage Jobs', () => {
    beforeEach(() => {
        cy.viewport('macbook-16');
        cy.session('Login Session', () => {
            cy.login2();
        })
        cy.visit('https://remarkhr.com/profile/employer/manage-jobs');
        cy.get('#stickyAppCard svg.h-4').click();

    });

     it('Verify that profile manage jobs page loads successfully', () => {  // POST A NEW JOB
         cy.get('button.bg-gradient-to-r').should('be.enabled');
         cy.get('button.bg-gradient-to-r').click();
         cy.scrollTo('top');
         cy.get('p.font-semibold.text-2xl').should('have.text', ' Post New Job');       
         cy.get('input[maxlength="3"]').click();
         cy.get('input[maxlength="3"]').type('10');
         cy.get('input.cursor-pointer').click();
         cy.get('input.cursor-pointer').type('2026-03-19');
         cy.get('input[aria-placeholder="Select State"]').click();
         cy.scrollTo('top');
         cy.get('input[aria-placeholder="Select State"]').type('Madhya');
         cy.scrollTo('top');
         cy.get('#multiselect-option-Madhya\\ Pradesh span').should('have.text', 'Madhya Pradesh');
         cy.scrollTo('top');
         cy.wait(1000);
         cy.get('input[aria-placeholder="Select State"]').click();
         cy.scrollTo('top');       
         cy.get('div.px-4').click();
         cy.get('input[placeholder="e.g. Developer, Designer"]').click();
         cy.scrollTo('top');
        cy.get('input[placeholder="e.g. Developer, Designer"]').type('Do Not Apply - Internal Use Only');
        cy.scrollTo('top');
        cy.get('div.px-4').click();
         cy.get('button.flex.rounded-lg.text-white').should('be.enabled');
         cy.get('button.flex.rounded-lg.text-white').click();
         
         
         // 
                 
         cy.get('input[placeholder="Select Industry you are hiring for"]').click().type('Health Care');
         cy.wait(500);
         cy.get('input[placeholder="Select Qualification"]').click().type('BCOM');
         cy.wait(500);       
         cy.get('input[placeholder="Select Job Type Required"]').click().type('Full Time');
         cy.wait(500);
         cy.get('input[placeholder="0-2,00,000"]').click();
         cy.get('input[placeholder="0-2,00,000"]').type('1000');
         cy.get('input[maxlength="6"]').click();
         cy.get('input[maxlength="6"]').type('10000');
         cy.get('button:nth-child(2)').should('be.enabled');
         cy.get('button:nth-child(2)').click();
         cy.get('input.w-full').click();
         cy.get('input.w-full').type('HTML');
         cy.get('button.w-full').click();
         cy.get('input.w-full').click();
         cy.get('input.w-full').type('CSS');
         cy.get('button.w-full').click();
         cy.get('input.w-full').click();
         cy.get('input.w-full').type('JS');
         cy.get('button.w-full').click();
         cy.get('textarea.w-full').click();
         cy.get('textarea.w-full').type('Hi');
         cy.get('span.flex').should('be.visible');
         cy.get('span.flex').click();
     });
});

