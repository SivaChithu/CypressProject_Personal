/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Pick Bare Visit for ETSOAK', () => {
    let bookingNumber = Cypress.env('pickBareBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Bare')
    cy.wait(5000)
    addVisit.enterReference()
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
Given('The user creates a new Pick Bare Visit for TRPOAK', () => {
    let bookingNumber = Cypress.env('pickBareBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Bare')
    cy.wait(5000)
    addVisit.enterReference()
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})