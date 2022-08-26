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
Cypress.Commands.add('login', (LoginPage, Username, PassWord) => {
  
    cy.session([LoginPage, Username, PassWord], () => {
    
      cy.visit(LoginPage, { timeout: 150000 });
 
      cy.get('#Username').should('be.visible');
      cy.get('#Password').should('be.visible');
      cy.get('#btnLogin').should('be.visible');
     

      cy.get('#Username').clear();
      cy.get('#Username').type(Username);
      cy.get('#Password').clear();
      cy.get('#Password').type(PassWord);
      cy.get('#btnLogin').click();
    
      cy.url().should("include", "/UserProfile", { timeout: 80000 });
      cy.get(
          "#userInfo > :nth-child(1) > .layout-row > .flex-sm-75 > .userprofile-header"
        ).should("contain", "User Information", { timeout: 80000 });
        cy.get(
          ".userprofileInfinteScroll > :nth-child(1) > .flex-sm-75 > .userprofile-header"
        ).should("contain", "My Affiliations", { timeout: 5000 });

    })
  })
