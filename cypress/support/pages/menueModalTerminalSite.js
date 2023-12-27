/// <reference types= "cypress" />

let hamburguerBtn = 'span.mat-mdc-button-touch-target:nth-child(6)'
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
        cy.get('div[class="mat-drawer-inner-container ng-tns-c27-1"]').should('be.visible')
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
  cy.get('.mat-tree mat-tree-node').should('be.visible')
    cy.get('.mat-tree mat-tree-node').contains(itemName).click({force:true})
    }

    /**
     * Select one sub-item in the hamburguer menu
     *
     * @example
     *    Menu.selectMenuSubItemAppointments('MOVES VIEW')
     *    Click on ‘MOVES VIEW’ inside ‘Appointments’
     */

    selectMenuSubItemAppointmentseModalTerminal(subItemName) {
        cy.get('mat-tree-node[class="mat-tree-node cdk-tree-node nav-list-item matdivider ng-tns-c51-0 ng-star-inserted"]').should('be.visible').then(()=>{
cy.get('mat-tree-node[class="mat-tree-node cdk-tree-node nav-list-item matdivider ng-tns-c51-0 ng-star-inserted"]').contains(subItemName).click({force:true})})
    }
}
