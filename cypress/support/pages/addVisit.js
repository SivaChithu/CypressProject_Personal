/* eslint-disable cypress/no-unnecessary-waiting */
/// <reference types= "cypress" />

import { CommonFunctions } from '../common/common-functions'

//let terminalBoxSelector = "select[ng-model='mdlAddEdit.ActiveTerminal']"
let testFieldSelector = "input[ng-change='PreValidate($index)']"
let slotDd = "select[id='apptSlot']"
let newSlotAppointmentSelector = "select[title='Slot']"
let checkAllBox = 'input#chkRebookAll'
let addVisitBtn =
    '#my-appointments > mat-card-content > div:nth-child(1) > div.btn-add-action.ng-star-inserted > button:nth-child(1)'
let truckingCompanyDd = 'select[title="Trucking Company"]'
let dropMovesRbtn = 'input[name="dropoffgroup"]'
let pickMovesRbtn = 'input[name="pickupgroup"]'
let moveForms = 'div[ng-repeat="move in mdlAddEdit.moves track by $index"]'
let containerTxb = 'div[class="flex-colm ng-scope"] input[placeholder="Unit #"]'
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
let currentDate = '.ui-state-highlight'
let nextMonthBtn = 'a[data-handler="next"] span'
let firstDayNextMonthBtn =
    '.ui-datepicker-unselectable +td[data-handler="selectDay"]'
let sealTxb = 'input[title="Seal-1"]'
let addvisitForm = 'div.modal-content[modal-transclude=""]'
let calendarTb = 'table.ui-datepicker-calendar tbody'
let chassisUnit = 'input[placeholder="Unit #"]:enabled'
let chassisType = 'input[title="Chassis Type"]'
let sizeTypeDd = 'select[title="Equipment Size/Type"]'
let weightTxb = 'input[title="Verified Gross Weight"]'
let ticketMessageLb =
    'h1[style="color: #6a7687;font-weight: 700;font-size: 17px;text-transform:none;"]'
let closeMessageBtn = 'button.btn-secondary:nth-child(1)'
let multiVisitBtn = 'span[ng-click="redirect()"]'
let groupcodeTxb = 'input[placeholder="Reference #"]'

const dataPath = 'cypress/fixtures/dataCreated.json'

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
     * Click on Multi-Visit button
     *
     * @example
     *    AddVisit.clickMultiVisit()
     */

    clickMultiVisit() {
        cy.get(multiVisitBtn).click()
    }

    /**
     * Select a terminal
     *
     * @example
     *    AddVisit.selectTerminal('ETSLAX')
     *    The selected terminal will be ETSLAX
     */

    selectTerminal(terminal){
        cy.wait(5000)
        cy.get('#mat-select-value-3 > .mat-select-placeholder').click({force: true})
        cy.wait(5000)
        cy.get('#mat-select-2-panel > mat-option').contains(terminal).click({force: true})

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
     * Select the available slot appointment by index
     *
     * @example
     *    AddVisit.selectSlotAppointment(2)
     *    This will select the index of the slot list
     */

    selectSlotAppointment(index) {
        cy.get(slotDd).select(index)
    }

    /**
     * Select the slot appointment by Index Number
     * when rebooking an eModal Appointment
     *
     * @example
     *    AddVisit.selectSlotAppointment(1)
     *    This will select the first slot appointment available
     */

    selectNewSlotAppointment(index) {
        cy.get(newSlotAppointmentSelector).should('be.visible').select(index)
        cy.get(checkAllBox).should('be.visible').click()
    }

    /**
     * Select the slot appointment by Index Number
     * when rebooking a G&W Appointment
     *
     * @example
     *    AddVisit.selectSlotAppointmentGW(1)
     *    This will select the first slot appointment available
     */

    selectNewSlotAppointmentGW(index) {
        cy.get(newSlotAppointmentSelector).should('be.visible').select(index)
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
                cy.get(calendarTb)
                    .should('be.visible')
                    .then(() => {
                        cy.get(currentDate).click({ force: true })
                    })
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
                    .then((element) => {
                        // If the next day is the first day of the next month
                        // The calendar needs to be in the next month
                        if (element.hasClass('ui-datepicker-unselectable')) {
                            cy.get(nextMonthBtn).click({
                                force: true,
                            })
                            cy.get(firstDayNextMonthBtn).click({ force: true })
                        } else {
                            cy.get(element).find('a').click({ force: true })
                        }
                    })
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
        cy.get(dropMovesRbtn).eq(1).click({ force: true }).should('be.checked')
        cy.get(moveForms).should('have.length.at.least', 2)
        cy.get(pickMovesRbtn)
            .first()
            .click({ force: true })
            .should('be.checked')
        cy.get(moveForms).should('have.length.below', 2)
    }

    /**
     * Select Twin Pick move
     *
     * @example
     *    AddVisit.selectTwinPickMove()
     *
     */

    selectTwinPickMove() {
        cy.get(pickMovesRbtn).eq(2).click({ force: true }).should('be.checked')
        cy.get(moveForms).should('have.length', 2)
    }

    /**
     * Select Twin Drop move
     *
     * @example
     *    AddVisit.selectTwinDropMove()
     *
     */

    selectTwinDropMove() {
        cy.get(dropMovesRbtn).eq(2).click({ force: true }).should('be.checked')
        cy.wait(6000)
        cy.get(moveForms).should('have.length', 2)
    }

    /**
     * Select Dual Pick move
     *
     * @example
     *    AddVisit.selectDualPickMove()
     *
     */

    selectDualPickMove() {
        cy.get(pickMovesRbtn).eq(1).click({ force: true }).should('be.checked')
        cy.get(moveForms).should('have.length', 2)
    }

    /**
     * Select the corresponding Move type from the dropdown
     *
     * @example
     *    addVisit.selectMovetype('Drop Empty')
     *
     */

    selectMovetype(moveType) {
        cy.get(movetypeDb)
            .as('move')
            .first()
            .select(moveType)
            .then(() => {
                cy.get('@move')
                    .first()
                    .find(':selected')
                    .should('have.text', moveType)
            })
    }

    /**
     * Select the corresponding Move type from the second dropdown
     *
     * @example
     *    addVisit.selectSecondMovetype('Drop Empty')
     *
     */

    selectSecondMovetype(moveType) {
        cy.get(movetypeDb)
            .as('move')
            .last()
            .select(moveType)
            .then(() => {
                cy.get('@move')
                    .last()
                    .find(':selected')
                    .should('have.text', moveType)
            })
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
            .as('container')
            .first()
            .should('not.be.disabled')
            .then(() => {
                cy.get('@container')
                    .first()
                    .clear()
                    .type(Cypress.env('container'))
                    .should('have.value', Cypress.env('container'))
            })
    }
    /**
     * Type the container number in the textbox for Unit
     *
     * @example
     *    addVisit.enterTwinContainer('RNDM9874685')
     *
     */

    enterTwinContainer(containerNumber) {
        cy.get(containerTxb)
            .as('container')
            //.last()
            .should('not.be.disabled')
            .then(() => {
                cy.get('@container').first().clear().type(containerNumber)
                cy.get('@container').last().clear().type(containerNumber)
                //.should('have.value', Cypress.env('container'))
            })
    }
    /**
     * Type the group code in the textbox for Unit
     *
     * @example
     *    addVisit.enterGroupcode('RNDM9874685')
     *
     */

    enterGroupcode() {
        cy.get(groupcodeTxb)
            .as('groupcode')
            .first()
            .should('not.be.disabled')
            .then(() => {
                cy.get('@groupcode')
                    .first()
                    .clear()
                    .type(Cypress.env('groupcode'))
                    .should('have.value', Cypress.env('groupcode'))
            })
    }
    /**
     * Type the Last Container number for dual and twin moves
     *
     * @example
     *    addVisit.enterContainerGW('RNDM9874685')
     *
     */

    enterContainerGW(containerNumber) {
        cy.get(containerTxb)
            .as('container')
            .last()
            .should('not.be.disabled')
            .then(() => {
                cy.get('@container')
                    .last()
                    .clear({ force: true })
                    .type(containerNumber, { delay: 1000 })
            })
            // .then(() => {
            //     this.enterTruckPlate()
            // })
            .then(() => {
                cy.get('@container')
                    .last()
                    .should('have.value', containerNumber)
            })
    }

    /**
     * Type the chassis unit in the textbox
     *
     * @example
     *    addVisit.enterChassisUnit()
     *    The value is provided as environment variable
     */

    enterChassisUnit() {
        cy.readFile(dataPath).then((data) => {
            cy.get(chassisUnit)
                .as('unit')
                .should('not.be.disabled')
                .then(() => {
                    cy.get('@unit')
                        .type(data.chassisUnit || Cypress.env('chassisUnit'))
                        .should(
                            'have.value',
                            data.chassisUnit || Cypress.env('chassisUnit')
                        )
                })
        })
    }

    /**
     * Validates the Chassis Size type from the Booking number
     *
     * @example
     *    addVisit.valitateChassisSizeType()
     *    The value is provided as environment variable
     */

    valitateChassisSizeType() {
        cy.readFile(dataPath).then((data) => {
            cy.get(chassisType)
                .as('chassisType')
                .should('be.disabled')
                .then(() => {
                    cy.get('@chassisType').should(
                        'have.value',
                        data.chassisUnit || Cypress.env('bookingsztyp-iso')
                    )
                })
        })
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
            .type(Cypress.env('container'), { delay: 1500 })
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
            .should('be.enabled')
            .clear()
            .type(Cypress.env('line'))
            .then(() => {
                cy.get('@textbox').first().next().children().click()
            })
            .then(() => {
                cy.get('@textbox')
                    .first()
                    .should('have.value', Cypress.env('line'))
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
        cy.get(isoTxb)
            .first()
            .should('be.enabled')
            .clear()
            .type(Cypress.env('iso'))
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
        cy.get(chassisDd)
            .as('chassis')
            .should('be.enabled')
            .then(() => {
                //  cy.wait(2000)
                cy.get('@chassis')
                    .select('string:O')
                    .should('have.value', 'string:O')
            })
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
        cy.get(plateTxb)
            .clear({ force: true })
            .type(Cypress.env('plate'), { delay: 1000 })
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
            .click({ force: true })
            .then(() => {
                cy.get(addvisitForm).should('not.be.visible')
            })
    }

    /**
     * Enter a booking number as part of the visit
     *
     * @example
     *    addVisit.enterReference()
     *
     */

    enterReference() {
        cy.readFile(dataPath).then((data) => {
            cy.get(referenceTxt)
                .type(data.reference || Cypress.env('bookingNumber'))
                .should(
                    'have.value',
                    data.reference || Cypress.env('bookingNumber')
                )
        })
    }

    /**
     * Enter the last reference for Dual moves or Twins
     *
     * @example
     *    addVisit.enterReferenceGW('BOOK693548')
     *
     */

    enterReferenceGW(referenceNumber) {
        cy.get(referenceTxt)
            .as('reference')
            .last()
            .type(referenceNumber, { delay: 1000 })
            .should('have.value', referenceNumber)
            .then(() => {
                this.enterTruckPlate()
            })
            .then(() => {
                cy.get('@reference')
                    .last()
                    .should('have.value', referenceNumber)
            })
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
        let listDate = {}
        let listValue = {}

        cy.get(slotDd)
            .as('slot')
            .children()
            .each((element, index) => {
                //Bypass the first element and Save the Dates and Values in Objects
                if (index > 0) {
                    listDate[index] = element.text()
                    listValue[index] = element.val()
                }
            })
            .then(() => {
                //Convert the objects to 2D-Arrays then sort them out
                let dateArray = Object.entries(listDate)
                let valueArray = Object.entries(listValue)
                let dateSorted = dateArray.sort((a, b) => a[0] - b[0])
                let valueSorted = valueArray.sort((a, b) => a[0] - b[0])
                //if there are not more than 2 slots, it throws and error
                if (dateSorted.length >= 2) {
                    //Next Slot in the same day, is the Second entry
                    let daySlot1 = dateSorted[0][1].split(' ')[0]
                    let daySlot2 = dateSorted[1][1].split(' ')[0]
                    //If there are two slots at the beginning of the list with the same Day,
                    //It will be reschedule in the same day (the following slot)
                    if (daySlot1 === daySlot2) {
                        //Select the second Slot
                        cy.get('@slot').select(valueSorted[1][1])
                    } else {
                        throw new Error(
                            'There are not more slots in the same day'
                        )
                    }
                } else {
                    throw new Error('There is just 1 slot')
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
        let listDate = {}
        let listValue = {}
        let listDay = {}
        let day = ''

        cy.get(slotDd)
            .as('slot')
            .children()
            .each((element, index) => {
                //Bypass the first element and Save the Dates and Values in Objects
                if (index > 0) {
                    listDate[index] = element.text()
                    listValue[index] = element.val()
                }
            })
            .then(() => {
                //Convert the objects to 2D-Arrays then sort them out
                let dateArray = Object.entries(listDate)
                let valueArray = Object.entries(listValue)
                let dateSorted = dateArray.sort((a, b) => a[0] - b[0])
                let valueSorted = valueArray.sort((a, b) => a[0] - b[0])
                //if there are not more than 3 slots (First Appointment,Reschedule Same day, Reschedule Next day), it throws and error
                if (dateSorted.length >= 3) {
                    //Loop the dates in the list to get a new one filtered with the first slot for each day of the week
                    for (const [key, value] of dateSorted) {
                        day = value.split(' ')[0]
                        if (!listDay[day]) {
                            listDay[day] = key
                        }
                    }
                    let nextDayArray = Object.entries(listDay)

                    let nextDaySorted = nextDayArray.sort((a, b) => a[1] - b[1])
                    let indexDay = parseInt(nextDaySorted[1][1]) - 1 //Adding the first element bypassed in Dates and Value Objects
                    cy.get('@slot').select(valueSorted[indexDay][1])
                } else {
                    throw new Error('There is just 1 slot')
                }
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
        cy.get(sealTxb).each((element) => {
            cy.wrap(element).clear().type(seal)
        })
    }

    /**
     *  Select the Size type
     *
     * @example
     *    addVisit.selectSizeType('20DV')
     *
     */

    selectSizeType(sizeType) {
        cy.get(sizeTypeDd).select(sizeType)
    }

    /**
     *  Select the Size type for Twin and Dual move
     *  for G&W
     *
     * @example
     *    addVisit.selectSizeTypeGW('20DV')
     *
     */

    selectSizeTypeGW(sizeType) {
        cy.get(sizeTypeDd).last().select(sizeType, { force: true })
    }

    /**
     *  Validates G&W message in Pop-up Alert
     *  And Store its ticket number to the environment
     *  variable ‘ticket’
     *
     * @example
     *    addVisit.storeTicketFromPopUpGW()
     *
     */

    storeTicketFromPopUpGW() {
        cy.get(ticketMessageLb)
            .then((element) => {
                let label = element.text().trim()
                let ticketNumber = label.split(' ')[1]
                expect(label).to.contain(
                    'has been created awaiting terminal approval. Please check ticket status before arriving at the gate'
                )
                Cypress.env('ticket', ticketNumber)
            })
            .then(() => {
                cy.get(closeMessageBtn).click({
                    force: true,
                })
            })
    }

    /**
     *  Introduces the Weight of the container
     *  in Drop Load Appointments for G&W
     *
     * @example
     *    addVisit.enterWeightGW('100')
     *
     */

    enterWeightGW(weight) {
        cy.get(weightTxb).last().clear().type(weight)
    }

    /**
     * Enter a chassis number to create drop bare chassis apppointment
     *
     * @example
     *    addVisit.enterChasssisNumber()
     *
     */
    enterChasssisNumber() {
        cy.get(containerTxb).type(Cypress.env('chassisNumber'))
    }

    enterpickfullcontainer(container){
      cy.get('#mat-chip-list-input-0').type(container)
        //cy.click('body')
    }

    clickfirstnext(){
        //cy.wait(3000)
        cy.get('#cdk-step-content-0-0 > app-step1 > div.footerDiv > button.mat-focus-indicator.text-next.mat-button.mat-stroked-button.mat-button-base').click({force:true})
    }
    clicksecondnext(){
        cy.get('app-step2.ng-star-inserted > .footerDivA > :nth-child(2)').click()
    }

    enterpin(pin){
        cy.get('#mat-input-7').type(pin)
    }

    clicksubmit(){
        cy.get('app-step3.ng-star-inserted > .footerDivA > .submit-full').click()

    }
}
