/// <reference types= "cypress" />

import { Then } from 'cypress-cucumber-preprocessor/steps'
import { Action } from '../pages/action'
import { AdvanceSearch } from '../pages/advanceSearch'
import { AddVisit } from '../pages/addVisit'

const action = new Action()
const addVisit = new AddVisit()
const advanceSearch = new AdvanceSearch()

Then(
    'The user reschedule the visit with a different slot in the same day',
    () => {
        action.editVisits()
        action.changeSlotAppointmentSameDay()
        addVisit.saveAndCloseVisit(1)
    }
)

Then('The user performs a new search to the last visit', () => {
    advanceSearch.openAdvanceSearch()
    advanceSearch.selectTicketDropdown('Equal')
    advanceSearch.enterTicketNumber()
    advanceSearch.submitAdvanceSearch()
})

Then(
    'The user reschedule the visit with a different slot in another day',
    () => {
        action.editVisits()
        action.changeSlotAppointmentAnotherDay()
        addVisit.saveAndCloseVisit(2)
    }
)
