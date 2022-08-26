///  <reference types="cypress" />

 import  'emodal-cypress-automation-framework/browser_actions'


describe('Testing Login Functionality', () => {

  
     const userName = "input[id='Username']"
     const passWord = "input[id='Password']"
     const logIn = "button[id='btnLogin']"
     
     

     it('Verify Login With Valid Credentials', () => {


          cy.task('log', "https://demoportmanager.emodal.com/")
          //cy.visit(test_url);
          cy.visit("https://demoportmanager.emodal.com/")
          cy.wait(1000)
          cy.clearInput(userName)
          cy.wait(500)
          cy.userInput(userName, "reserecp" )
          cy.clearInput(passWord)
          cy.userInput(passWord, "advent12")
          cy.clickButton(logIn)
          cy.wait(500)
          cy.title().should('eq', 'eModal')
         
     });
     
});

