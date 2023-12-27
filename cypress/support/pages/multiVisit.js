/* eslint-disable cypress/no-unnecessary-waiting */
import { CommonFunctions } from '../common/common-functions'
import { AddVisit } from '../pages/addVisit'


let commonFunctions = new CommonFunctions()
const addVisit = new AddVisit()


let multiVisitBtn = 'span[class="mat-button-wrapper"]'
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
let textArea =
    'div.tab-pane.panel.active[ng-class^="{active : AddMovesDialog.ActiveTab ==="] div'
let maxItemsDd =
    'div.tab-pane.panel.active[ng-class^="{active : AddMovesDialog.ActiveTab ==="]  input[ng-model^="Maxitems"]'
let submitGWBtn =
    'div.tab-pane.panel.active[ng-class^="{active : AddMovesDialog.ActiveTab ==="] button[ng-click^="uploadFile"]'
let massEditMessage = 'span.MsggenMsgIntsp1:nth-child(1)'
let selectMassEditMessagePlusSign = '#MsggenMsgIntsp2'
let massEditMessageActual = 'span.savedvisitcolor'
//let sizeTypeDd = 'select[title="Equipment Size/Type"]'
const txt_filepath = 'cypress/fixtures/'
const json_data = 'cypress/fixtures/jsonData.json'
let massEditPlatField = '> div:nth-child(5) > div:nth-child(1) > div:nth-child(2) > input'
let newSlotAppointmentSelector = "select[title='Slot']"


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

enterBookingNums(typeOfMove, ref) {
  if(ref === 'ETSOAKXD'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceExportEtsoak[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceExportEtsoak[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

    else if(ref === 'ETSOAKMP'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceEmptyEtsoak[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceEmptyEtsoak[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }
    else if(ref === 'PCTMP'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceEmptyPct[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceEmptyPct[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }
    else if(ref === 'PCTXD'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceExportPct[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceExportPct[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

    else if(ref === 'GBCDFED'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceDropEmptyGBCDF[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceDropEmptyGBCDF[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }
    else if(ref === 'GBCDFEP'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referencePickEmptyGBCDF[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referencePickEmptyGBCDF[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

    else if(ref === 'GBCDFOD'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referenceDropLoadGBCDF[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referenceDropLoadGBCDF[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

    else if(ref === 'GBCDFOP'){
        let bookingNumbers = ''
        cy.readFile(json_data).then((json) => {
           
            for (var j = 0; j < 2; j++) {
               
                bookingNumbers =bookingNumbers + json.referencePickLoadGBCDF[j] + ','
                cy.get(refNbrFld + typeOfMove + "']")
                    .type(json.referencePickLoadGBCDF[j])
                    .type(',')
            }
            Cypress.env('bookingNumber', bookingNumbers)
            return
        })
    }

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
     * Enter test dada in Multi-Visit text area.
     * Please refer to the hoat-GBCDF json for the correct
     * Move Type and Data Type
     *
     * @argument {String} Move type
     * @argument {String} Data type
     *
     * @example
     *      multiVisit.enterTestData('dropEmptyMultiVisit','references')
     *
     */

    enterTestData(moveType, dataType) {
        let data = Object.values(Cypress.env(moveType))
        // [[DROE5824115, REFE5226931], [CONT5824115, JVCN5226931]
        let selector = ''
        cy.get(textArea)
            .then((item) => {
                if (item.hasClass('active')) {
                    selector = `${textArea}.active textarea`
                } else {
                    selector = `${textArea} textarea`
                }
            })
            .then(() => {
                let index
                if (dataType == 'references') {
                    index = 0
                } else if (dataType == 'containers') {
                    index = 1
                }
                for (let i = 0; i < data[index].length; i++) {
                    cy.get(selector).type(data[index][i]).type(',')
                }
            })
    }

    /**
     * Enter the amount of items in the references
     * of hoat-GBCDF json according to the Move Type
     *
     * @argument {String} Move type
     * @example
     *      multiVisit.selectMaxNumberItems('dropEmptyMultiVisit')
     *
     */
    selectMaxNumberItems(moveType) {
        let data = Object.values(Cypress.env(moveType))
        cy.get(maxItemsDd).clear().type(data[0].length)
    }

    /**
     * Submit the form
     *
     * @example
     *      multiVisit.clickSubmit()
     *
     */
    submitForm() {
        cy.get(submitGWBtn).should('be.enabled').click()
    }
    /**
     * Enter more than 1 container numbers in multi visit screen
     *
     * @example
     *      multiVisit.enterContainernums('IP')
     *
     */

    enterContainerNums(typeOfMove, ref) {
        if(ref === 'ETSOAKIP'){
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.containerImportEtsoak[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.containerImportEtsoak[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }
    else if(ref === 'PCTIP'){
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.containerImportPct[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.containerImportPct[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }
    else if(ref === 'TRPOAKIP'){
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.containerImportTRPOAK[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.containerImportTRPOAK[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }
    else if(ref === 'TRPOAKMD'){
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.containerEmptyTRPOAK[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.containerEmptyTRPOAK[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }
    else if(ref === 'GBCDFOP'){
        let containerConcatenate = ''
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
                containerConcatenate =
                    containerConcatenate + json.containerPickLoadGBCDF[j] + ','
                cy.get(cntrNbrFld + typeOfMove + "']")
                    .type(json.containerPickLoadGBCDF[j])
                    .type(',')
            }
            Cypress.env('container', containerConcatenate)
            return
        })
    }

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
     *    multiVisit.validatesaveMessage()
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
     *    multiVisit.selectAddMoves()
     *
     */

    selectAddMoves() {
        cy.get(addMovesTab).click()
    }
   /**
     * Click on multi visit button in my appointments screen
     *
     * @example
     *    multiVisit.clickMultiVisit()
     *
     */
    clickMultiVisit(){
        cy.get(multiVisitBtn).contains('Multi Visit').click({force:true})
    }


   /**
     * In Mass edit enter different plate for each move for N4 terminal
     *
     * @example
     *    multiVisit.enterPlateN4()
     *
     */

        enterPlateNumMassEditScreen(thing) {
            let n = 2
            for (var i = 0; i < n; i++) {
                cy.get(`#view${i}${massEditPlatField}`).type(thing + i)
            }
            return
        }
   /**
     * In Mass edit to verify the confirmation message text after created the appointments
     *
     * @example
     *    multiVisit.verifyMassEditMessage()
     *
     */

        verifyMassEditMessage() {
            cy.wait(5000)
            let n = 2
            for (var i = 0; i < n; i++) {
                cy.get(massEditMessage)
                    .should('have.text', '1 Message(s)')
                    .then(() => {
                        cy.get(selectMassEditMessagePlusSign).click()
                        cy.get(massEditMessageActual).should(
                            'have.text',
                            n +
                                ' ' +
                                'out of' +
                                ' ' +
                                n +
                                ' ' +
                                'Visit(s) created successfully.'
                        )
                    })
            }
        }

        enterShippingLineMassEditN4(){
            cy.readFile(json_data).then((json) => {
                for (var j = 0; j < 2; j++) {
            cy.get('input[title="Shipping Line"]').eq([j]).type(json.shippingLineMDTrpoak[j])
        }})
            }


            enterIsoMassEditN4(){
                cy.readFile(json_data).then((json) => {
                    for (var j = 0; j < 2; j++) {
                cy.get('input[title="ISO Container Type"]').eq([j]).type(json.isoMDTrpoak[j])
            }})
                }


            selectSizeTypeMassEditN4(){
                    cy.readFile(json_data).then((json) => {
                        for (var j = 0; j < 2; j++) {
                           
                    cy.get('select[title="SzTpHt"]').eq([j]).select(json.sizeTypeMDTrpoak[j])
                    cy.wait(5000)
                }})
                    }


            selectNewSlotAppointment(){
                        cy.readFile(json_data).then(() => {
                            for (var j = 0; j < 2; j++) {
                               
                                cy.get(newSlotAppointmentSelector).eq([j]).should('be.visible').select(2)
                        cy.wait(10000)
                    }})
                        }

               /**
     * In Mass edit enter different container for each move for GBCDF terminal
     *
     * @example
     *    multiVisit.enterPlateN4()
     *
     */

        enterContainerNumMassEditScreenGW(thing) {

            if(thing==='GBCDFED'){
            cy.readFile(json_data).then((json) => {
                for (var j = 0; j < 2; j++) {
            cy.get('input[placeholder="Unit #"]').eq([0]).type(json.containerDropEmptyGBCDF[1])
            cy.wait(5000)
            cy.get('input[placeholder="Unit #"]').eq([1]).type(json.containerDropEmptyGBCDF[0])
        }})
            return
        }

      else if(thing==='GBCDFEP'){
            cy.readFile(json_data).then((json) => {
                for (var j = 0; j < 2; j++) {
            cy.get('input[placeholder="Unit #"]').eq(0).type(json.containerDropEmptyGBCDF[1])
            cy.wait(5000)
            cy.get('input[placeholder="Unit #"]').eq(1).type(json.containerDropEmptyGBCDF[0])
          
        }})
            return
        }

        else if(thing==='GBCDFOD'){
            cy.readFile(json_data).then((json) => {
                for (var j = 0; j < 1; j++) {
            cy.get('input[placeholder="Unit #"]').eq(0).type(json.containerDropLoadGBCDF[1])
            cy.wait(5000)
            cy.get('input[placeholder="Unit #"]').eq(1).type(json.containerDropLoadGBCDF[0])
          
        }})
            return
        }
        else if(thing==='GBCDFOP'){
            cy.readFile(json_data).then((json) => {
                for (var j = 0; j < 1; j++) {
                    cy.get('input[placeholder="Unit #"]').eq(0).type(json.containerPickLoadGBCDF[1])
                    cy.wait(5000)
                    cy.get('input[placeholder="Unit #"]').eq(1).type(json.containerPickLoadGBCDF[0])
          
        }})
            return
        }
    
    
    }

    selectSizeTypeMassEditGW(){
        cy.readFile(json_data).then((json) => {
            for (var j = 0; j < 2; j++) {
               
        cy.get('select[title="Equipment Size/Type"]').eq([j]).select(json.sizeType_GBCDF[j])
        cy.wait(5000)
    }})
        }

        enterBookingNumMassEditScreenGW() {
           
                cy.readFile(json_data).then((json) => {
                    for (var j = 0; j < 1; j++) {
                        cy.get("input[placeholder='Reference #']").eq(1).type(json.referencePickLoadGBCDF[0])
                        cy.get('body').click()
                        cy.wait(7000)
                        cy.get("input[placeholder='Reference #']").eq(0).type(json.referencePickLoadGBCDF[1])
                        cy.get('body').click()
            }})
                return
            
}
}
    