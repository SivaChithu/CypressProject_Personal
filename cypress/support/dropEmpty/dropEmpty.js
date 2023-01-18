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
    addVisit.enterContainer(container)
    addVisit.enterLine()
    addVisit.selectOwnChassis()
    addVisit.enterISO()
    addVisit.enterTruckPlate()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Drop Empty Visit for PCT', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    cy.wait(5000)
    addVisit.enterContainer(container)
    addVisit.enterLine()
    addVisit.selectOwnChassis()
    addVisit.enterISO()
    addVisit.enterTruckPlate()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
