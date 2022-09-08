/// <reference types= "cypress" />

let menuBtn = '#btnMenuToggle.menu_icon'
let menuDd = 'h3'
let menuSubDd = 'h3 + div ul li a'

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
     *    // Click on ‘Pregate Visits’ in the hamburguer menu
     */

    selectMenuItem(itemName) {
        let value
        var values = {
            'eModal Community Portal': function () {
                return (value = 0)
            },
            'Chasis Check': function () {
                return (value = 1)
            },
            'Trucker Check': function () {
                return (value = 2)
            },
            'Administration': function () {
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
     *    Menu.selectMenuSubItem('Containers')
     *    // Click on ‘Containers’ inside EMODAL COMMUNITY PORTAL
     */

    selectMenuSubItem(subItemName) {
        let value
        var values = {
            'Containers': function () {
                return (value = 0)
            },
            'Bookings': function () {
                return (value = 1)
            },
            'Groups Codes': function () {
                return (value = 2)
            },
            'Add Appointment': function () {
                return (value = 9)
            },
            'Pregate Moves': function () {
                return (value = 10)
            },
            'Pregate Visits': function () {
                return (value = 11)
            },
            'default': function () {
                return (value = 0)
            },
        }
        value = (values[subItemName] || values['default'])()

        cy.get(menuSubDd).eq(value).click()
    }
}
