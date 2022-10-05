/// <reference types= "cypress" />

let ticketNumberLb = 'span[ng-bind="move.VisitDisplay_Nm"]'
let status1Lb = 'span[class~="label"][tooltip]'

const dataFile = 'cypress/fixtures/dataCreated.json'

export class MovesView {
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
     */

    validateStatus(status) {
        cy.get(ticketNumberLb)
            .should('have.length', 1)
            .then(() => {
                cy.get(status1Lb).first().should('have.text', status)
            })
    }
}
