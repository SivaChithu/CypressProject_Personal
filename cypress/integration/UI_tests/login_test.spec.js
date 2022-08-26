///  <reference types="cypress" />
/// <reference types="cypress-iframe" />
var obj = require('../../common_methods/test_data_methods');

const xlsx_data = obj.get_xlxs_data("login")
const usernameData = xlsx_data[0].Username
const passwordData = xlsx_data[0].Password

describe('Testing Login Functionality', () => {

     const test_url = obj.get_test_data("url")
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
     });

    
});

