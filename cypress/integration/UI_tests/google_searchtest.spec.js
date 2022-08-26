///  <reference types="cypress" />

import  'emodal-cypress-automation-framework/browser_actions'
import  'emodal-cypress-automation-framework/config_methods'


describe('Testing Google Search', () => {
    it('search Content on Google', () => {
       //const testurl= Cypress.config().baseUrl; //accesing baseUrl
       //cy.visit(testurl); //passing url value to cy.visit()
     const test_url = cy.Configuration.getConfig("url")
     cy.task('log', test_url)
     cy.visit(test_url);
     cy.get("input[title='Search']").type('Cypress{enter}');
    
     cy.wait(500)
     cy.contains('https://www.cypress.io'); 
     cy.wait(500)
   
    });

});

