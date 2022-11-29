/// <reference types= "cypress" />

import { CommonFunctions } from '../common/common-functions'

let terminalBoxSelector = "select[ng-model='mdlAddEdit.ActiveTerminal']"
let testFieldSelector = "input[ng-change='PreValidate($index)']"
let slotAppointmentSelector = "select[id='apptSlot']"
let addVisitBtn = 'span[ng-click="openAddEdit()"]'
let truckingCompanyDd = 'select[title="Trucking Company"]'
let dropMovesRbtn = 'input[name="dropoffgroup"]'
let pickMovesRbtn = 'input[name="pickupgroup"]'
let moveForms = 'div[ng-repeat="move in mdlAddEdit.moves track by $index"]'
let containerTxb = 'input[title="Unit"]'
let chassisDd = 'select[ng-model="move.Chassis"]'
let movetypeDb = 'select[title="Move Type"]'
let locationNameTxb = 'input[placeholder="Location name"]'
let streetAddressTxb = 'input[placeholder="Street Address"]'
let cityTxb = 'input[placeholder="City"]'
let stateTxb = 'input[placeholder="State"]'
let zipCodeTxb = 'input[placeholder="Zip Code"]'
let countryTxb = 'input[placeholder="Country"]'
let plateTxb = 'input[placeholder="Plate"]'
let saveBtn = 'button[ng-click="CreateUpdateVisit(false) "]'
let saveCloseBtn = 'button[ng-click="CreateUpdateVisit(true)"]'
let popUpMessageLb = 'span[ng-bind-html="Message"]'
let lineTxb = 'input[title="Shipping Line"]'
let isoTxb = 'input[title="ISO Container Type"]'
let pinTxb = 'input[title="Pin Number"]'
let closeAlertBtn = 'button[ng-click="close()"]'
let referenceTxt = 'input[title="Reference Number"]'
let datePickerBtn =
    'div.flex-colm.move-input-20.ng-scope input + img.ui-datepicker-trigger'
let currentDate = 'td.ui-datepicker-current-day a'
let slotSelected = 'select[id="apptSlot"] option[selected="selected"]:enabled'
let sealTxb = 'input[title="Seal-1"]'
let addvisitForm = 'div.modal-content[modal-transclude=""]'

export class AddVisit extends CommonFunctions {
    /**
     * Click on Add visit button
     *
     * @example
     *    AddVisit.clickAddVisit()
     */

    clickAddVisit() {
        cy.get(addVisitBtn).click()
    }

    /**
     * Select a terminal
     *
     * @example
     *    AddVisit.selectTerminal('ETSLAX')
     *    The selected terminal will be ETSLAX
     */

    selectTerminal(terminalName) {
        cy.get(terminalBoxSelector).select('string:' + terminalName)
    }

    /**
     * Type the container number
     *
     * @example
     *    AddVisit.typeContainerNumber('AAAA3425616')
     *    We will type the container number ‘AAAA3425616’
     */

    typeContainerNumber(containerNumber) {
        cy.get(testFieldSelector).first().type(containerNumber)
    }

    /**
     * Select the first available slot appointment
     *
     * @example
     *    AddVisit.selectSlotAppointment()
     *    This will select the first slot appointmen available
     */

    selectSlotAppointment(index) {
        cy.get(slotAppointmentSelector).select(index)
    }

    /**
     * Select the current day for Date Picker
     *
     * @example
     *    AddVisit.DatePickerCurrentDay()
     */

    DatePickerCurrentDay() {
        cy.get(datePickerBtn)
            .click({ force: true })
            .then(() => {
                cy.get(currentDate).click({ force: true })
            })
    }

    /**
     * Selects a new Date for the following day in Add visit form
     *
     * @example
     *    AddVisit.changeDateAppointmentAnotherDay()
     *
     */

    changeDateAppointmentAnotherDay() {
        cy.get(datePickerBtn)
            .click({ force: true })
            .then(() => {
                cy.get(currentDate)
                    .parent()
                    .next('td')
                    .children('a')
                    .click({ force: true })
            })
    }

    /**
     * Select Trucking Company
     *
     * @example
     *    AddVisit.selectTruckingCompany('hoatram2')
     */

    selectTruckingCompany(truckingCompanyName) {
        cy.get(truckingCompanyDd).select(truckingCompanyName)
    }

    /**
     * Select Single Drop Move and remove Pick move
     *
     * @example
     *    AddVisit.selectSingleDropMove()
     *
     */

    selectSingleDropMove() {
        cy.get(dropMovesRbtn).eq(1).click().should('be.checked')
        cy.get(moveForms).should('have.length.at.least', 2)
        cy.get(pickMovesRbtn).first().click().should('be.checked')
    }

    /**
     * Select the corresponding Move type from the dropdown
     *
     * @example
     *    addVisit.selectMovetype('Drop Empty')
     *
     */

    selectMovetype(moveType) {
        cy.get(movetypeDb).first().select(moveType)
    }

    /**
     * Type the container number in the textbox for Unit
     *
     * @example
     *    addVisit.enterContainer('RNDM9874685')
     *
     */

    enterContainer() {
        cy.get(containerTxb)
            .first()
            .type(Cypress.env('container'))
            .should('have.value', Cypress.env('container'))
    }

    /**
     * Type the container number in the textbox for Unit
     *
     * @example
     *    addVisit.enterContainer('RNDM9874685')
     *
     */

    enterContainerWithDelay() {
        cy.get(containerTxb)
            .first()
            .type(Cypress.env('container'), { delay: 1000 })
            .should('have.value', Cypress.env('container'))
    }

    /**
     * Introduce a Shipping Line
     *
     * @example
     *    addVisit.enterLine('ONEY')
     *
     */

    enterLine() {
        cy.get(lineTxb)
            .as('textbox')
            .first()
            .type(Cypress.env('line'))
            .then(() => {
                cy.get('@textbox').first().next().children().click()
            })
    }

    /**
     * Introduce an ISO type
     *
     * @example
     *    addVisit.enterISO('22G1')
     *
     */

    enterISO() {
        cy.get(isoTxb).first().type(Cypress.env('iso'))
    }

    /**
     * Introduce PIN number
     *
     * @example
     *    addVisit.enterPIN('8596')
     *
     */

    enterPIN(PIN) {
        cy.get(pinTxb).first().type(PIN)
    }

    /**
     * Select Own Chassis for the visit
     *
     * @example
     *    addVisit.selectOwnChassis()
     *
     */

    selectOwnChassis() {
        cy.get(chassisDd).select('string:O')
    }

    /**
     * Type Origin Address based on the fixture file
     *
     * @example
     *    addVisit.enterOriginAddress()
     *
     */

    enterOriginAddress() {
        cy.fixture('originAddress').then((address) => {
            cy.get(locationNameTxb).type(address.Location)
            cy.get(streetAddressTxb).type(address.Street)
            cy.get(cityTxb).type(address.City)
            cy.get(stateTxb).type(address.State)
            cy.get(zipCodeTxb).type(address.Zip)
            cy.get(countryTxb).type(address.Country)
        })
    }

    /**
     * Type the Truck Plate
     *
     * @example
     *    addVisit.enterTruckPlate('TSR8114')
     *
     */

    enterTruckPlate() {
        cy.get(plateTxb).type(Cypress.env('plate'))
    }

    /**
     * Type the Truck Plate
     *
     * @example
     *    addVisit.enterTruckPlate('TSR8114')
     *
     */

    enterTruckPlateWithDelay() {
        cy.get(plateTxb).type(Cypress.env('plate'), { delay: 1000 })
    }

    /**
     * Validate disabled status for Save and Save&Close buttons
     *
     * @example
     *    addVisit.validateSaveButtons()
     *
     */

    validateSaveButtons() {
        cy.get(saveBtn).should('not.be.disabled')
        cy.get(saveCloseBtn).should('not.be.disabled')
    }

    /**
     * Submit visit using Save button
     *
     * @example
     *    addVisit.saveVisit()
     *
     */

    saveVisit() {
        cy.get(saveBtn).click()
        cy.get(popUpMessageLb)
            .should(
                'contain.text',
                'has been created awaiting terminal approval. Please check ticket status before arriving at the gate'
            )
            .then(() => {
                cy.get(closeAlertBtn).last().click()
            })
    }

    /**
     * Submit visit using Save&Close button
     *
     * @example
     *    addVisit.saveAndCloseVisit()
     */

    saveAndCloseVisit() {
        cy.get(saveCloseBtn)
            .click()
            .then(() => {
                cy.get(addvisitForm).should('not.be.visible')
            })
    }

    /**
     * Enter a booking number as part of the visit
     *
     * @example
     *    addVisit.enterReference('BOOK4516934')
     *
     */

    enterReference() {
        cy.get(referenceTxt)
            .type(Cypress.env('bookingNumber'))
            .should('have.value', Cypress.env('bookingNumber'))
    }

    /**
     * Enter a booking number as part of the visit with delay
     *
     * @example
     *    addVisit.enterReferenceWithDelay('BOOK4516934')
     *
     */

    enterReferenceWithDelay() {
        cy.get(referenceTxt)
            .type(Cypress.env('bookingNumber'), { delay: 1000 })
            .should('have.value', Cypress.env('bookingNumber'))
    }

    /**
     * Selects a new slot for the same day in Add visit form
     *
     * @example
     *    addVisit.changeSlotAppointmentSameDay()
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
     *    addVisit.changeSlotAppointmentAnotherDay()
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
     *  Enter the first seal Number
     *
     * @example
     *    addVisit.enterSealNumber('Seal123')
     *
     */

    enterSealNumber(seal) {
        cy.get(sealTxb).clear().type(seal)
    }
}
