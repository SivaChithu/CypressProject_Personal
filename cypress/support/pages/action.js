/// <reference types= "cypress" />

import { AddVisit } from './addVisit'

let editBtn = '#mat-menu-panel-5 > div > div > div > div:nth-child(1) > button' //button .mat-edit
let cancelBtn = 'button .mat-red'
let okCancelBtn = '.mat-dialog-actions button.btn-submit'
let cancelCancelBtn = '.mat-dialog-actions button.mat-button'
let rebookBtn = 'button .menu-item-rebook'
//let checkinBtn = 'button .mat-green'
let visitsCounterLb = '.navbar-right span'
let nodataFountLb = '#Appttable div'
let slotDd = 'select[title="Slot"]'
let editVisitHeaderLb = '#ctl00_lblHdrPageName'
let openActionsDD = 'button.mat-menu-trigger:nth-child(2) > span:nth-child(1)'
let actionDrpDown = 'mat-icon[mattooltip="Actions"]'
export class Action extends AddVisit {
    /**
     * Click on Action Dropdown for Editing the appointment
     *
     * @example
     *    Action.editVisits()
     */

    editVisits() {
        cy.get(editBtn)
            .click({ force: true })
            .then(() => {
                cy.get(editVisitHeaderLb).should('contain', 'EDIT VISIT')
            })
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
            cy.get(okCancelBtn).click({ force: true })
        } else {
            cy.get(cancelCancelBtn).click({ force: true })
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

    openActionDropDown() {
        cy.get(openActionsDD).click()
    }
    openSingleMoveActionDD() {
        cy.get(actionDrpDown).first().click()
    }
}
