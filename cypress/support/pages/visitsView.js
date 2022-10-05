/// <reference types= "cypress" />

let titleLb = 'h1.TMIntHeader2 span'
let searchDropdownLb = 'div.grid-headerNew #labelsearch'
let quickSearchTxb = '#txtfilterSearch'
let quickSearchBtn = 'button#divSearchButtons'
let truckPlateLb =
    'div.divtableborderbottom div.mainRowFont div span[ng-bind="visit.TruckPlate_Num"][style="visibility: visible;"]'

let ticketNumberLb = 'div.mainRowFont div.VVAppttableIntdiv1 a span'
let status1Lb = 'span[class~="label"][tooltip]'
const dataFile = 'cypress/fixtures/dataCreated.json'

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
        cy.readFile(dataFile).then((obj) => {
            cy.get(ticketNumberLb)
                .should('have.length', 1)
                .then(() => {
                    cy.get(ticketNumberLb).should('have.text', obj.ticketNumber)
                })
        })
    }

    /**
     * Validate the status of the appointment
     *
     * @example
     *    VisitsView.validateStatus()
     *    It matches the value of the appointment such as ‘*CONFIRMED’ etc.
     *    First index:0 or the last index:1 position
     */

    validateStatus(status, index) {
        cy.get(ticketNumberLb)
            .should('have.length', 1)
            .then(() => {
                cy.get(status1Lb).eq(index).should('have.text', status)
            })
    }
}
