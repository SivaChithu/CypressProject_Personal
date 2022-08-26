/// <reference types="Cypress" />
import  'emodal-cypress-automation-framework/browser_actions'
describe('convert data to Json', () => 
{ it('read data from xcel', () =>
 { 
   cy.parseXlsx('cypress/fixtures/excelData.xlsx').then( (jsonData) =>
    { const rowLength = Cypress.$(jsonData[0].data).length
       for (let i = 0; i < rowLength; i++)
        { 
          cy.log('Username: ' + jsonData[0].data[i][0]);
          cy.log('Password: ' + jsonData[0].data[i][1]);
          cy.writeFile("cypress/fixtures/xlsxData.json", { username: jsonData[0].data[i][0], password: jsonData[0].data[i][1] })
          cy.wait(3000)
        }
    })
 })
}) 
   
describe("Reading Data from newly created json file",function()
{
    it("Sample test case of login", function()
    {
        cy.visit("https://demoportmanager.emodal.com/");
        cy.fixture("xlsxData").then((xlsxData) => {
          const username = xlsxData.username;
          const password = xlsxData.password;
          cy.get("input[id='Username']").type(username);
          cy.get("input[id='Password']").type(password);
          cy.wait(2000)  
          cy.contains("Username").click()
        });
          
    })
})