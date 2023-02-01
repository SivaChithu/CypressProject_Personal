import { AddVisit } from '../pages/addVisit'
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'
import { MovesView } from '../pages/movesView'

const addVisit = new AddVisit()
const common = new CommonFunctions()
const move = new MovesView()

Given('The user creates a new Pick Empty Visit for ETSOAK', () => {
    let bookingNumber = common.randomBookingNumber()
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    cy.wait(3000)
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Empty')
    cy.wait(3000)
    common.postBookingNumber()
    addVisit.enterReference()
    cy.wait(3000)
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Empty Visit for PA', () => {
    let bookingNumber = common.randomBookingNumber()
    Cypress.env('bookingNumber', bookingNumber)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Empty')
    common.postBookingNumber()
    addVisit.enterReference()
    addVisit.DatePickerCurrentDay()
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Then(
    'The Appointment is displayed with {string} status for Pick Empty',
    (status) => {
        move.validateTicketNumber()
        move.validateStatus(status, 1)
    }
)
