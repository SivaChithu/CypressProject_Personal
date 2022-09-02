import { Login } from '../../support/pages/Login'
const {
    Before,
    After,
    Given,
    Then,
} = require('cypress-cucumber-preprocessor/steps')

let login = new Login()

Given('that the user logged in the application', () => {
    login.navigate()
    login.username(Cypress.env('username'))
    login.password(Cypress.env('password'))
    login.loginButton()
    login.confirmationLogin()
})

Given('that the user navigates to the Pregate Move screen', () => {
    cy.get(`span[id=\'ctl00_lblHdrPageName\']`).should(
        'have.text',
        'PREGATE MOVES'
    )
})
