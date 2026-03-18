describe('Job Search and Job Apply', () => {
    beforeEach(() => {
        cy.viewport('macbook-16')
        cy.session('Login Session', () => {
            cy.login1();
            cy.acceptcookies();
        })
      
    });

    it('Job Search', () => {
        cy.visit('https://remarkhr.com')
        cy.get('#stickyAppCard path').click();
        cy.get('div.peer').should('be.visible');
        cy.get('div.peer').click();
        cy.get('input.peer').uncheck();
        cy.wait(1000);
        cy.get('input.px-3').click();
        cy.get('input.px-3').type('python'); // JOB KEYWORD 
        cy.get('button.ml-2 span.font-medium').should('be.visible');
        cy.get('button.ml-2 span.font-medium').should('have.text', 'Search');
        cy.get('button.ml-2 span.font-medium').click();
        cy.get('span.text-teal-700').should('be.visible');
    });

    it('Job Apply', () => {
        cy.visit('https://remarkhr.com')
        cy.get('#stickyAppCard path').click();
        cy.wait(1000);
        cy.get('input.px-3').click();
        cy.get('input.px-3').type('python'); // JOB KEYWORD css , cs , senior , jo, teacher
        cy.get('button.ml-2 span.font-medium').should('be.visible');
        cy.get('button.ml-2 span.font-medium').should('have.text', 'Search');
        cy.get('button.ml-2 span.font-medium').click();
        cy.get('span.text-teal-700').should('be.visible');
        cy.wait(500);
        cy.get('div:nth-child(1) > div:nth-child(1) > div.md\\:flex-row > div.flex.w-full > div.flex-1 > div.sm > div > button.text-white').should('have.text', ' Apply Now ');
        cy.get('div:nth-child(1) > div:nth-child(1) > div.md\\:flex-row > div.flex.w-full > div.flex-1 > div.sm > div > button.text-white').click();
        cy.get('div.md\\:flex p:nth-child(2)').should('have.text', ' HiDemo, ');
        cy.get('button.bg-teal-800.px-8').should('have.text', ' Yes ');
        cy.get('button.bg-teal-800.px-8').click();
        cy.scrollTo('top');
        cy.get('div:nth-child(1) > div:nth-child(1) > div.md\\:flex-row > div.flex.w-full > div.flex-1 > div.sm > div > p.px-5').should('have.text', ' Applied ');
        cy.get('div:nth-child(1) > div:nth-child(1) > div.md\\:flex-row > div.flex.w-full > div.flex-1 > div.sm > div > p.px-5').should('be.visible');
    });
});