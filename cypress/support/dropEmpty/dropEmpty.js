/// <reference types= "cypress" />

import { And, Then, When } from 'cypress-cucumber-preprocessor/steps'
import { Menu } from '../pages/Menu'
import { VisitsView } from '../pages/visitsView'
import { AddVisit } from '../pages/addVisit'
import { AdvanceSearch } from '../pages/advanceSearch'

const menu = new Menu()
const visit = new VisitsView()
const addVisit = new AddVisit()
const advanceSearch = new AdvanceSearch()

When('The user clicks on Visits tab', () => {
    menu.displayMenu()
    menu.selectMenuSubItem('Pregate Visits')
})
Then('Visits page will be displayed with the latest visits created', () => {
    visit.validatePage('PREGATE VISITS')
})

And('The user creates a new Drop Empty Visit', () => {
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany('hoatram2')
    addVisit.selectTerminal('ETSLAX')
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Empty')
    addVisit.enterRandomContainer()
    addVisit.enterLine('ONEY')
    addVisit.enterISO('22G1')
    addVisit.selectOwnChassis()
    addVisit.enterOriginAddress()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit(0)
})

Then('The user searches the visit created', () => {
    advanceSearch.displayToolBoxSearch()
    advanceSearch.openAdvanceSearch()
    advanceSearch.selectTicketDropdown('Equal')
    advanceSearch.enterTicketNumber()
    advanceSearch.submitAdvanceSearch()
})

And('The Appointment is displayed with {string} status', (status) => {
    visit.validateTicketNumber()
    visit.validateStatus(status, 0)
})
