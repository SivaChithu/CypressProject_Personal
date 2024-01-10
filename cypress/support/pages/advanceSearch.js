/* eslint-disable cypress/no-unnecessary-waiting */
/// <reference types= "cypress" />

let viewsDropDown =
    '.mat-menu-trigger > .mat-button-wrapper > .mat-tooltip-trigger'
let listOfViews = '.saved-views-btn-menu >.white-space-pre'
let openSearchBarMenu =
    'button.save-custom-view-icon-btn mat-icon[aria-label="save"]'
let quickSearchIcon = 'input[placeholder="Search"]'
let dropdownFilters = 'select.filterinputStyle'
let containerInputTxb = '#mat-input-6'
//let containerInputTxb1= '#mat-input-14'
let referenceInputTxb = '#mat-input-7'
//let RefreshBtn = 'button.mat-tooltip-trigger:nth-child(1) > span:nth-child(1) > mat-icon:nth-child(1)'
let filterInputTxb =
    '#FRdivFilterPart2Intdiv1 div:nth-child(3) div div div:nth-child(2) input.ng-valid[ng-model="con.vLow"]'
let applyAdvanceSearchBtn = '.btn-submit > span:nth-child(1)'
let customizeViewBtn =
    'button.mat-button-base.view-btn mat-icon[aria-label="filter options"]'
let ticketNumberLb = 'input[data-placeholder="Ticket"]' //#divFilterPart2 div:nth-child(2) div span
let moveStatusAllDd =
    'isteven-multi-select span button[ng-disabled="disable-button"]'
let searchSelectionTxb =
    'isteven-multi-select span button[ng-disabled="disable-button"] + div.show div div input.inputFilter'
let moveStatusSelection =
    'div.checkboxLayer.show div.checkBoxContainer div.multiSelectItem input + span'
let customizeViewBar =
    '#my-appointments > mat-card-content > div.d-flex.ng-star-inserted > div.custom-view2.list-optionsbox > div'
let clickApptStatus = 'div.ng-star-inserted:nth-child(6)'
//let apptStatusSelection = '#mat-select-102-panel'
//let checkAllApptStatus = '.mat-select-panel .mat-checkbox-inner-container'
//let apptStatusCheckBox = '.mat-option-text'
//let apptStatus = '.mat-select-multiple .mat-select-value-text'
let sortByDropDown = '.list-optionsbox .view-sort-overflowspan'
let sortByOptions = '.mat-menu-panel button'
let sortOrderBtn = '.save-custom-view-icon-btn .mat-warn'
let FromDate = 'input[mem="fc-busn-dt-from"]'
let ToDate = 'input[mem="fc-busn-dt-to"]'
let openCalendar = 'button[aria-label="Open calendar"]'
let previousMonth = 'button.mat-calendar-previous-button'
let fromDateSelection = 'tr td .mat-calendar-body-cell-content'
let toDateSelection = 'div.mat-calendar-body-today'
let enterViewName = 'input[data-placeholder="View Name"]'
let submitBtn = '.btn-submit'

let selectView = '.mat-menu-panel .mat-menu-content'
let deleteViewIcon = 'mat-icon[aria-label="delete"]'
let deleteViewMsg = '.confirmmessage.warn-message'
let viewSelection = '.mat-tooltip-trigger.overflowspan.white-space-pre'
let viewName = ''
let customizeViewComboBox = 'div.filterclass .mat-select-empty span'
let chooseOption = '.mat-select-panel-wrap div .mat-option .mat-option-text'
let searchResult = 'body .search-results-grid' //'body .search-results-grid .mat-row' //'body .search-results-grid' //'.search-results .mat-table .mat-row'
let terminalResult = 'td.mat-column-terminal div div span'
let moveResult = '.search-results .mat-table .mat-row .move-type'
let isoResult = '.search-results .mat-table .mat-row .iso'
//let eqSzResult='.search-results .mat-table .mat-row .mat-column-equip_sz_typ'
let cInResult = '.search-results .mat-table .mat-row .mat-column-checked_in'
let fieldTruckPlate = 'div.filterclass input[data-placeholder="Truck Plate"]'
let fieldLine = 'div.filterclass input[data-placeholder="Line"]'
let tpResult = '.mat-row .table-card-data div span'
let lineResult =
    '.search-results .mat-table .mat-row .mat-column-shippling_line'

let date = new Date()
const todayDate = date.getDate()
const month = date.getMonth() + 1
const year = date.getFullYear()
const hour = date.getHours()
const minutes = date.getMinutes()
const dataPath = 'cypress/fixtures/dataCreated.json'

export class AdvanceSearch {
    /**
     * Displays the tool set for Searching
     *
     * @example
     *    AdvanceSearch.displayToolBoxSearch()
     *    Validates if the search bar is displayed already
     *    before performing the action
     */

    selectDefaultView(view) {
        cy.get(viewsDropDown).click()
        cy.get(listOfViews).then((viewName) => {
            cy.wrap(viewName).contains(view).click()
            //  cy.wait(5000)
        })
    }

    saveCustomizeView() {
        cy.get(openSearchBarMenu).click()
        cy.get(customizeViewBar).should('be.visible')
    }
    /**
     * Click on the customize view button for Advance Search in my appointments
     *
     * @example
     *    AdvanceSearch.openCustomizeView()
     */

    openCustomizeView() {
        cy.get(customizeViewBtn).click()
        cy.wait(6000)
    }

    /**
     * Select the Filter to search the Tickets
     *
     * @example
     *    AdvanceSearch.selectTicketDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectTicketDropdown(value) {
        // cy.get(ticketNumberLb).parent().next().find('select').select(value)
        cy.get(ticketNumberLb).find('select').select(value)
    }

    /**
     * Select the Filter to search the Containers
     *
     * @example
     *    AdvanceSearch.selectContainerDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectContainerDropdown(value) {
        cy.get(dropdownFilters).eq(9).select(value)
    }

    /**
     * Select the Filter to search by Move status
     *
     * @example
     *    AdvanceSearch.selectMoveStatusDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectMoveStatusDropdown(value) {
        cy.get(dropdownFilters).eq(4).select(value)
    }

    /**
     * Select the Filter to search by Move type
     *
     * @example
     *    AdvanceSearch.selectMoveTypeDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectMoveTypeDropdown(value) {
        cy.get(dropdownFilters).eq(3).select(value)
    }

    /**
     * Select the Status to search by Move status
     *
     * @example
     *    AdvanceSearch.selectMoveStatusValue('CONFIRMED')
     *    It selects the status to search such as ‘REBOOK’, ‘CONFIRMED’,.. etc.
     */

    selectMoveStatusValue(value) {
        cy.get(moveStatusAllDd)
            .eq(3)
            .click({ force: true })
            .then(() => {
                cy.get(searchSelectionTxb)
                    .type(value)
                    .then(() => {
                        cy.get(moveStatusSelection)
                            .contains(value)
                            .click({ force: true })
                    })
            })
    }

    /**
     * Select the Status to search by Move type
     *
     * @example
     *    AdvanceSearch.selectMoveTypeValue('DROP BARE CHASSIS')
     *    It selects the status to search such as ‘DROP EXPORT’, ‘PICK IMPORT’,.. etc.
     */

    selectMoveTypeValue(value) {
        cy.get(moveStatusAllDd)
            .eq(2)
            .click({ force: true })
            .then(() => {
                cy.get(searchSelectionTxb)
                    .type(value)
                    .then(() => {
                        cy.get(moveStatusSelection)
                            .contains(value)
                            .click({ force: true })
                    })
            })
    }

    /**
     * Select the Filter to search the Bookings
     *
     * @example
     *    AdvanceSearch.selectBookingDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectBookingDropdown(value) {
        cy.get(dropdownFilters).eq(10).select(value)
    }

    /**
     * Type the Ticket number stored in Cypress.env
     *
     * @example
     *    AdvanceSearch.enterTicketNumber()
     *
     */

    enterTicketNumber() {
        cy.get(filterInputTxb)
            .eq(1)
            .clear({ force: true })
            .type(Cypress.env('ticket'))
    }

    /**
     * Type the Container number stored in Cypress.env in customize view container field in my appointments
     *
     * @example
     *    AdvanceSearch.enterContainerNumberInCustomizeView()
     *
     */

    enterContainerNumberInCustomizeView() {
        cy.get(containerInputTxb)
            .clear({ force: true })
            .type(Cypress.env('container'))
    }

    /**
     * Clear the Data set in the textboxes of Advance Search
     *
     * @example
     *    AdvanceSearch.clearAdvanceSearch()
     *
     */

    clearAdvanceSearch() {
        cy.get(filterInputTxb).clear({ force: true, multiple: true })
    }

    /**
     * Type the Booking number stored in Cypress.env
     *
     * @example
     *    AdvanceSearch.enterBookingNumber()
     *
     */

    enterBookingNumber() {
        cy.readFile(dataPath).then((data) => {
            cy.get(filterInputTxb)
                .eq(4)
                .clear({ force: true })
                .type(data.reference || Cypress.env('bookingNumber'))
        })
    }

    /**
     * To click on apply button in customize view in my appointments
     *
     * @example
     *    AdvanceSearch.applyAdvanceSearch()
     *
     */

    applyAdvanceSearch() {
        cy.get(applyAdvanceSearchBtn).click()
        cy.wait(5000)
    }

    /**
     * Submit the Quick Search
     *
     * @example
     *    AdvanceSearch.submitQuickSearch()
     *
     */

    submitQuickSearch(option) {
        cy.get(quickSearchIcon).clear()
        cy.get(quickSearchIcon).type(option)
    }
    /**
     * to display customize view bar when due to view port size customize view bar is not displaying in my appointments
     *
     * @example
     *    AdvanceSearch.displayActionsMenu()
     *
     */
    displayActionsMenu() {
        cy.get(openSearchBarMenu).click()
        cy.get(customizeViewBar).should('be.visible')
    }
    /**
     * Select appointment status in customize view
     *
     * @example
     *    AdvanceSearch.selectApptStatusCustomizeView()
     *
     */

    selectApptStatusCustomizeView(option) {
        if (option === 'All') {
            cy.get(clickApptStatus).click()
            cy.get('#mat-select-8-panel span').contains('All').click()
            cy.get('body').click()
        } else if (option === 'CONFIRMED') {
            //  cy.wait(3000)
            cy.get(clickApptStatus).click()
            cy.get('#mat-select-8-panel span').contains('All').dblclick()
            cy.get('#mat-select-8-panel span')
                .contains('CONFIRMED')
                .click({ force: true })
            cy.get(
                '#mat-option-84 > mat-pseudo-checkbox' ||
                    '#mat-option-27 > mat-pseudo-checkbox'
            ).click({ force: true })
            cy.get('body').click()
        }
    }

    /**
     * Check All in Appt Status in customize view
     *
     * @example
     *    AdvanceSearch.selectAllApptStatus()
     *
     
    selectAllApptStatus() {
        cy.get(clickApptStatus)
            .click({ force: true })
            .then(() => {
                cy.get(checkAllApptStatus)
                    .click({ force: true })
                    .then(() => {
                        cy.get('body').click()
                    })
            })
    }*/

    /**
     * Type the Booking number stored in Cypress.env in customize view reference field in my appointments
     *
     * @example
     *    AdvanceSearch.enterreferenceNumberInCustomizeView()
     *
     */

    enterReferenceNumberInCustomizeView() {
        cy.get(referenceInputTxb)
            .clear({ force: true })
            .type(Cypress.env('bookingNumber'))
    }
    /**
     * Type the GroupCode number stored in Cypress.env in customize view reference field in my appointments
     *
     * @example
     *    AdvanceSearch.enterGroupcodeNumberInCustomizeView()
     *
     */

    enterGroupcodeNumberInCustomizeView() {
        cy.get(referenceInputTxb)
            .clear({ force: true })
            .type(Cypress.env('pickImportGroupcodeNumber'))
    }
    /**
     * Select the Sort By in my appointments page
     *
     * @example
     *    AdvanceSearch.selectSortBy()
     *
     */
    selectSortBy() {
        cy.get(sortByDropDown).click()
        cy.get(sortByOptions).then((sortOptions) => {
            cy.wrap(sortOptions).contains('Ticket#').click({ force: true })
        })
    }
    /**
     * Select the Sort Order in my appointments page
     *
     * @example
     *    AdvanceSearch.selectOrder()
     *
     */
    selectOrder() {
        cy.get(sortOrderBtn).click()
    }
    /**
     * Select the Date range in Customize view page
     *
     * @example
     *    AdvanceSearch.selectDates()
     *
     */
    selectDates() {
        cy.get(openCalendar).first().click()
        cy.get(previousMonth).dblclick()
        cy.get(fromDateSelection).first().click()
        cy.get('body').click()
        cy.get(openCalendar).last().click()
        cy.get(toDateSelection).click()
    }
    /**
     * Save a custtom view in My Appointments page
     *
     * @example
     *    AdvanceSearch.nameCustomizeView()
     *
     */
    nameCustomizeView() {
        cy.get(enterViewName)
            .clear()
            .type('view_' + todayDate + month + hour + minutes)
        cy.get('body').click()
        viewName = 'view_' + todayDate + month + hour + minutes
        Cypress.env('nameOfView', viewName)
        // alert(viewName)
        cy.get(submitBtn).click()
    }
    /**
     * Select a custom view from MyAppointments page
     *
     * @example
     *    AdvanceSearch.selectView()
     *
     */
    selectView(view) {
        cy.get(viewSelection).click()
        cy.get(selectView).contains(view).click()
        //  cy.wait(6000)
    }

    /**
     * Delete a custom view in My Appointments page
     *
     * @example
     *    AdvanceSearch.deleteCustomizeView()
     *
     */
    deleteCustomizeView() {
        cy.get(deleteViewIcon).click()
        cy.get(deleteViewMsg).should(
            'contain.text',
            'Are you sure you want to remove the selected view?'
        )
        cy.get(submitBtn).click()
    }
    /**
     * verify From,To dates in customize view page
     *
     * @example
     *    AdvanceSearch.verifyDates()
     *
     */
    verifyDates() {
        let dd = (date.getDate() < 10 ? '0' : '') + date.getDate()
        let MM = (date.getMonth() + 1 < 10 ? '0' : '') + (date.getMonth() + 1)

        let currentDate = MM + '/' + dd + '/' + year
        cy.get(FromDate).should('have.value', currentDate)
        cy.get(ToDate).should('be.empty')
        //  cy.wait(6000)
    }
    /**
     * verify From,To dates in customize view page
     *
     * @example
     *    AdvanceSearch.verifyDates()
     *
     */
    verifyDates_ddmmyyyy() {
        let dd = (date.getDate() < 10 ? '0' : '') + date.getDate()
        let MM = (date.getMonth() + 1 < 10 ? '0' : '') + (date.getMonth() + 1)

        let currentDate = dd + '/' + MM + '/' + year
        cy.get(FromDate).should('have.value', currentDate)
        cy.get(ToDate).should('be.empty')
        //  cy.wait(6000)
    }
    /**
     * Selects a terminal from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectTerminal()
     *
     */
    selectTerminal(TerminalName) {
        cy.get(customizeViewComboBox).contains('Terminal').click()
        cy.get(chooseOption).contains(TerminalName).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }
    /**
     * verify terminal selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyTerminalResult()
     *
     */
    verifyTerminalResult(TerminalName) {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected Terminal..')
            } else {
                cy.get(terminalResult).contains(TerminalName, {
                    matchCase: true,
                })
            }
        })
    }
    /**
     * Selects a truckingcompnay from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectTruckingCompany(TruckingCompany) {
()
     *
     */
    selectTruckingCompany(TruckingCompany) {
        cy.get(customizeViewComboBox).contains('Trucking Company').click()
        cy.get(chooseOption)
            .contains(TruckingCompany)
            .click()
            .then(() => {
                cy.get('body').click()
            })
        cy.wait(6000)
    }
    /**
     * verify trucking company selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyTruckingCompanyResult()
     *
     */
    verifyTruckingCompanyResult() {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected Trucking company..')
            } else {
                cy.get(searchResult).should('have.length.at.least', 1)
            }
        })
    }
    /**
     * Selects a typeofmove from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectMoveType()
     *
     */
    selectMoveType(MoveType) {
        cy.get(customizeViewComboBox).contains('Move Type').click()
        cy.get(chooseOption).contains(MoveType).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }

    /**
     * verify typeofmove selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyMoveTypeResult()
     *
     */
    verifyMoveTypeResult(TypeOfMove) {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected Move type..')
            } else {
                cy.get(moveResult).contains(TypeOfMove)
                cy.log('selected MoveType is ' + TypeOfMove)
            }
        })
    }
    /**
     * Selects a ISO from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectISO()
     *
     */
    selectISO(enterISO) {
        cy.get(customizeViewComboBox).contains('ISO').click()
        cy.get(chooseOption).contains(enterISO).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }
    /**
     * verify ISO selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyISOResult()
     *
     */
    verifyISOResult() {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected ISO..')
            } else {
                cy.get(isoResult).should('contain.text', Cypress.env('iso'))
            }
        })
    }

    /**
     * Selects a CheckedIn from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectCheckIn()
     *
     */
    selectCheckIn(cInOption) {
        cy.get(customizeViewComboBox).contains('Checked In').click()
        cy.get(chooseOption).contains(cInOption).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }
    /**
     * verify ISO selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyISOResult()
     *
     */
    verifyCheckInResult(cInOption) {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for CHECK IN option..')
            } else {
                cy.get(cInResult).should('contain.text', cInOption)
            }
        })
    }
    /**
     * Selects a typeOfVisit from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectVisitType()
     *
     */
    selectVisitType(visitType) {
        cy.get(customizeViewComboBox).contains('Single/Dual').click()
        cy.get(chooseOption).contains(visitType).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }
    /**
     * verify Visit result from serach
     *
     * @example
     *    AdvanceSearch.verifyVisitResult()
     *
     */
    verifyVisitResult() {
        cy.get(searchResult).then((visit) => {
            if (visit.find('.padding-td:nth-child(2)').is(':visible')) {
                cy.log('selected move(s) is/are DUAL')
            } else {
                cy.log('selected move(s) is/are SINGLE')
            }
        })
    }
    /**
     * Enter TruckPlate in customize view page
     *
     * @example
     *    AdvanceSearch.enterTruckPlateDetails()
     *
     */
    enterTruckPlateDetails(TrkPlt) {
        cy.get(fieldTruckPlate).type(TrkPlt)
    }
    /**
     * verify ISO selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyTruckplateResult()
     *
     */
    verifyTruckplateResult(tp) {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected TruckPlate..')
            } else {
                cy.get(tpResult).should('contain.text', tp)
            }
        })
    }
    /**
     * Enter Line in customize view page
     *
     * @example
     *    AdvanceSearch.enterLineDetails()
     *
     */
    enterLineDetails(line) {
        cy.get(fieldLine).type(line)
        // cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        //  cy.wait(6000)
    }
    /**
     * verify ISO selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyLineResult()
     *
     */
    verifyLineResult(line) {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected LINE..')
            } else {
                cy.get(lineResult).should('contain.text', line)
            }
        })
    }
    /**
     * Type the Container number stored in Cypress.env in customize view container field in my appointments
     *
     * @example
     *    AdvanceSearch.enterTicketNumberInCustomizeView()
     *
     */

    enterTicketNumberInCustomizeView() {
        cy.get(customizeViewBtn).click()
        cy.get(ticketNumberLb)
            .clear({ force: true })
            .type(Cypress.env('ticket'))
    }
    /**
     * Selects a SIZETYPE from list in customize view page
     *
     * @example
     *    AdvanceSearch.selectSIZETYPE()
     *
     */
    selectSIZETYPE(enterSIZETYPE) {
        cy.get(customizeViewComboBox).contains('ISO').click() //Equipment Sz Type
        cy.get(chooseOption).contains(enterSIZETYPE).click()
        cy.get('.cdk-overlay-transparent-backdrop').click({ force: true })
        cy.wait(6000)
    }
    /**
     * verify ISO selection result from serach
     *
     * @example
     *    AdvanceSearch.verifyISOResult()
     *
     */
    verifySIZETYPEResult() {
        cy.get(searchResult).then((result) => {
            const text = result.text()
            if (text.match('No records found.')) {
                cy.log('No result for selected SIZETYPE..')
            } else {
                cy.get(isoResult).should(
                    'contain.text',
                    Cypress.env('sizeType') //eqSzResult
                )
            }
        })
    }
    /**
     * Select the Cancel CheckBox in customize view in my appointments
     *
     * @example
     *    AdvanceSearch.selectCancelApptStatus()
     *
     */

    //Temporaray solution
    // selectCancelApptStatus() {
    //     cy.get(apptStatus)
    //         .click({ force: true })
    //         .then(() => {
    //             cy.get(apptStatusCheckBox).then((chkBox) => {
    //                 cy.wrap(chkBox)
    //                     .contains('CANCELED')
    //                     .click({ force: true })
    //                     .then(() => {
    //                         cy.get('body').click()
    //                     })
    //             })
    //         })
    // }
}
