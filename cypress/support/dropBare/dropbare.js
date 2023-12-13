/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Drop Bare Visit for ETSOAK', () => {
    let chassisNumber = Cypress.env('dropBareChassisNumber')
    Cypress.env('chassisNumber', chassisNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Bare')
    cy.wait(1500)
   // addVisit.enterContainer()
    addVisit.enterChasssisNumber()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Drop Bare Visit for TRPOAK', () => {
    let chassisNumber = Cypress.env('dropBareChassisNumber')
    Cypress.env('chassisNumber', chassisNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Bare')
    cy.wait(1500)
   // addVisit.enterContainer()
    addVisit.enterChasssisNumber()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})