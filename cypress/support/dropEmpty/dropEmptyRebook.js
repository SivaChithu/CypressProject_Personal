/// <reference types= "cypress" />

import { And, Then, When } from 'cypress-cucumber-preprocessor/steps'
import { Action } from '../pages/action'
import { Menu } from '../pages/Menu'
import { VisitsView } from '../pages/visitsView'
import { MovesView } from '../pages/movesView'
import { AddVisit } from '../pages/addVisit'

const action = new Action()
const menu = new Menu()
const visit = new VisitsView()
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

When('The user clicks on Moves tab', () => {
    menu.displayMenu()
    menu.selectMenuSubItem('Pregate Moves')
})

Then('Moves page will be displayed with the latest moves created', () => {
    visit.validatePage('PREGATE MOVES')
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
