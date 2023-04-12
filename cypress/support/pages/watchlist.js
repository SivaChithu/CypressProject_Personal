/* eslint-disable cypress/no-unnecessary-waiting */

/// <reference types= "cypress" />

let menuBtn = 'div.menu_icon'
let containersBtn =
    '#ui-id-2 > ul:nth-child(1) > li:nth-child(1) > a:nth-child(1)'
let openAdvSrchContainers =
    'button.view-btn:nth-child(3) > span:nth-child(1) > mat-icon'
let srchContainerinAdvSrch = '#mat-input-1'
let submitBtnAdvSrchContainers = '.btn-submit > span:nth-child(1)'
let containerList = 'tr.mat-row'

export class WatchList {
    /**
     * navigate from pregatemoves page to containers watchlist page
     *
     * @example
     *  WatchList.navigatePregateMovesToContainers()
     *
     */
    navigatePregateMovesToContainers() {
        cy.get(menuBtn).click({ force: true })
        cy.get(containersBtn).click({ force: true })
    }

    /**
     * Open advance search in containers watchlist to search the container
     *
     * @example
     *  WatchList.openAdvanceSrchInContainersWatchlist()
     *
     */
    openAdvanceSrchInContainersWatchlist() {
        cy.get(openAdvSrchContainers).click({ force: true })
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
        cy.get(submitBtnAdvSrchContainers).click()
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
        cy.get(containerList)
            .should('have.length.at.least', 1)
            .then(() => {
                cy.get(containerList).should(
                    'contain',
                    Cypress.env('container')
                )
                cy.get(containerList).should('contain', Cypress.env('ticket'))
            })
    }
}
