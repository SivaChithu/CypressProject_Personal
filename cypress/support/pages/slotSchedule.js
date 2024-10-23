/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

let moveButton = 'div[class="mat-select-arrow-wrapper ng-tns-c61-10"]'
let moves = '#mat-select-2-panel > mat-option'
let schedule = "div[class=gridDiv]"
let title = "div[class=title]"
let terminalName = "div[class='terminalDiv']"
let addTimeSlotKebab = "#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-slot-schedule > div.gridDiv > div > app-slot-schedule-grid > div > table > tr:nth-child(1) > th:nth-child(1) > div > button > span.mat-button-wrapper"
let addTimeSlotMenu = "#mat-menu-panel-5 > div > button"


const currentDate = new Date();
const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
const formattedDate = currentDate.toLocaleDateString('en-US', options);
const dateWithoutCommas = formattedDate.replace(/,/g, '');
const correctedDate = dateWithoutCommas.replace(/^(\w+)(\s)/, '$1,$2');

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
        addTimeSlotsNavigation(move){
            cy.get(addTimeSlotKebab).click({force: true})
            cy.get(addTimeSlotMenu).click()
            cy.get('mat-horizontal-stepper[role="tablist"]').should('be.visible')
            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(1) > h3').should('contain','Pacific Container Terminal')
            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(3) > h3').should('contain',move)
            cy.get('.mat-stepper-next').should('be.disabled')
            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(5) > h3').should('have.text', correctedDate);

        }

        newSlotAddTimeSlotsPopUp(From, To){
            cy.wait(3000)
            cy.get('#mat-select-value-5 > .mat-select-placeholder').click({force: true})
            cy.get('div[role="listbox"]>mat-option').contains(From).click()
            cy.get('#mat-select-value-7 > .mat-select-placeholder').click({force: true})
            cy.wait(1000)
            cy.get('div[role="listbox"]>mat-option').contains(To).click()
            cy.wait(1000)
            
        }

        copyFromSlotAddTimeSlotsPopUp(slot){
            cy.wait(2000)
            cy.get('span[class="mat-checkbox-inner-container"]').click({force:true})
            cy.wait(1000)
            cy.get('.mat-select-placeholder').click({force:true})
            cy.get('div[role="listbox"] > mat-option').contains(slot).click({force:true})
            cy.get('button[class="switch-closed"]').click({force:true})
            cy.get('button[type="submit"]').click({force:true})

        }

        summaryAddTimeSlotsPopUp(move){

            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(1) > h3').should('contain','Pacific Container Terminal')
            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(3) > h3').should('contain',move)
            cy.get('#cdk-step-content-0-0 > .matStepContent > app-adjust-capacity-header > .headerDiv > :nth-child(5) > h3').should('have.text', correctedDate);
            cy.get('.submitOpen').click({force: true})
            cy.wait(4000)
 
        }

    }
