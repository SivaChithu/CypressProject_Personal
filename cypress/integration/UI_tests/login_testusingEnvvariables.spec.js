///  <reference types="cypress" />
//import  'emodal-test-automation-lib/browser_actions'
//var obj = require('../../common_methods/test_data_methods');
//accessing environment variables in the format of vinodh

import  'emodal-cypress-automation-framework/browser_actions'
import  'emodal-cypress-automation-framework/config_methods'



describe('Testing Login Functionality', () => {

     const test_url = cy.Configuration.getConfig.get_test_data("url")
     const usernameData=cy.Configuration.getConfig.get_test_data("username")
     const passwordData=cy.Configuration.getConfig.get_test_data("password")
      const userName = "input[id='Username']"
      const passWord = "input[id='Password']"
      const logIn = "button[id='btnLogin']"
     
    

     it('Verify Login With Valid Credentials', () => {

          cy.task('log', test_url)
          cy.visit(test_url);
          cy.wait(1000)
          cy.clearInput(userName)
          cy.wait(500)
          cy.userInput(userName, usernameData )
          cy.clearInput(passWord)
          cy.userInput(passWord, passwordData)
          cy.clickButton(logIn)
          cy.wait(500)
          cy.title().should('eq', 'User Profile')
     });

   
});

