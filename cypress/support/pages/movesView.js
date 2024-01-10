/// <reference types= "cypress" />

/* eslint-disable cypress/no-unnecessary-waiting */

let titleLb = 'div[class="headertitle ng-star-inserted"]'
let searchDropdownLb = 'div.grid-headerNew #labelsearch'
let quickSearchTxb = '#txtfilterSearch'
let quickSearchBtn = 'button#divSearchButtons'
let RefreshBtn =
    'button.mat-tooltip-trigger:nth-child(1) > span:nth-child(1) > mat-icon:nth-child(1)'
let truckPlateLb =
    'div.divtableborderbottom div.mainRowFont div span[ng-bind="visit.TruckPlate_Num"][style="visibility: visible;"]'
//let counterLb = 'div.MAFooterIntdiv11 span'
let ticketNumberLb = '.mat-row .table-card-data div a' // '.ticket_color'
let containerNumberLb =
    '#root > app-layout > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-myappointments > div > div > div > table > tbody > tr > td.mat-cell.cdk-cell.unit.fw-600.cdk-column-container.mat-column-container.ng-star-inserted > div > div > span > a'
let bookingNumberLb =
    '#root > app-layout > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-myappointments > div > div > div > table > tbody > tr'
let statusVBS = 'tr.mat-row:nth-child(1)'
let statusDualMove = 'tr td.appt-status div span'
let statusTos =
    'td.mat-cell:nth-child(8) > div:nth-child(1) > div:nth-child(1) > span'
let sortStatusBtn = 'div[ng-click=' + "sort('ApptStatus_Dsc')" + ']'
let clearFilterBtn = '#clearUnAuthCont'
let statusASB = '.label-default'
let checkAllBtn = '#mat-checkbox-1 > label:nth-child(1) > div:nth-child(1)'
let checkBoxBtn = '.mat-checkbox input[type="checkbox"]'
//const dataPath = 'cypress/fixtures/dataCreated.json'

export class MovesView {
    /**
     * Validate the header of Moves
     *
     * @example
     *    MovesView.validatePage('PREGATE MOVES')
     *    The expected header of the page will be ‘PREGATE MOVES’
     */

    validatePage(titleName) {
        cy.get(titleLb).should('have.text', titleName)
    }

    /**
     * Search by any text value
     *
     * @example
     *    MovesView.performQuickSearch('ETSLAX-0907-99970')
     *    Search appointment by ticket number ‘ETSLAX-0907-99970’
     */

    performQuickSearch(data) {
        cy.get(searchDropdownLb).click()
        cy.get(quickSearchTxb).clear().type(data)
        cy.get(quickSearchBtn).click()
    }

    /**
     * Click on Quick Search button
     *
     * @example
     *    MovesView.clickQuickSearch()
     */

    clickQuickSearch() {
        cy.get(quickSearchBtn).click()
    }

    /**
     * Validate the truck plate
     *
     * @example
     *    MovesView.validateTruckPlate('ABC123')
     *    The first truck plate will be assert against ‘ABC123’
     */

    validateTruckPlate(truckPlate) {
        cy.get(truckPlateLb).should('have.text', truckPlate)
    }

    /**
     * Validate the Ticket Number of the results
     *
     * @example
     *    MovesView.validateTicketNumber()
     *    The first ticket number should match the data stored in dataCreated.json
     */

    validateTicketNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(ticketNumberLb).should(
                    'contain.text',
                    Cypress.env('ticket')
                )
            })
    }

    /**
     * Validate the Ticket Numbers of 2 results
     *
     * @example
     *    MovesView.validateTicketNumbers()
     *    Validates the same ticket Number in 2 moves
     */

    validateTicketNumbers() {
        cy.get(ticketNumberLb)
            .should('have.length', 2)
            .then(() => {
                cy.get(ticketNumberLb)
                    .first()
                    .should('have.text', Cypress.env('ticket'))
                cy.get(ticketNumberLb)
                    .last()
                    .should('have.text', Cypress.env('ticket'))
            })
    }

    /**
     * Validate the Container Number of the results
     *
     * @example
     *    MovesView.validateContainerNumber()
     *    The first Container number should match the data stored in dataCreated.json
     */

    validateContainerNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(containerNumberLb).should(
                    'contain',
                    Cypress.env('container')
                )
            })
    }

    /**
     * Validate the Booking Number of the results
     *
     * @example
     *    MovesView.validateBookingNumber()
     *    The first Booking number should match the data stored in Cypress.env
     */

    validateBookingNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(bookingNumberLb).should(
                    'contain',
                    Cypress.env('bookingNumber')
                )
            })
    }

    /**
     * Store the last ticket Number
     *
     * @example
     *    MovesView.storeTicketNumber()
     *    Store the ticket number in dataCreated.json
     */

    storeTicketNumber() {
        let ticket = ''
        cy.get(ticketNumberLb)
            .last()
            .then((item) => {
                ticket = item.text().trim()
                Cypress.env('ticket', ticket)
                //  alert(ticket)
            })
    }

    /**
     * Validate the status of the appointment
     *
     * @example
     *    MovesView.validateStatus()
     *    It matches the value of the appointment such as ‘*CONFIRMED’ etc.
     */

    validateStatus(status) {
        cy.get(statusVBS).first().should('contain', status)
    }

    /**
     * Refresh the page until the appointment changes the status from PENDING
     * to any other status
     *
     * @example
     *    MovesView.getVBSStatus()
     *
     */

    waitVBSStatus() {
        cy.get(statusTos).as('status')
        cy.get('span').each((obj1, index) => {
            cy.get('@status')
                .first()
                .then((obj2) => {
                    if (obj2.text().trim() == 'PENDING') {
                        cy.get(RefreshBtn).click({ force: true })
                        cy.wait(7000)
                    }
                })
            cy.log(index)
        })
    }

    /**
     * Validate the status of an appointment rescheduled
     *
     * @example
     *    MovesView.validateTwoStatus('RESCHEDULED','*CONFIRMED')
     *    It matches statuses of the appointments displayed such as ‘*CONFIRMED’ etc.
     *
     */

    validateTwoStatus(status1, status2) {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 2)
            .then(() => {
                cy.get(statusVBS).first().should('contain', status1)
                cy.get(statusVBS).next().should('contain', status2)
            })
    }
    validateTwoStatus_RB(status1, status2, status3) {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 3)
            .then(() => {
                cy.get(statusVBS).first().should('contain', status1)
                cy.get(statusVBS).next().should('contain', status2)
                cy.get(statusVBS).nextUntil().should('contain', status3)
            })
    }
    /**
     * Validate the status of an appointment rescheduled
     *
     * @example
     *    MovesView.validateTwoStatus('RESCHEDULED','*CONFIRMED')
     *    It matches statuses of the appointments displayed such as ‘*CONFIRMED’ etc.
     *
     */

    validateDualStatus(status1, status2) {
        cy.get(statusDualMove).first().should('contain', status1)
        cy.get(statusDualMove).last().should('contain', status2)
    }
    /**
     * Sorts the results by Status
     *
     * @example
     *    MovesView.sortStatus()
     *
     */

    sortStatus() {
        cy.get(sortStatusBtn).click({ force: true })
    }

    /**
     * Reset the filter in a new search
     *
     * @example
     *    MovesView.resetFilters()
     *
     */

    resetFilters() {
        cy.get(clearFilterBtn).click()
    }

    /**
     * Wait for ASB confirmation, from PENDING TO ACCEPTED STATUS
     *
     * @example
     *    MovesView.waitASBStatus()
     *
     */
    waitASBStatus() {
        cy.get(statusASB).as('asbstatus')
        cy.get('span').each(() => {
            cy.get('@asbstatus')
                .first()
                .then((obj2) => {
                    if (obj2.text().trim() == 'PENDING') {
                        cy.get(RefreshBtn).click({ force: true })
                        cy.wait(10000)
                    }
                })
        })
    }

    checkAllMyApps() {
        cy.get(checkAllBtn).click()
    }
    checkSingleAppt() {
        cy.get(checkBoxBtn).each(($elem, index) => {
            if (index === 1) {
                cy.wrap($elem).click({ force: true })
            }
        })
    }

    /**
     * Validate the Chassis Number of the results
     *
     * @example
     *    Move.validateChassisNumber()
     *    The first ticket number should match the data stored in Cypress.env('chassisNumber')
     */

    validateChassisNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(ticketNumberLb).should(
                    'have.text',
                    Cypress.env('chassisNumber')
                )
            })
    }
    /**
     * Validate the Booking Number of the results
     *
     * @example
     *    MovesView.validateBookingNumber()
     *    The first Booking number should match the data stored in Cypress.env
     */

    validateGroupcodeNumber() {
        cy.get(ticketNumberLb)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(bookingNumberLb).should(
                    'contain',
                    Cypress.env('pickImportGroupcodeNumber')
                )
            })
    }
}
