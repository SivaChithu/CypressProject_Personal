/// <reference types= "cypress" />

let menuMyAppointmentsBtn = '.md-toolbar-tools > :nth-child(1) > .md-icon-button'
let menuMyAppointmentsDd = 'ul[class="side-menu"]>li'
let menuSubMyAppointmentsDd = 'mat-tree-node.nav-list-item'
let menuVisitsBtn = '#btnMenuToggle'
let menuVisitsDd = 'h3.menu-header-item'
let menuSubVisitsDd = 'div.menu-div-item[aria-hidden="false"] ul li a'
let menuBtn = '.menu-icon' //from user profile
let subMenuECP ='ul[class="menu-toggle-list"]>li'

export class Menu {
    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenu()
     *
     */

    displayMenu() {
        cy.get(menuMyAppointmentsBtn || menuVisitsBtn).click()
    }

    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenuPregateMoves()
     *
     */

    displayMenuPregateMoves() {
        cy.get(menuVisitsBtn).click()
    }
    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenufrmUsrPrfl()
     *
     */

    displayMenufrmUsrPrfl() {
        cy.get(menuBtn).click()
    }
    /**
     * Select one item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuItem('Pregate Visits')
     *    Click on ‘Pregate Visits’ in the hamburguer menu
     */

    selectMenuItem(itemName) {
        let value
        var values = {
            'EMODAL COMMUNITY PORTAL': function () {
                return (value = 0)
            },
            'CHASSIS CHECK': function () {
                return (value = 1)
            },
            'TRUCKER CHECK': function () {
                return (value = 2)
            },
            'ADMINISTRATION': function () {
                return (value = 3)
            },
        }
        value = values[itemName]()
        // If the menu item is not expanded, it'll click it
        cy.get(menuMyAppointmentsDd || menuVisitsDd)
            .eq(value)
            .then((obj) => {
                if (obj.has('[aria-expanded="false"]')) {
                    cy.get('@menu').eq(value).click({ force: true })
                }
            })
    }

    /**
     * Select one sub-item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuSubItemEmodalCommunityPortal('Containers')
     *    Click on ‘Containers’ inside EMODAL COMMUNITY PORTAL
     */

    selectMenuSubItemEmodalCommunityPortal(subItemName) {
        let value
        var values = {
            'CONTAINERS': function () {
                return (value = 0)
            },
            'BOOKINGS': function () {
                return (value = 1)
            },
            'GROUP CODES': function () {
                return (value = 2)
            },
            'ADD APPOINTMENT': function () {
                return (value = 9)
            },
            'PREGATE MOVES': function () {
                return (value = 10)
            },
            'MY APPOINTMENTS': function () {
                return (value = 11)
            },
            'PREGATE VISITS': function () {
                return (value = 12)
            },
            'USER PROFILE': function () {
                return (value = 5)
            },
        }
        value = values[subItemName]()

        cy.get(menuSubMyAppointmentsDd || menuSubVisitsDd)
            .eq(value)
            .click()
    }

    /**
     * Select one sub-item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuSubItemEmodal('Containers')
     *    Click on ‘Containers’ inside EMODAL COMMUNITY PORTAL
     */

    selectMenuSubItemEmodal(subItemName) {
        let value
        var values = {
            'CONTAINERS': function () {
                return (value = 0)
            },
            'BOOKINGS': function () {
                return (value = 1)
            },
            'GROUP CODES': function () {
                return (value = 2)
            },
            'ADD APPOINTMENT': function () {
                return (value = 9)
            },
            'PREGATE MOVES': function () {
                return (value = 10)
            },
            'MY APPOINTMENTS': function () {
                return (value = 11)
            },
            'PREGATE VISITS': function () {
                return (value = 12)
            },
            'USER PROFILE': function () {
                return (value = 5)
            },
        }
        value = values[subItemName]()

        cy.get(menuSubVisitsDd).eq(value).click()
    }


    selectMainMenuItem(mainmenu) {
        cy.get(menuMyAppointmentsDd).contains(mainmenu).click({force: true})

    }

    selectSubMenuECP(submenu){
        cy.get(subMenuECP).contains(submenu).click({force: true})
    }
}
