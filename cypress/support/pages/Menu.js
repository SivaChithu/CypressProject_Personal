/// <reference types= "cypress" />

let menuBtn = 'button.btn-menu'
let menuDd = 'mat-tree mat-tree-node'
let menuSubDd = 'mat-tree-node.nav-list-item'

export class Menu {
    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenu()
     *    // Click on hamburguer menu
     */

    displayMenu() {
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
            'default': function () {
                return (value = 0)
            },
        }
        value = (values[itemName] || values['default'])()

        cy.get(menuDd).eq(value).click()
    }

    /**
     * Select one sub-item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuSubItem1('Containers')
     *    Click on ‘Containers’ inside EMODAL COMMUNITY PORTAL
     */

    selectMenuSubItem1(subItemName) {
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
            'default': function () {
                return (value = 0)
            },
        }
        value = (values[subItemName] || values['default'])()

        cy.get(menuSubDd).eq(value).click()
    }
}
