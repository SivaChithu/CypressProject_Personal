/// <reference types= "cypress" />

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
let driverNameTxb = 'input[placeholder="Driver first name"]'
let driverLastNameTxb = 'input[placeholder="Driver last name"]'
let saveBtn = 'button[ng-click="CreateUpdateVisit(false) "]'
let saveCloseBtn = 'button[ng-click="CreateUpdateVisit(true)"]'
let popUpMessageLb = 'span[ng-bind-html="Message"]'
let popUpCheckingMessageLb = 'span[ng-bind="Message"]'
let lineTxb = 'input[title="Shipping Line"]'
let isoTxb = 'input[title="ISO Container Type"]'
let pinTxb = 'input[title="Pin Number"]'
let closeAlertBtn = 'button[ng-click="close()"]'
let closeCheckingAlertBtn = 'button[ng-click="CreateUpdateVisitCI();"]'

export class AddVisit {
    /**
     * Click on Add visit button
     *
     * @example
     *    AddVisit.clickAddVisit()
     */

    clickAddVisit() {
        cy.readFile('cypress/fixtures/dataCreated.json').then((obj) => {
            obj.ticketNumber = ''
            cy.writeFile('cypress/fixtures/dataCreated.json', obj)
        })
        cy.get(addVisitBtn).click()
    }

    /**
     * Select a terminal
     *
     * @example
     *    AddVisit.selectTerminal('ETSLAX')
     *    // The selected terminal will be ETSLAX
     */

    selectTerminal(terminalName) {
        cy.get(terminalBoxSelector).select('string:' + terminalName)
    }

    /**
     * Type the container number
     *
     * @example
     *    AddVisit.typeContainerNumber('AAAA3425616')
     *    // We will type the container number ‘AAAA3425616’
     */

    typeContainerNumber(containerNumber) {
        cy.get(testFieldSelector).first().type(containerNumber)
    }

    /**
     * Select the first available slot appointment
     *
     * @example
     *    AddVisit.selectSlotAppointment()
     *    // This will select the first slot appointmen available
     */

    selectSlotAppointment(index) {
        cy.get(slotAppointmentSelector).select(index)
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
     * Returns a random container number in the correct format
     * 4 Characters and 7 numbers
     *
     * @example
     *    addVisit.randomContainer()
     *
     */

    randomContainer() {
        let iso = ''
        let number = ''
        let isoCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        let numberCharacters = '0123456789'
        let isoCharactersLength = isoCharacters.length
        let numberCharactersLength = numberCharacters.length
        for (let i = 0; i < 4; i++) {
            iso += isoCharacters.charAt(
                Math.floor(Math.random() * isoCharactersLength)
            )
        }

        for (let j = 0; j < 7; j++) {
            number += numberCharacters.charAt(
                Math.floor(Math.random() * numberCharactersLength)
            )
        }
        return iso + number
    }

    /**
     * Type a random container in the textbox for Unit
     *
     * @example
     *    addVisit.enterRandomContainer()
     *
     */

    enterRandomContainer() {
        let container = this.randomContainer()
        cy.get(containerTxb).first().type(container)
    }

    /**
     * Type the container number in the textbox for Unit
     *
     * @example
     *    addVisit.enterContainer('RNDM9874685')
     *
     */

    enterContainer(containerNumber) {
        cy.get(containerTxb).first().type(containerNumber)
    }

    /**
     * Introduce a Shipping Line
     *
     * @example
     *    addVisit.enterLine('ONEY')
     *
     */

    enterLine(lineName) {
        cy.get(lineTxb)
            .as('textbox')
            .first()
            .type(lineName)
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

    enterISO(isoType) {
        cy.get(isoTxb).first().type(isoType)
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
     * Type the Driver details based on the fixture file
     *
     * @example
     *    addVisit.enterDriverDetails()
     *
     */

    enterDriverDetails() {
        cy.fixture('driver').then((driver) => {
            cy.get(plateTxb).type(driver.Plate)
            cy.get(driverNameTxb).type(driver.DriverName)
            cy.get(driverLastNameTxb).type(driver.DriverLastName)
        })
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
     * Option 0: Save new ticket Number
     * Option 1: Validate the Same ticket Number
     * Option 2: Validate updated ticket Number
     */

    saveAndCloseVisit(option) {
        cy.get(saveCloseBtn).click()
        cy.get(popUpCheckingMessageLb)
            .should('have.text', 'This visit will automatically checkin.')
            .then(() => {
                cy.get(closeCheckingAlertBtn).click()
            })

        cy.get(popUpMessageLb)
            .should(
                'contain.text',
                'has been created awaiting terminal approval. Please check ticket status before arriving at the gate'
            )
            .then((text) => {
                let aux = text.text()

                let ticket = aux.substring(6, 23)

                cy.readFile('cypress/fixtures/dataCreated.json').then((obj) => {
                    if (option == 1) {
                        expect(
                            obj.ticketNumber,
                            'SAME TICKET NUMBER ON RESCHEDULE'
                        ).to.equal(ticket)
                    } else if (option == 2) {
                        expect(
                            obj.ticketNumber,
                            'DIFERENT TICKET NUMBER ON RESCHEDULE'
                        ).to.not.equal(ticket)
                    }
                    obj.ticketNumber = ticket
                    cy.writeFile('cypress/fixtures/dataCreated.json', obj).then(
                        () => {
                            cy.log('Ticket Number: ' + ticket)
                        }
                    )
                })

                cy.get(closeAlertBtn).last().click()
            })
    }
}
