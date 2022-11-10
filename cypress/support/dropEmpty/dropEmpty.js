/// <reference types= "cypress" />

import { And, Then } from 'cypress-cucumber-preprocessor/steps'
import { VisitsView } from '../pages/visitsView'
import { AddVisit } from '../pages/addVisit'
import { AdvanceSearch } from '../pages/advanceSearch'

const visit = new VisitsView()
const addVisit = new AddVisit()
const advanceSearch = new AdvanceSearch()

And('The user creates a new Drop Empty Visit', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    addVisit.enterContainer(container)
    cy.log(Cypress.env('container'))
    addVisit.enterLine(Cypress.env('line'))
    addVisit.enterISO(Cypress.env('iso'))
    addVisit.selectOwnChassis()
    addVisit.enterTruckPlate(Cypress.env('plate'))
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Then('The user searches the visit created by {string}', (option) => {
    advanceSearch.displayToolBoxSearch()
    advanceSearch.openAdvanceSearch()
    if (option == 'CONTAINER') {
        advanceSearch.selectContainerDropdown('Equal')
        advanceSearch.enterContainerNumber()
    } else if (option == 'TICKET') {
        advanceSearch.selectTicketDropdown('Equal')
        advanceSearch.enterTicketNumber()
    }
    advanceSearch.submitAdvanceSearch()
    visit.validateContainerNumber()
    visit.storeTicketNumber()
})

And('The Appointment is displayed with {string} status', (status) => {
    visit.validateStatus(status)
})

Then(
    'The Appointments are displayed with {string} and {string} status',
    (statusVBS, statusTOS) => {
        visit.validateTwoStatus(statusVBS, statusTOS)
        visit.storeTicketNumber()
    }
)
