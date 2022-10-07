/// <reference types= "cypress" />

import { And, Then } from 'cypress-cucumber-preprocessor/steps'
import { Action } from '../pages/action'
import { MovesView } from '../pages/movesView'
import { AddVisit } from '../pages/addVisit'

const action = new Action()
const move = new MovesView()
const addVisit = new AddVisit()

Then('The user cancels the appointment', () => {
    action.cancelVisit()
    action.confirmCancel(true)
})

And('The Appointment is not displayed in Visits', () => {
    action.validateVisitsCounter(0)
    action.validateNoResults()
})

Then('The user rebooks the appointment', () => {
    action.rebookVisit()
    action.selectSlotAppointment(1)
    addVisit.saveAndCloseVisit(0)
})

And('The move is displayed with {string} status', (status) => {
    move.validateTicketNumber()
    move.validateStatus(status)
})
