import { Login } from '../../support/pages/Login'
import { Given } from 'cypress-cucumber-preprocessor/steps'

let login = new Login()
let pageTitleSelector = 'span[id="ctl00_lblHdrPageName"]'

Given('that the user logged in the application', () => {
    login.navigate()
    login.username(Cypress.env('username'))
    login.password(Cypress.env('password'))
    login.loginButton()
    login.confirmationLogin()
})

Given('that the user navigates to the Pregate Move screen', () => {
    cy.get(pageTitleSelector).should('have.text', 'PREGATE MOVES')
})
