/// <reference types="Cypress" />
import { Given,When,Then, And, Before } from "cypress-cucumber-preprocessor/steps"; // have to import these, so that cypress can recognise cucumber keywords
const filePath = "cypress/fixtures/secrets.xlsx";

beforeEach('Login to eModal', function () {  
  cy.task("parseXlsx", filePath).then((credentails) => {
    this.credentails = credentails;
    const UserName = this.credentails[0].data[1][0];
    const PassWord = this.credentails[0].data[1][1];
    cy.login("/", UserName, PassWord,{ timeout: 80000 });
  });

});

Given('User is Logged in', () => {
    cy.visit("/");
    cy.url().should("include", "/UserProfile", { timeout: 80000 });
});

Given("We click on Edit button", function(){ 
    cy.get(
        "#userInfo > :nth-child(1) > .layout-row > .flex-sm-25 > md-button-group.pull-right > .material-icons",
        { timeout: 9000 }
      ).click({ force: true });        
})

When("We update First Name",()=>{
    cy.get("#input_11", { timeout: 90000 })
    .clear()
    .click({ force: true })
    .type("john", { force: true })
    .should("have.value", "john", { timeout: 5000 });
})

And("Click on Save Button",function(){
    cy.get(
        ".flex-sm-55 > md-button-group.pull-right > .active-button > .ng-binding",
        { timeout: 15000 }
      ).click({ force: true });
   
})

Then("First Name is updated with New Value",()=>{
    cy.log("First Name Updated", { timeout: 8000 });
      cy.get(
        ".userprofileInfinteScroll > :nth-child(1) > .flex-sm-75 > .userprofile-header"
      ).should("contain", "My Affiliations", { timeout: 5000 });
})

Given('User is Logged in', () => {
    cy.visit("/");
    cy.url().should("include", "/UserProfile", { timeout: 80000 });
});

Given("We click on Edit button", function(){ 
    cy.get(
        "#userInfo > :nth-child(1) > .layout-row > .flex-sm-25 > md-button-group.pull-right > .material-icons",
        { timeout: 9000 }
      ).click({ force: true });        
})
When("We update Last Name",()=>{
    cy.get("#input_15", { timeout: 90000 })
    .clear()
    .click({ force: true })
    .type("john", { force: true })
    .should("have.value", "john", { timeout: 5000 });
})

And("Click on Save Button",function(){
    cy.get(
        ".flex-sm-55 > md-button-group.pull-right > .active-button > .ng-binding",
        { timeout: 15000 }
      ).click({ force: true });
   
})

Then("Last Name is updated with New Value",()=>{
    cy.log("Last Name Updated", { timeout: 8000 });
      cy.get(
        ".userprofileInfinteScroll > :nth-child(1) > .flex-sm-75 > .userprofile-header"
      ).should("contain", "My Affiliations", { timeout: 5000 });
})




