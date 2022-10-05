/// <reference types= "cypress" />

import { AddVisit } from './addVisit'

let editBtn = 'button[title="Edit"]'
let cancelBtn = 'button[title="Cancel"]'
let okCancelBtn = 'button[ng-click="ok()"]'
let cancelCancelBtn = 'ng-click="cancel()"'
let rebookBtn = 'button[title="Rebook"]'
let slotAppointmentSelector = 'select[id="apptSlot"]'
let slotSelected = 'select[id="apptSlot"] option[selected="selected"]:enabled'
let visitsCounterLb = '.navbar-right span'
let nodataFountLb = '#Appttable div'
let slotDd = 'select[title="Slot"]'

export class Action extends AddVisit {
    /**
     * Click on Action Dropdown for Editing the appointment
     *
     * @example
     *    Action.editVisits()
     */

    editVisits() {
        cy.get(editBtn).click({ force: true })
    }

    /**
     * Click on Action Dropdown for Canceling the appointment
     *
     * @example
     *    Action.cancelVisit()
     */

    cancelVisit() {
        cy.get(cancelBtn).click({ force: true })
    }

    /**
     * Confirm the Popup to cancel the appointment
     *
     * @example
     *    Action.confirmCancel(true)
     *  ‘true’ to confirm it and ‘false’ to cancel it
     *
     */

    confirmCancel(option) {
        if (option) {
            cy.get(okCancelBtn).click()
        } else {
            cy.get(cancelCancelBtn).click()
        }
    }

    /**
     * Click on Action Dropdown for Rebooking the appointment
     *
     * @example
     *    Action.rebookVisit()
     *
     */

    rebookVisit() {
        cy.get(rebookBtn).click({ force: true })
    }

    /**
     * Selects a new slot for the same day in Add visit form
     *
     * @example
     *    Action.changeSlotAppointmentSameDay()
     *  It throws and error if there are not more slots avaiable for the same day
     */

    changeSlotAppointmentSameDay() {
        var day

        cy.get(slotSelected)
            .as('currentSlot')
            .then((item) => {
                let slotText = item.text().split(' ')
                day = slotText[0]
            })

        cy.get('@currentSlot')
            .next()
            .then((item) => {
                if (item.text().startsWith(day)) {
                    cy.get(slotAppointmentSelector).select(item.val())
                } else {
                    throw new Error(
                        'There are not more slots available for the same day'
                    )
                }
            })
    }

    /**
     * Selects a new slot for the following day in Add visit form
     *
     * @example
     *    Action.changeSlotAppointmentAnotherDay()
     *
     */

    changeSlotAppointmentAnotherDay() {
        var day
        var id = 0

        cy.get(slotSelected).then((item) => {
            let slotText = item.text().split(' ')
            day = slotText[0]
        })

        cy.get(slotAppointmentSelector)
            .as('slots')
            .within(() => {
                cy.get('option').each((item, index) => {
                    if (item.text().startsWith(day)) {
                        id = index + 1
                    }
                })
            })
            .then(() => {
                cy.get('@slots').select(id)
            })
    }

    /**
     * Validates the number of visits displayed
     *
     * @example
     *    Action.validateVisitsCounter(100)
     *
     */

    validateVisitsCounter(amount) {
        cy.get(visitsCounterLb).should('have.text', 'Total Count: ' + amount)
    }

    /**
     * Validates when there are no results displayed
     *
     * @example
     *    Action.validateNoResults()
     *
     */

    validateNoResults() {
        cy.get(nodataFountLb)
            .last()
            .then((item) => {
                let text = item.text().trim()
                expect(text).to.equal('No Data Found that matches filter')
            })
    }

    /**
     * Select the first available slot appointment
     *
     * @example
     *    Action.selectSlotAppointment()
     *  This will select the first slot appointment available
     */

    selectSlotAppointment(index) {
        cy.get(slotDd).select(index)
    }
}
