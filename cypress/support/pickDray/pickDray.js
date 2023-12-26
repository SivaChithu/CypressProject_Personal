/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Pick Dray Visit for ETSOAK', () => {
    let container = Cypress.env('pickDrayContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
   // cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
   // cy.wait(5000)
    addVisit.selectMovetype('Pick Dray')
   // cy.wait(5000)
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Dray Visit for TRPOAK', () => {
    let container = Cypress.env('pickDrayContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Dray')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
