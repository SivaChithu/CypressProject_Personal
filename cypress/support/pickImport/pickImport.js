/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'

const addVisit = new AddVisit()
const common = new CommonFunctions()

Given('The user creates a new Pick Import Visit for ETSOAK', () => {
    let container = Cypress.env('pickImportContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Import')
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Import Visit for PA', () => {
    let container = Cypress.env('pickImportContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Import')
    addVisit.enterContainer()
    addVisit.enterTruckPlate(Cypress.env('plate'))
    cy.wait(5000)
    common.loadingConfirmation()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Load Visit for GBCDF', () => {
    let container = Cypress.env('pickLoadContainer')
    let booking = Cypress.env('pickLoadReference')
    Cypress.env('container', container)
    Cypress.env('bookingNumber', booking)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Load')
    cy.wait(5000)
    addVisit.enterReference()
    addVisit.enterTruckPlate()
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
