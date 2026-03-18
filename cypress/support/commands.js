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


// -- This is a parent command --

Cypress.Commands.add('login1', (email, password) => { 
        
        cy.viewport('macbook-16')
        cy.visit('https://remarkhr.com/login')
        cy.wait(1000)
        cy.scrollTo('top')
        cy.get('label[for="email"]').click();
        cy.scrollTo('top')
        cy.wait(1000)
        cy.get('[name="email"]').click();
        cy.wait(10)
        cy.get('[name="email"]').type('7777777777'); 
        cy.scrollTo('top')
        cy.wait(500)
        cy.scrollTo('top')
        cy.contains('button', 'Login with OTP').click();
        cy.wait(2000)
        cy.get('input[maxlength="1"]').eq(0).type('7')
        cy.get('input[maxlength="1"]').eq(1).type('7')
        cy.get('input[maxlength="1"]').eq(2).type('7')
        cy.get('input[maxlength="1"]').eq(3).type('7')
        cy.wait(500)
        cy.contains('button', 'Verify OTP').click()
        cy.wait(1000)
        cy.scrollTo('top')
        
})

Cypress.Commands.add('acceptcookies', (email, password) => { 

      cy.viewport('macbook-16')
      cy.visit('https://remarkhr.com')
      cy.wait(2000);
      cy.get('#stickyAppCard svg.h-4').should('be.visible');
      cy.get('#stickyAppCard path').click();
      cy.get('div.flex-col.gap-4 button.text-white').should('have.text', ' Accept all cookies ');
      cy.get('div.flex-col.gap-4 button.text-white').click();
      cy.wait(2000);
      cy.get('svg.mt-4').should('be.visible');
      cy.get('svg.mt-4').click();
})

Cypress.Commands.add('login2', (email = '8888888888', password = '123456789') => { 
        
        cy.viewport('macbook-16')
        cy.visit('https://remarkhr.com/employer');
        cy.get('button.hidden').should('be.enabled');
        cy.get('button.hidden').should('be.visible');
        cy.get('button.hidden').click();
        cy.get('#stickyAppCard svg.h-4').should('be.visible');
        cy.get('#stickyAppCard svg.h-4').click();
        cy.get('#signin label[for="email"]').click();
        cy.get('[name="email"]').click();
        cy.get('[name="email"]').type(email);
        cy.get('#signin label[for="password"]').click();
        cy.get('[name="password"]').click();
        cy.get('[name="password"]').type(password);
        cy.get('#signin button.flex').should('be.enabled');
        cy.get('#signin button.flex').click();
        cy.wait(2000);
})

// Cypress.Commands.add('loginByToken', () => {

//   const token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiOTA4MDgiLCJ1c2VyX25hbWUiOiJUZXN0IiwidXNlcl9wcm9maWxlIjoiUXVhbGl0eSBFbmdpbmVlciBUZXN0ZXIiLCJ1c2VyX2VtYWlsIjoidGVzdDFAbWFpbGluYXRvci5jb20iLCJ1c2VyX3BsYXRlZm9ybSI6IldlYiIsInVzZXJfdXNlcm5hbWUiOiIiLCJ1c2VyX29yZ2FuaXphdGlvbiI6IiIsInVzZXJfb3JnYW5pemF0aW9uX2xvZ28iOiIiLCJ1c2VyX29yZ2FuaXphdGlvbl90eXBlIjoiMCIsInVzZXJfcHJvb2Zfb2Zfb3JnYW5pemF0aW9uIjoiIiwidXNlcl9wYXNzIjoiIiwidXNlcl9tb2JpbGUiOiI3OTk5NDcyMzgxIiwidXNlcl9kaXNwbGF5X21vYmlsZV9udW1iZXIiOiIxIiwidXNlcl9waG90byI6IiIsInVzZXJfYmlvIjoiIiwidXNlcl9haV9iaW9fbGltaXQiOiIwIiwidXNlcl9kb2IiOiIiLCJ1c2VyX2V4cGVydGlzZSI6bnVsbCwidXNlcl9za2lsbHMiOm51bGwsInVzZXJfZXhwZXJpZW5jZSI6IiIsInVzZXJfZXhwZXJpZW5jZV9leHQiOiIiLCJ1c2VyX2V4cF95ZWFycyI6bnVsbCwidXNlcl9leHBfbW9udGhzIjpudWxsLCJ1c2VyX3RvdGFsX2V4cF9tb250aHMiOm51bGwsInVzZXJfcXVhbGlmaWNhdGlvbnMiOiIiLCJ1c2VyX3F1YWxpZmljYXRpb25fZXh0IjoiIiwidXNlcl9sYW5ndWFnZXMiOiIiLCJ1c2VyX2xhc3Rfb3RwIjoiNDU2NSIsInVzZXJfb3RwX3ZlcmlmaWVkIjoiMCIsInVzZXJfdmVyaWZpY2F0aW9uX2lkIjoiMCIsInVzZXJfdmVyaWZpZWQiOiIwIiwidXNlcl9jbG9zZWQiOiIwIiwidXNlcl9zZXJ2aWNlIjoiMCIsInVzZXJfcmVzdW1lIjoiIiwidXNlcl9zZWxmX2ludHJvIjoiIiwidXNlcl9kZWxldGVkIjoiMCIsInVzZXJfc3RhdHVzIjoiMCIsInVzZXJfYWRkcmVzcyI6IiIsInVzZXJfc3RhdGUiOiJNYWRoeWEgUHJhZGVzaCIsInVzZXJfY2l0eSI6IkluZG9yZSIsInVzZXJfY291bnRyeSI6IiIsInVzZXJfbG9jYXRpb24iOiIiLCJ1c2VyX2pvYl9sb2NhdGlvbiI6Im11bWJhaSIsInVzZXJfdG9rZW4iOiIiLCJ1c2VyX2p3dF90b2tlbiI6IiIsInVzZXJfcmVmZXJyYWwiOiIiLCJ1c2VyX3JlZmVycmVkX2J5IjoiREVNT1ZIUjExIiwidXNlcl90eXBlIjoiMSIsInVzZXJfcHJvZmlsZV9jb21wbGV0ZSI6IjAiLCJ1c2VyX2dzdF9jZXJ0aWZpY2F0ZSI6bnVsbCwidXNlcl9nc3RfbnVtYmVyIjpudWxsLCJ1c2VyX2NyZWF0ZWRfYXQiOiIyMDI1LTA5LTI1IDE0OjAyOjEyIiwidXNlcl91cGRhdGVfYXQiOiIyMDI1LTEwLTE1IDEwOjM1OjU4IiwidXNlcl9pc19kZWxldGVkIjoiMCIsInVzZXJfZ2VuZGVyIjpudWxsLCJ1c2VyX3NvY2lhbHMiOm51bGwsImhyX25hbWUiOm51bGwsImVtYWlsX3VwZGF0ZXMiOm51bGwsImxhc3RfYWN0aXZlIjpudWxsLCJ1c2VyX3Bhc3N3b3JkIjoiNU0ybm85TWpjdVZzTXFOMlZKUitLQT09IiwidXNlcl9lbWFpbF92ZXJpZmllZCI6IjEiLCJ1c2VyX3JlZ2lzdGVyZWRfdG9rZW4iOiJleUowZVhBaU9pSktWMVFpTENKaGJHY2lPaUpJVXpJMU5pSjkuZXlKMWMyVnlYMjF2WW1sc1pTSTZJamM1T1RrME56SXpPREVpTENKMWMyVnlYM1I1Y0dVaU9qRXNJblZ6WlhKZmEyVjVJam9pTnpNNFlUWTBOVGRpWlRnME16SmlZV0kxTlRObE1qRmlOREl6TldSa09UY2lMQ0oxYzJWeVgzQnNZWFJsWm05eWJTSTZJbmRsWWlJc0ltVjRjR2x5WlY5dmRIQWlPakUzTlRnM09EZzRNVE1zSW5WelpYSmZjR0Z6YzNkdmNtUWlPaUkxVFRKdWJ6bE5hbU4xVm5OTmNVNHlWa3BTSzB0QlBUMGlmUS5fLUpJNmlhdkZoYW9rMC1hY3VHT2xSeWZZdE51OFUtQlZzZHc0QlhQNEpBIiwiaWQiOiI5MDgwOCJ9.MRd8MwdufCf_uWxsTlSpFLwYRIn9diUZTU1-G2QWdJo';
  
//   cy.setCookie('auth_token', token); // or whatever cookie your app uses
  
//   cy.visit('/dashboard');
// });

// cypress/support/commands.js

// Cypress.Commands.add('loginByToken', () => {
        
//   const user = {
//     // replace these fields with whatever your app actually expects
//     user_id: "90808",
//     user_name: "Test",
//     user_email: "test1@mailinator.com",
//     user_token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiOTA4MDgiLCJ1c2VyX25hbWUiOiJUZXN0IiwidXNlcl9wcm9maWxlIjoiUXVhbGl0eSBFbmdpbmVlciBUZXN0ZXIiLCJ1c2VyX2VtYWlsIjoidGVzdDFAbWFpbGluYXRvci5jb20iLCJ1c2VyX3Bhc3N3b3JkIjoiNU0ybm85TWpjdVZzTXFOMlZKUitLQT09IiwiaWQiOiI5MDgwOCJ9.MRd8MwdufCf_uWxsTlSpFLwYRIn9diUZTU1-G2QWdJo"
//   }
//           cy.visit('https://remarkhr.com/')


//   // set the userStore key in localStorage

//   cy.setCookie('')

//   window.localStorage.setItem('userStore', JSON.stringify(user))
// })

// cypress/support/commands.js

// cypress/support/commands.js

Cypress.Commands.add('loginBypass', () => {
  // Replace this object with the actual userStore object from localStorage
  const userStore = {
    user: {
      user_id: "90808",
      user_name: "Test",
      user_profile: "Quality Engineer Tester",
      user_email: "test1@mailinator.com",
      user_mobile: "7999472381",
      user_city: "Indore",
      user_state: "Madhya Pradesh",
      user_job_location: "mumbai",
      user_plateform: "Web",
      user_type: "1",
      user_last_otp: "4565",
      user_email_verified: "1",
      isLogged: true,
      is_password: true,
      user_registered_token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX21vYmlsZSI6Ijc5OTk0NzIzODEiLCJ1c2VyX3R5cGUiOjEsInVzZXJfa2V5IjoiNzM4YTY0NTdiZTg0MzJiYWI1NTNlMjFiNDIzNWRkOTciLCJ1c2VyX3BsYXRlZm9ybSI6IndlYiIsImV4cGlyZV9vdHAiOjE3NTg3ODg4MTMsInVzZXJfcGFzc3dvcmQiOiI1TTJubzlNamN1VnNNcU4yVkpSK0tBPT0ifQ._-JI6iavFhaok0-acuGOlRyfYtNu8U-BVsdw4BXP4JA"
    },
    token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiOTA4MDgiLCJ1c2VyX25hbWUiOiJUZXN0IiwidXNlcl9wcm9maWxlIjoiUXVhbGl0eSBFbmdpbmVlciBUZXN0ZXIiLCJ1c2VyX2VtYWlsIjoidGVzdDFAbWFpbGluYXRvci5jb20iLCJ1c2VyX3BsYXRlZm9ybSI6IldlYiIsInVzZXJfdXNlcm5hbWUiOiIiLCJ1c2VyX29yZ2FuaXphdGlvbiI6IiIsInVzZXJfb3JnYW5pemF0aW9uX2xvZ28iOiIiLCJ1c2VyX29yZ2FuaXphdGlvbl90eXBlIjoiMCIsInVzZXJfcHJvb2Zfb2Zfb3JnYW5pemF0aW9uIjoiIiwidXNlcl9wYXNzIjoiIiwidXNlcl9tb2JpbGUiOiI3OTk5NDcyMzgxIiwidXNlcl9kaXNwbGF5X21vYmlsZV9udW1iZXIiOiIxIiwidXNlcl9waG90byI6IiIsInVzZXJfYmlvIjoiIiwidXNlcl9haV9iaW9fbGltaXQiOiIwIiwidXNlcl9kb2IiOiIiLCJ1c2VyX2V4cGVydGlzZSI6bnVsbCwidXNlcl9za2lsbHMiOm51bGwsInVzZXJfZXhwZXJpZW5jZSI6IiIsInVzZXJfZXhwZXJpZW5jZV9leHQiOiIiLCJ1c2VyX2V4cF95ZWFycyI6bnVsbCwidXNlcl9leHBfbW9udGhzIjpudWxsLCJ1c2VyX3RvdGFsX2V4cF9tb250aHMiOm51bGwsInVzZXJfcXVhbGlmaWNhdGlvbnMiOiIiLCJ1c2VyX3F1YWxpZmljYXRpb25fZXh0IjoiIiwidXNlcl9sYW5ndWFnZXMiOiIiLCJ1c2VyX2xhc3Rfb3RwIjoiNDU2NSIsInVzZXJfb3RwX3ZlcmlmaWVkIjoiMCIsInVzZXJfdmVyaWZpY2F0aW9uX2lkIjoiMCIsInVzZXJfdmVyaWZpZWQiOiIwIiwidXNlcl9jbG9zZWQiOiIwIiwidXNlcl9zZXJ2aWNlIjoiMCIsInVzZXJfcmVzdW1lIjoiIiwidXNlcl9zZWxmX2ludHJvIjoiIiwidXNlcl9kZWxldGVkIjoiMCIsInVzZXJfc3RhdHVzIjoiMCIsInVzZXJfYWRkcmVzcyI6IiIsInVzZXJfc3RhdGUiOiJNYWRoeWEgUHJhZGVzaCIsInVzZXJfY2l0eSI6IkluZG9yZSIsInVzZXJfY291bnRyeSI6IiIsInVzZXJfbG9jYXRpb24iOiIiLCJ1c2VyX2pvYl9sb2NhdGlvbiI6Im11bWJhaSIsInVzZXJfdG9rZW4iOiIiLCJ1c2VyX2p3dF90b2tlbiI6IiIsInVzZXJfcmVmZXJyYWwiOiIiLCJ1c2VyX3JlZmVycmVkX2J5IjoiREVNT1ZIUjExIiwidXNlcl90eXBlIjoiMSIsInVzZXJfcHJvZmlsZV9jb21wbGV0ZSI6IjAiLCJ1c2VyX2dzdF9jZXJ0aWZpY2F0ZSI6bnVsbCwidXNlcl9nc3RfbnVtYmVyIjpudWxsLCJ1c2VyX2NyZWF0ZWRfYXQiOiIyMDI1LTA5LTI1IDE0OjAyOjEyIiwidXNlcl91cGRhdGVfYXQiOiIyMDI1LTEwLTE1IDEwOjM1OjU4IiwidXNlcl9pc19kZWxldGVkIjoiMCIsInVzZXJfZ2VuZGVyIjpudWxsLCJ1c2VyX3NvY2lhbHMiOm51bGwsImhyX25hbWUiOm51bGwsImVtYWlsX3VwZGF0ZXMiOm51bGwsImxhc3RfYWN0aXZlIjpudWxsLCJ1c2VyX3Bhc3N3b3JkIjoiNU0ybm85TWpjdVZzTXFOMlZKUitLQT09IiwidXNlcl9lbWFpbF92ZXJpZmllZCI6IjEiLCJ1c2VyX3JlZ2lzdGVyZWRfdG9rZW4iOiJleUowZVhBaU9pSktWMVFpTENKaGJHY2lPaUpJVXpJMU5pSjkuZXlKMWMyVnlYMjF2WW1sc1pTSTZJamM1T1RrME56SXpPREVpTENKMWMyVnlYM1I1Y0dVaU9qRXNJblZ6WlhKZmEyVjVJam9pTnpNNFlUWTBOVGRpWlRnME16SmlZV0kxTlRObE1qRmlOREl6TldSa09UY2lMQ0oxYzJWeVgzQnNZWFJsWm05eWJTSTZJbmRsWWlJc0ltVjRjR2x5WlY5dmRIQWlPakUzTlRnM09EZzRNVE1zSW5WelpYSmZjR0Z6YzNkdmNtUWlPaUkxVFRKdWJ6bE5hbU4xVm5OTmNVNHlWa3BTSzB0QlBUMGlmUS5fLUpJNmlhdkZoYW9rMC1hY3VHT2xSeWZZdE51OFUtQlZzZHc0QlhQNEpBI"
  };

  // Set localStorage key
  window.localStorage.setItem('userStore', JSON.stringify(userStore));
 

  cy.visit('https://remarkhr.com/')


  // Optionally, also set the auth cookie if your app uses cookies
  // cy.setCookie('auth_token', userStore.token); // or whatever cookie your app uses
});
