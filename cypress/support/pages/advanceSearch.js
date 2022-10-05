/// <reference types= "cypress" />

let advanceSearchDd = 'span#divSearchButtons'
let dropdownFilters = 'select.filterinputStyle'
let filterInputTxb =
    '#FRdivFilterPart2Intdiv1 div:nth-child(3) div div div:nth-child(2) input.ng-valid[ng-model="con.vLow"]'
let submitAdvanceSearchBtn = 'button[ng-click="okSearch()"]'
let searchDropdownLb = 'div.grid-headerNew #labelsearch'

export class AdvanceSearch {
    /**
     * Displays the tool set for Searching
     *
     * @example
     *    AdvanceSearch.displayToolBoxSearch()
     */

    displayToolBoxSearch() {
        cy.get(searchDropdownLb).click()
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
     * Select the Filter to search the Ticket data
     *
     * @example
     *    VisitsView.selectTicketDropdown('Equal')
     *    It sets the dropdowns to be ‘Equal’, ‘StartsWith’,.. etc.
     */

    selectTicketDropdown(value) {
        cy.get(dropdownFilters).eq(8).select(value)
    }

    /**
     * Type the Ticket number stored in dataCreated.json
     *
     * @example
     *    VisitsView.enterTicketNumber()
     *
     */

    enterTicketNumber() {
        cy.readFile('cypress/fixtures/dataCreated.json').then((obj) => {
            cy.get(filterInputTxb)
                .eq(1)
                .clear({ force: true })
                .type(obj.ticketNumber)
        })
    }

    /**
     * Submit the Advance Search
     *
     * @example
     *    VisitsView.submitAdvanceSearch()
     *
     */

    submitAdvanceSearch() {
        cy.get(submitAdvanceSearchBtn).click()
    }
}
