/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { AddVisit } from '../pages/addVisit'

let addVisit = new AddVisit()

Given('The user creates a new Drop Empty Visit for ETSOAK', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.enterLine()
    addVisit.selectOwnChassis()
    addVisit.enterISO()
    addVisit.enterTruckPlate()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Drop Empty Visit for PA', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.enterLine()
    addVisit.selectOwnChassis()
    addVisit.enterISO()
    addVisit.enterTruckPlate()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Drop Empty Visit for GBCDF', () => {
    let dropEmpty = Cypress.env('dropEmpty')
    let booking = dropEmpty.reference
    let container = dropEmpty.container
    Cypress.env('bookingNumber', booking)
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.enterTruckPlate()
    addVisit.selectSizeType(Cypress.env('sizeType'))
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Drop Empty Twin Visit for GBCDF', () => {
    let dropEmptyTwin = Cypress.env('dropEmptyTwin')
    let booking1 = dropEmptyTwin.reference1
    let container1 = dropEmptyTwin.container1
    let booking2 = dropEmptyTwin.reference2
    let container2 = dropEmptyTwin.container2
    Cypress.env('container', container1)
    Cypress.env('bookingNumber', booking1)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(6000)
    addVisit.enterReferenceGW(booking1)
    addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
    cy.wait(5000)
    addVisit.enterContainerGW(container1)
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(8000)
    addVisit.selectTwinDropMove()
    cy.wait(5000)
    addVisit.selectSecondMovetype('Drop Empty')
    cy.wait(6000)
    addVisit.enterReferenceGW(booking2)
    addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
    cy.wait(5000)
    addVisit.enterContainerGW(container2)
    cy.wait(5000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
