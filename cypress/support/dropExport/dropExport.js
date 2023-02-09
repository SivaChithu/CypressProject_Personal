import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given('The user creates a new Drop Export Visit for ETSOAK', () => {
    let container = addVisit.randomContainer()
    let booking = Cypress.env('dropExportBookingNumber')
    Cypress.env('container', container)
    Cypress.env('bookingNumber', booking)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Export')
    addVisit.enterReferenceWithDelay(Cypress.env('bookingNumber'))
    addVisit.enterContainerWithDelay(Cypress.env('container'))
    addVisit.selectOwnChassis()
    addVisit.enterTruckPlateWithDelay(Cypress.env('plate'))
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
