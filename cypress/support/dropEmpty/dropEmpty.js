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
    let container = Cypress.env('dropEmptyContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.enterTruckPlate()
    addVisit.selectSizeType(Cypress.env('sizeType'))
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    cy.wait(4000)
    addVisit.validateTicketAlert()
    //addVisit.saveAndCloseVisit()
})
