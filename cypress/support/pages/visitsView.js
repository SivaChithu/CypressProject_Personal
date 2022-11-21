/// <reference types= "cypress" />

let titleLb = 'h1.TMIntHeader2 span'
let searchDropdownLb = 'div.grid-headerNew #labelsearch'
let quickSearchTxb = '#txtfilterSearch'
let quickSearchBtn = 'button#divSearchButtons'
let truckPlateLb =
    'div.divtableborderbottom div.mainRowFont div span[ng-bind="visit.TruckPlate_Num"][style="visibility: visible;"]'
let counterLb = 'div.MAFooterIntdiv11 span'
let ticketNumberLb = 'span[ng-click="openTicket(move.GateAppt_Id,move.MTO_Id)"]'
let containerNumberLb = 'span[ng-bind="move.Unit_Num"]'
let bookingNumberLb = `span[ng-bind="move.CargoRef_Num.length > BookingNumLength ? (move.CargoRef_Num.substr(0,(BookingNumLength-3)))+' ...' : move.CargoRef_Num"]`
let statusVBS = 'span[class~="label"][tooltip]'

export class VisitsView {
    /**
     * Validate the header of Visits
     *
     * @example
     *    VisitsView.validatePage('PREGATE VISITS')
     *    The expected header of the page will be ‘PREGATE VISITS’
     */

    validatePage(titleName) {
        cy.get(titleLb).should('have.text', titleName)
    }

    /**
     * Search by any text value
     *
     * @example
     *    VisitsView.performQuickSearch('ETSLAX-0907-99970')
     *    Search appointment by ticket number ‘ETSLAX-0907-99970’
     */

    performQuickSearch(data) {
        cy.get(searchDropdownLb).click()
        cy.get(quickSearchTxb).clear().type(data)
        cy.get(quickSearchBtn).click()
    }

    /**
     * Validate the truck plate
     *
     * @example
     *    VisitsView.validateTruckPlate('ABC123')
     *    The first truck plate will be assert against ‘ABC123’
     */

    validateTruckPlate(truckPlate) {
        cy.get(truckPlateLb).should('have.text', truckPlate)
    }

    /**
     * Validate the Ticket Number of the results
     *
     * @example
     *    VisitsView.validateTicketNumber()
     *    The first ticket number should match the data stored in dataCreated.json
     */

    validateTicketNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(ticketNumberLb).should(
                    'have.text',
                    Cypress.env('ticket')
                )
            })
    }

    /**
     * Validate the Container Number of the results
     *
     * @example
     *    VisitsView.validateContainerNumber()
     *    The first Container number should match the data stored in dataCreated.json
     */

    validateContainerNumber() {
        cy.get(counterLb)
            .should('contain.text', 'Total Count: ')
            .then(() => {
                cy.get(ticketNumberLb)
                    .should('have.length.at.least', 1)
                    .then(() => {
                        cy.get(containerNumberLb).should(
                            'have.text',
                            Cypress.env('container')
                        )
                    })
            })
    }

    /**
     * Validate the Booking Number of the results
     *
     * @example
     *    VisitsView.validateBookingNumber()
     *    The first Booking number should match the data stored in Cypress.env
     */

    validateBookingNumber() {
        cy.get(counterLb)
            .should('contain.text', 'Total Count: ')
            .then(() => {
                cy.get(ticketNumberLb)
                    .should('have.length.at.least', 1)
                    .then(() => {
                        cy.get(bookingNumberLb + ':first').should(
                            'have.text',
                            Cypress.env('bookingNumber')
                        )
                    })
            })
    }

    /**
     * Store the last ticket Number
     *
     * @example
     *    VisitsView.storeTicketNumber()
     *    Store the ticket number in dataCreated.json
     */

    storeTicketNumber() {
        let ticket = ''
        cy.get(ticketNumberLb)
            .last()
            .then((item) => {
                ticket = item.text().trim()
                Cypress.env('ticket', ticket)
            })
    }

    /**
     * Validate the status of the appointment
     *
     * @example
     *    VisitsView.validateStatus()
     *    It matches the value of the appointment such as ‘*CONFIRMED’ etc.
     */

    validateStatus(status) {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(statusVBS).should('have.text', status)
            })
    }

    /**
     * Validate the status of an appointment rescheduled
     *
     * @example
     *    VisitsView.validateTwoStatus('RESCHEDULED','*CONFIRMED')
     *    It matches statuses of the appointments displayed such as ‘*CONFIRMED’ etc.
     *
     */

    validateTwoStatus(status1, status2) {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 2)
            .then(() => {
                cy.get(statusVBS).first().should('have.text', status1)
                cy.get(statusVBS).last().should('have.text', status2)
            })
    }
}
