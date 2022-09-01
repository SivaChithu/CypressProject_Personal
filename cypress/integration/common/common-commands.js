import { Given } from "cypress-cucumber-preprocessor/steps";

Given('that the user navigates to the Add Visit screen', () => {
  //cy.request(Cypress.env('loginUrl'))
  console.log(Cypress.env('loginUrl'))
  cy.visit('/v2Appt/MyAppointments')
})

const getStagingOpts = () => {
    const credentials = Cypress.env('CREDENTIALS')
    const opts = {}
    if (credentials) {
      const [username, password] = credentials.split(':')
      opts.auth = {
        username,
        password
      }
    }
    opts.headers = {
      'Accept-Encoding': 'gzip, deflate'
    }
    return opts
  }
  
  // Visit the initial of the Wizard For SHS
  Cypress.Commands.add('visitSHSWizardPage', () => {
    cy.visit('shop/home/smarthome-security/wizard', getStagingOpts())
  })