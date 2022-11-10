/// <reference types= "cypress" />

import { Then } from 'cypress-cucumber-preprocessor/steps'
import { Action } from '../pages/action'
import { AdvanceSearch } from '../pages/advanceSearch'
import { AddVisit } from '../pages/addVisit'

const action = new Action()
const addVisit = new AddVisit()
const advanceSearch = new AdvanceSearch()

Then('The user reschedule the visit by {string} in the same day', (option) => {
    action.editVisits()
    if (option == 'SLOT') {
        addVisit.changeSlotAppointmentSameDay()
    } else if (option == 'DATE') {
        addVisit.enterSealNumber('test12345')
        addVisit.DatePickerCurrentDay()
    }

    addVisit.saveAndCloseVisit(1)
})

Then('The user performs a new search to the last visit', () => {
    advanceSearch.openAdvanceSearch()
    advanceSearch.selectTicketDropdown('Equal')
    advanceSearch.enterTicketNumber()
    advanceSearch.submitAdvanceSearch()
})

Then('The user reschedule the visit by {string} in different day', (option) => {
    action.editVisits()
    if (option == 'SLOT') {
        addVisit.changeSlotAppointmentAnotherDay()
    } else if (option == 'DATE') {
        addVisit.changeDateAppointmentAnotherDay()
    }
    addVisit.saveAndCloseVisit(2)
})
