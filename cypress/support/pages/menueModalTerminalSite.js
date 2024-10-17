/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

let hamburguerBtn = 'body > section > header > div > div.header > div.md-toolbar-tools > div:nth-child(1) > button > md-icon'
//let menuDd = 'li.parent-list-item button'
//let subMenuAppointmentsDd = '#side-menu-Appointments li a'

export class menueModalTerminalSite {
    /**
     * Open the hamburguer menu
     *
     * @example
     *    Menu.displayMenu()
     *
     */

    displayMenueModalTerminal() {
        cy.get(hamburguerBtn).should('be.visible').then(() =>{
        cy.get(hamburguerBtn).click()}).then(() =>{
        //cy.get('div[class="mat-drawer-inner-container ng-tns-c27-1"]').should('be.visible')
    })}

    /**
     * Select one item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuItem('APPOINTMENTS')
     *    Click on ‘APPOINTMENTS’ in the hamburguer menu
     */

    selectMenuItemeModalTerminal(itemName) {
   // cy.get('.mat-tree-node').should('not.have.length', 6)
  //cy.get('.mat-tree mat-tree-node').should('be.visible')
    cy.get('#md-menu-content > ul > li').contains(itemName).click({force:true})
    }

    /**
     * Select one sub-item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuSubItemAppointments('MOVES VIEW')
     *    Click on ‘MOVES VIEW’ inside ‘Appointments’
     */

    selectMenuSubItemAppointmentseModalTerminal(subItemName) {
        cy.wait(2000)
        cy.get('ul[class="menu-toggle-list"] > li > a').contains(subItemName).click({force:true})
        /* cy.get('ul[class="menu-toggle-list"]').should('be.visible').then(()=>{
cy.get('ul[class="menu-toggle-list"] >li').contains(subItemName).click({force:true})})
    } */
        
}

selectNewSlotSchedule() {
    cy.wait(2000)
    cy.get('ul[class="menu-toggle-list"]> li:nth-child(6) > a').click({force:true})
    /* cy.get('ul[class="menu-toggle-list"]').should('be.visible').then(()=>{
cy.get('ul[class="menu-toggle-list"] >li').contains(subItemName).click({force:true})})
} */
    
}
}