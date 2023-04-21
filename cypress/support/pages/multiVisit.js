/* eslint-disable cypress/no-unnecessary-waiting */
import { CommonFunctions } from '../common/common-functions'
import { AddVisit } from '../pages/addVisit'

const addVisit = new AddVisit()

let terminalTab =
    "select[ng-change='GetAddMovesDetails(AddMovesDialog.ActiveTerminal)']"
let movesTab =
    "li[ng-repeat='apptdetails in AddMovesDialog.TerminalInfo.MoveTypeList']"
let companySelection =
    "select[ng-change='GetTerminalsByCompany(AddMovesDialog.AssociatedCompany)']"
let refType = "[title='Reference Type']"
let browseFile = 'input[file-model=myFile'
let maxItemCount = "div input[ng-model='Maxitems"
let submitBtn = 'div button[ng-click="uploadFile'
let saveAll = '#btnSaveAll'
let saveSelected = '#btnSaveSelected'
let save = ".pull-right [ng-click='CreateUpdateVisit(false,$index) ']"
let refNbrFld = "textarea[ng-model='BookingNumbers"
let cntrNbrFld = "textarea[ng-model='ContainerNumber"
let addMovesTab = '#btnAddMoves'
let saveMsg = 'ul[title=Messages]'
let moreBtn = '#genMsg span[title=More]'
let refTypeFld = '#tab'
let refTypeValue = 'string:BKG'

let commonFunctions = new CommonFunctions()

const txt_filepath = 'cypress/fixtures/'
const json_data = 'cypress/fixtures/jsonData.json'

export class MultiVisit extends CommonFunctions {
    /**
     * Select Trucking Company
     *
     * @example
     *    MultiVisit.selectTruckingCompany('hoatram2')
     */

    selectTruckingCompany(truckingCompany) {
        cy.get(companySelection).select(truckingCompany)
    }

    /**
     * Select a terminal
     *
     * @example
     *    MultiVisit.selectTerminal('ETSLAX')
     *    The selected terminal will be ETSLAX
     */

    selectTerminal(terminalName) {
        cy.get(terminalTab).select('string:' + terminalName)
        cy.wait(5000)
        commonFunctions.loadingConfirmation()
        cy.get(terminalTab).should('have.value', 'string:' + terminalName)
    }

    /**
     * Select Single Drop Move and remove Pick move
     *
     * @example
     *    MultiVisit.selectSingleDropMove()
     *
     */

    selectMove(moveType) {
        cy.get(movesTab).contains(moveType).click()
    }

    /**
     * Select Ref Type drop down
     *
     * @example
     *    multiVisit.selectRefType('ID')
     *
     */

    selectRefType(drayMove) {
        cy.get(refTypeFld + drayMove + ' ' + refType).then((refFld) => {
            if (refFld.is(':visible')) {
                cy.get(refTypeFld + drayMove + ' ' + refType).select(
                    refTypeValue
                )
            } else {
                cy.log('there is no ref fild')
            }
        })
    }

    /**
     * Enter more than 1 reference numbers in multi visit screen
     *
     * @example
     *     multiVisit.enterBookingnums('XD')
     *
     */

    enterBookingNums(typeOfMove) {
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                bookingNumbers = bookingNumbers + json.reference[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.reference[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

    /**
     * Enter more than 1 random container numbers in multi visit screen
     *
     * @example
     *      multiVisit.enterrandomContainernums('MD')
     *
     */

    enterRandomContainerNums(typeOfMove) {
        for (var i = 0; i < 2; i++) {
            let container = addVisit.randomContainer()
            Cypress.env('container', container)
            cy.get(cntrNbrFld + typeOfMove + "']")
                .as('container')
                .type(Cypress.env('container'))
                .type(',')
        }
    }

    /**
     * Enter more than 1 container numbers in multi visit screen
     *
     * @example
     *      multiVisit.enterContainernums('IP')
     *
     */

    enterContainerNums(typeOfMove) {
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.container[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.container[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }

    /**
     * Select File
     *
     * @example
     *    multiVisit.selectFileInput('IP', 'ExcelData_cntr.txt')
     *
     */

    selectFileInput(typeOfMove, FileName, typeOfData) {
        let pathToFile = txt_filepath + FileName
        let containerConcatenate = ''
        cy.readFile(pathToFile).then((txt) => {
            const information = txt.split('\n')
            containerConcatenate = information[1] + ',' + information[2]
            Cypress.env(typeOfData, containerConcatenate)
            return
        })
        cy.get(browseFile + typeOfMove + ']').selectFile(pathToFile)
    }

    /**
     * Select Max number of bookings
     *
     * @example
     *    multiVisit.selectMaxItems('XD')
     *
     */

    selectMaxItems(typeOfMove) {
        cy.get(maxItemCount + typeOfMove + "']")
            .clear()
            .type(1)
    }

    /**
     * Click Submit to save the move
     *
     * @example
     *     multiVisit.selectsubmit('XD')
     *
     */

    selectSubmit(typeOfMove) {
        cy.get(submitBtn + "('" + typeOfMove + "')" + '"]').click()
    }

    /**
     * Click Saveall to save create all moves
     *
     * @example
     *      multiVisit.selectSaveAll()
     *
     */

    selectSaveAll() {
        cy.get(saveAll).click()
        cy.wait(5000)
    }

    /**
     * Click SaveSelected to save selected moves
     *
     * @example
     *      multiVisit.selectSaveSelected()
     *
     */

    selectSaveSelected() {
        cy.get(saveSelected).click()
    }

    /**
     * Click Save to create move
     *
     * @example
     *      multiVisit.selectSave()
     *
     */

    selectSave() {
        cy.get(save).click()
    }

    /**
     * Validate save message after creation of moves
     *
     * @example
     *    addVisit.validatesaveMessage()
     *
     */

    selectSaveMessage() {
        cy.get(moreBtn).click()
        cy.get(saveMsg)
            .invoke('text')
            .then((msg) => {
                expect(msg).to.have.text('1 Visit created successfully.')
            })
    }

    /**
     * select Add moves
     *
     * @example
     *    addVisit.selectAddMoves()
     *
     */

    selectAddMoves() {
        cy.get(addMovesTab).click()
    }
}
