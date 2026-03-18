describe('Homepage', () => {
    beforeEach(() => {
        cy.viewport('macbook-16')
        cy.session('Login Session', () => {
            cy.login1();
            cy.acceptcookies();
        })
        cy.visit('https://remarkhr.com')
        cy.get('#stickyAppCard path').click();
    });

    it('Verify that Homepage opens', () => {
        cy.scrollTo(0,400, { duration: 1000 });
        cy.get('h2.font-bold').should('have.text', ' Your Career Moves  Faster On The App ');
        // cy.wait(1000);
        cy.get('div.bg-orange-50 div.mb-4 h2.font-semibold').should('have.text', 'Top Hiring Now: Hot Vacancies');
        cy.scrollTo(500,900, { duration: 1000 });
        cy.get('div.pt-5 div.mb-4 h2.font-semibold').should('have.text', 'Industry Leaders Partnering with Remark');
        cy.scrollTo(900,1500, { duration: 1000 });
        cy.get('img.hidden').should('be.visible');
        cy.scrollTo(1500,2500, { duration: 1000 });
        cy.get('div.mb-8.text-center h2.font-semibold').should('have.text', ' Cutting-Edge AI Solutions ');
        cy.get('h3.mb-4').should('be.visible');
        cy.get('button.hover\\:bg-teal-800').should('be.enabled');
        cy.get('#industry-section h2.text-\\[24px\\]').should('be.visible');
        cy.scrollTo(2500,3000, { duration: 1000 });
        cy.get('#industry-section h2.text-\\[24px\\]').should('have.text', 'Explore Key Industries');
        cy.scrollTo(3000,3500, { duration: 1000 });
        cy.get('div:nth-child(2) > div.flex-row > div.text-center > h3.font-bold').should('have.text', ' 50,000+ ');
        cy.scrollTo(3500,4000, { duration: 1000 });
        cy.get('div.bg-\\[\\#F7FFFD\\] h2.font-semibold').should('have.text', 'FAQs');
        cy.get('div:nth-child(1) > button.flex > span').should('have.text', 'What is Remark?');
        cy.get('button.text-center').should('be.enabled');
        cy.scrollTo('bottom', { duration: 1000 });
        cy.get('p.text-2xl').should('have.text', ' Looking for job? ');
        cy.get('div.text-slate-400').should('have.text', ' © 2026 Remark. Powered by Visko HR Private Limited');
        cy.get('a[href="https://viskohr.com"]').should('be.visible');
    });
});