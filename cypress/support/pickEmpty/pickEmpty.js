/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Pick Empty Visit for ETSOAK', () => {
    let bookingNumber = Cypress.env('pickEmptyBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
 //   cy.wait(3000)
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
 //   cy.wait(3000)
    addVisit.selectMovetype('Pick Empty')
 //   cy.wait(3000)
    addVisit.enterReference()
 //   cy.wait(3000)
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Empty Visit for PCT', () => {
    let pickEmpty = Cypress.env('pickEmpty')
    Cypress.env('bookingNumber', pickEmpty.reference)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(3000)
    addVisit.selectMovetype('Pick Empty')
    cy.wait(5000)
    addVisit.enterReference()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Empty Visit for GBCDF', () => {
    let pickEmpty = Cypress.env('pickEmpty')
    let booking = pickEmpty.reference
    let container = pickEmpty.container
    Cypress.env('container', container)
    Cypress.env('bookingNumber', booking)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.enterReferenceGW(booking)
    cy.wait(5000)
    addVisit.enterContainerGW(container)
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(8000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Empty Twin Visit for GBCDF', () => {
    let pickEmptyTwin = Cypress.env('pickEmptyTwin')
    let booking1 = pickEmptyTwin.reference1
    let container1 = pickEmptyTwin.container1
    let booking2 = pickEmptyTwin.reference2
    let container2 = pickEmptyTwin.container2
    Cypress.env('bookingNumber', booking1)
    Cypress.env('container', container1)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.enterReferenceGW(booking1)
    cy.wait(5000)
    addVisit.enterContainerGW(container1)
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(8000)
    addVisit.selectTwinPickMove()
    cy.wait(5000)
    addVisit.enterReferenceGW(booking2)
    cy.wait(5000)
    addVisit.enterContainerGW(container2)
    cy.wait(5000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

/* 
Given('The user creates a new Pick Empty Visit for ETSOAK', () => {
    let bookingNumber = Cypress.env('pickEmptyBookingNumber')
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    cy.wait(3000)
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(3000)
    addVisit.selectMovetype('Pick Empty')
    cy.wait(3000)
    addVisit.enterReference()
    cy.wait(3000)
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
 */