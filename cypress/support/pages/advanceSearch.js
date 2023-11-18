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
let referenceInputTxb = '#mat-input-7'
//let RefreshBtn = 'button.mat-tooltip-trigger:nth-child(1) > span:nth-child(1) > mat-icon:nth-child(1)'
let filterInputTxb =
    '#FRdivFilterPart2Intdiv1 div:nth-child(3) div div div:nth-child(2) input.ng-valid[ng-model="con.vLow"]'
let applyAdvanceSearchBtn = '.btn-submit > span:nth-child(1)'
let customizeViewBtn =
    'button.mat-button-base.view-btn mat-icon[aria-label="filter options"]'
let ticketNumberLb = '#divFilterPart2 div:nth-child(2) div span'
let moveStatusAllDd =
    'isteven-multi-select span button[ng-disabled="disable-button"]'
let searchSelectionTxb =
    'isteven-multi-select span button[ng-disabled="disable-button"] + div.show div div input.inputFilter'
let moveStatusSelection =
    'div.checkboxLayer.show div.checkBoxContainer div.multiSelectItem input + span'
let customizeViewBar =
    '#my-appointments > mat-card-content > div.d-flex.ng-star-inserted > div.custom-view2.list-optionsbox > div'
let clickApptStatus = '#mat-select-value-9 > span:nth-child(1) > span'
let apptStatusSelection = '#mat-select-102-panel'
let checkAllApptStatus = '.mat-select-panel .mat-checkbox-inner-container'
//let apptStatusCheckBox = '.mat-option-text'
//let apptStatus = '.mat-select-multiple .mat-select-value-text'
let sortByDropDown = '.list-optionsbox .view-sort-overflowspan'
let sortByOptions = '.mat-menu-panel button'
let sortOrderBtn = '.save-custom-view-icon-btn .mat-warn'
//let enterFromDate = 'input[mem="fc-busn-dt-from"]'
//let enterToDate = 'input[mem="fc-busn-dt-to"]'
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
            cy.wait(5000)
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
    }

    /**
     * Select the Filter to search the Tickets
     *
     * @example
     *    AdvanceSearch.selectTicketDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectTicketDropdown(value) {
        cy.get(ticketNumberLb).parent().next().find('select').select(value)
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
    }

    /**
     * Submit the Quick Search
     *
     * @example
     *    AdvanceSearch.submitQuickSearch()
     *
     */

    submitQuickSearch(option) {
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

    selectApptStatusCustomizeView(value) {
        cy.get(clickApptStatus)
            .click({ force: true })
            .then(() => {
                cy.get(apptStatusSelection)
                    .next()
                    .contains(value)
                    .click({ force: true })
            })
    }

    /**
     * Check All in Appt Status in customize view
     *
     * @example
     *    AdvanceSearch.selectAllApptStatus()
     *
     */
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
    }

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
        let date = new Date()
        const todayDate = date.getDate()
        const month = date.getMonth()
        const hour = date.getHours()
        const minutes = date.getMinutes()

        cy.get(enterViewName)
            .clear()
            .type('view_' + todayDate + (month + 1) + hour + minutes)
        cy.get('body').click()
        viewName = 'view_' + todayDate + (month + 1) + hour + minutes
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
        cy.wait(6000)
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
