/* eslint-disable cypress/no-unnecessary-waiting */
/// <reference types= "cypress" />

let advanceSearchDd = 'span#divSearchButtons'
let quickSearchIcon = 'button[ng-click="quickSearchFilter()"]'
let dropdownFilters = 'select.filterinputStyle'
let filterInputTxb =
    '#FRdivFilterPart2Intdiv1 div:nth-child(3) div div div:nth-child(2) input.ng-valid[ng-model="con.vLow"]'
let submitAdvanceSearchBtn = 'button[ng-click="okSearch()"]'
let searchDropdownLb = 'div.grid-headerNew #labelsearch'
let ticketNumberLb = '#divFilterPart2 div:nth-child(2) div span'
let moveStatusAllDd =
    'isteven-multi-select span button[ng-disabled="disable-button"]'
let searchSelectionTxb =
    'isteven-multi-select span button[ng-disabled="disable-button"] + div.show div div input.inputFilter'
let moveStatusSelection =
    'div.checkboxLayer.show div.checkBoxContainer div.multiSelectItem input + span'
let searchBar = 'div#SearchId'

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

    displayToolBoxSearch() {
        cy.get(searchBar).then((item) => {
            if (item.hasClass('ng-hide')) {
                cy.get(searchDropdownLb).click()
            }
        })
    }

    /**
     * Click on the Dropdown for Advance Search
     *
     * @example
     *    AdvanceSearch.openAdvanceSearch()
     */

    openAdvanceSearch() {
        cy.get(advanceSearchDd).click()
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
     * Type the Container number stored in Cypress.env
     *
     * @example
     *    AdvanceSearch.enterContainerNumber()
     *
     */

    enterContainerNumber() {
        cy.get(filterInputTxb)
            .eq(3)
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
     * Submit the Advance Search
     *
     * @example
     *    AdvanceSearch.submitAdvanceSearch()
     *
     */

    submitAdvanceSearch() {
        cy.get(submitAdvanceSearchBtn).click()
    }

    /**
     * Submit the Quick Search
     *
     * @example
     *    AdvanceSearch.submitQuickSearch()
     *
     */

    submitQuickSearch() {
        cy.get(quickSearchIcon).click()
    }
}
