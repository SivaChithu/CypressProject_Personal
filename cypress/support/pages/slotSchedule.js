/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

let moveButton = 'div[class="mat-select-arrow-wrapper ng-tns-c61-10"]'
let moves = '#mat-select-2-panel > mat-option'
let schedule = "div[class=gridDiv]"
let title = "div[class=title]"
let terminalName = "div[class='terminalDiv']"


export class slotSchedule {
    /**
     * select the move type on the slot schedule screen
     *
     * @example
     *    slotSchedule.selectMoveType()
     *
     */

    selectMoveType(move) {
        cy.get(moveButton).click({force: true})
        cy.get(moves).contains(move).click({force: true})
        cy.get(schedule).should('be.visible')

    }
    
    VerifyPageHeader(){
            cy.get(schedule).should('be.visible')
            cy.get(title).should('have.text', 'Slot schedule')
        }
        
    VerifyTerminalName(){
            cy.get(terminalName).should('be.visible')
            
        }

    }
