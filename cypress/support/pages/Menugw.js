/// <reference types= "cypress" />

let hamburguerBtn = 'header div.menu_header button'
let menuDd = 'li.parent-list-item button'
let subMenuAppointmentsDd = '#side-menu-Appointments li a'

export class Menugw {
    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenu()
     *
     */

    displayMenu() {
        cy.get(hamburguerBtn).click()
    }

    /**
     * Select one item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuItem('APPOINTMENTS')
     *    Click on ‘APPOINTMENTS’ in the hamburguer menu
     */

    selectMenuItem(itemName) {
        let value
        var values = {
            'INTERMODAL MANAGER': function () {
                return (value = 0)
            },
            'APPOINTMENTS': function () {
                return (value = 1)
            },
            'ADMINISTRATION': function () {
                return (value = 2)
            },
        }
        value = values[itemName]()
        // If the menu item is not expanded, it'll click it
        cy.get(menuDd)
            .as('menu')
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
     *    Menu.selectMenuSubItemAppointments('MOVES VIEW')
     *    Click on ‘MOVES VIEW’ inside ‘Appointments’
     */

    selectMenuSubItemAppointments(subItemName) {
        let value
        var values = {
            'MY APPOINTMENTS': function () {
                return (value = 0)
            },
            'ADD APPOINTMENT': function () {
                return (value = 1)
            },
            'MOVES VIEW': function () {
                return (value = 2)
            },
            'VISITS VIEW': function () {
                return (value = 3)
            },
            'ADVANCE APPOINTMENT REQUEST': function () {
                return (value = 4)
            },
            'USER PROFILE': function () {
                return (value = 5)
            },
        }
        value = values[subItemName]()

        //  cy.get(subMenuAppointmentsDd).eq(value).click({ force: true })
        cy.get(subMenuAppointmentsDd)
            .as('menu')
            .eq(value)
            .then((obj) => {
                if (obj.has('[aria-expanded="false"]')) {
                    cy.get('@menu').eq(value).click({ force: true })
                }
            })
    }
}
