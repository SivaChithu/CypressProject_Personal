/* eslint-disable cypress/no-unnecessary-waiting */

/// <reference types= "cypress" />

//let menuBtn = 'div.menu_icon'
let fltrBtn = 'app-custom-view mat-icon[mat-icon-button=""]'
//let openAdvSrchContainers =
;('button.view-btn:nth-child(3) > span:nth-child(1) > mat-icon')
let srchContainerinAdvSrch = 'input[data-placeholder="Container #"]'
let srchBookinginAdvSrch = 'input[data-placeholder="Booking #"]'
let srchGroupCodeinAdvSrch = 'input[data-placeholder="Group Code #"]'
let submitBtnAdvSrch = '.btn-submit'
let watchList = 'tr.mat-row'

export class WatchList {
    // /**
    //  * navigate from pregatemoves page to containers watchlist page
    //  *
    //  * @example
    //  *  WatchList.navigatePregateMovesToContainers()
    //  *
    //  */
    // navigatePregateMovesToContainers() {
    //     cy.get(menuBtn).click({ force: true })
    //     cy.get(containersBtn).click({ force: true })
    // }

    /**
     * Open advance search in containers watchlist to search the container
     *
     * @example
     *  WatchList.openAdvanceSrchInContainersWatchlist()
     *
     */
    openAdvanceSrchInWatchlist() {
        cy.get(fltrBtn).click({ force: true })
    }

    /**
     * Enter container number in the advance search to search the container in containers watchlist
     *
     * @example
     *  WatchList.srchContainerInWatchList()
     *
     */
    srchContainerInWatchList() {
        cy.get(srchContainerinAdvSrch).type(Cypress.env('container'))
        cy.get(submitBtnAdvSrch).click()
    }

    /**
     * to verify the container number is displaying in the containers watchlist successfully
     *
     * @example
     *  WatchList.verifyContainerInWatchlist()
     *
     */
    verifyContainerInWatchlist() {
        cy.wait(5000)
        cy.get(watchList)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(watchList).should('contain', Cypress.env('container'))
                //  cy.get(watchList).should('contain', Cypress.env('ticket'))
            })
    }
    /**
     * Enter booking number in the advance search to search the booking in bookings watchlist
     *
     * @example
     *  WatchList.srchBookingInWatchList()
     *
     */
    srchBookingInWatchList() {
        cy.get(srchBookinginAdvSrch).type(Cypress.env('bookingNumber'))
        cy.get(submitBtnAdvSrch).click()
    }

    /**
     * to verify the booking number is displaying in the bookings watchlist successfully
     *
     * @example
     *  WatchList.verifyBookingInWatchlist()
     *
     */
    verifyBookingInWatchlist() {
        cy.wait(5000)
        cy.get(watchList)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(watchList).should(
                    'contain',
                    Cypress.env('bookingNumber')
                )
                //   cy.get(watchList).should('contain', Cypress.env('ticket'))
            })
    }

    /**
     * Enter group code number in the advance search to search the group code in group codes watchlist
     *
     * @example
     *  WatchList.srchGroupCodeInWatchList()
     *
     */
    srchGroupCodeInWatchList() {
        cy.get(srchGroupCodeinAdvSrch).type(
            Cypress.env('pickImportGroupcodeNumber')
        )
        cy.get(submitBtnAdvSrch).click()
    }

    /**
     * to verify the group code number is displaying in the group codes watchlist successfully
     *
     * @example
     *  WatchList.verifyGroupCodeInWatchlist()
     *
     */
    verifyGroupCodeInWatchlist() {
        cy.wait(5000)
        cy.get(watchList)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(watchList).should(
                    'contain',
                    Cypress.env('pickImportGroupcodeNumber')
                )
                //   cy.get(watchList).should('contain', Cypress.env('ticket'))
            })
    }
}
