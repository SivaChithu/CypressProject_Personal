import { AddVisit } from '../pages/addVisit'
import { When, Given, And } from 'cypress-cucumber-preprocessor/steps'
import { VisitsView } from '../pages/visitsView'
import { AdvanceSearch } from '../pages/advanceSearch'

const addVisit = new AddVisit()
const advanceSearch = new AdvanceSearch()
const visit = new VisitsView()

Given('The user creates a new Drop Export Visit', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Export')
    addVisit.enterReferenceWithDelay(Cypress.env('bookingNumber'))
    addVisit.enterContainerWithDelay(Cypress.env('container'))
    addVisit.selectOwnChassis()
    addVisit.enterTruckPlateWithDelay(Cypress.env('plate'))
    addVisit.selectSlotAppointment(8)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

When('The user searches the visit created by {string}', (option) => {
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
