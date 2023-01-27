/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'
const addVisit = new AddVisit()
const common = new CommonFunctions()

Given('The user creates a new Pick Bare Visit for ETSOAK', () => {
    //let chassis = addVisit.randomContainer()
    let bookingNumber = common.randomBookingNumber()
    Cypress.env('bookingNumber', bookingNumber)
    //Cypress.env('chassisUnit', chassis)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Bare')
    common.postBookingNumber(bookingNumber)
    cy.wait(5000)
    addVisit.enterReference()
    cy.wait(5000)
    //addVisit.enterChassisUnit()
    //addVisit.valitateChassisSizeType()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
