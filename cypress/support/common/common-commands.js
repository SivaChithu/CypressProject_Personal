import { Login } from '../pages/Login'
import { CommonFunctions } from '../common/common-functions'
import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

let login = new Login()
let commonFunctions = new CommonFunctions()
let pageTitleSelector = 'span[id="ctl00_lblHdrPageName"]'
let addVisitButtonSelector = 'Add Visit'
let addVisitTitleSelector =
    'body.master-body.ng-scope.block-ui.block-ui-anim-fade.modal-open:nth-child(2) div.modal.fade.ng-isolate-scope.app-modal-window.in:nth-child(20) div.modal-dialog.modal-lg div.modal-content div.panel-body-hack.panel-visit.panel-boxed.ng-scope div:nth-child(1) div.modal-header:nth-child(1) > h4.ng-binding'
let saveAndCloseButtonSelector = "button[ng-click='CreateUpdateVisit(true)']"

Given('that the user logged in the application', () => {
    login.navigate()
    login.username(Cypress.env('username'))
    login.password(Cypress.env('password'))
    login.loginButton()
    commonFunctions.loadingConfirmation()
})

Given(
    'that the user navigates to the Pregate Move screen from {string}',
    (pageTitle) => {
        cy.get(pageTitleSelector).should('have.text', pageTitle)
    }
)

When('the user click on the Add Visit button', () => {
    cy.contains(addVisitButtonSelector).should('be.visible').click()
    cy.get(addVisitTitleSelector, { timeout: 5000 }).should('be.visible')
})

Then('the user click on Save and Close', () => {
    cy.get(saveAndCloseButtonSelector).should('not.be.disabled').click()
    commonFunctions.loadingConfirmation()
})
