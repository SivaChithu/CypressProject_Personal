/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Pick Empty Visit for ETSOAK', () => {
    let bookingNumber = Cypress.env('pickEmptyBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    cy.wait(3000)
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Empty')
    cy.wait(3000)
    addVisit.enterReference()
    cy.wait(3000)
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Empty Visit for PA', () => {
    let bookingNumber = Cypress.env('pickEmptyBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Empty')
    addVisit.enterReference()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
