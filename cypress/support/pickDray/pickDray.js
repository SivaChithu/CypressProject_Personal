import { AddVisit } from '../pages/addVisit'
import { Given } from 'cypress-cucumber-preprocessor/steps'

const addVisit = new AddVisit()

Given('The user creates a new Pick Dray Visit for ETSOAK', () => {
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Dray')
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
