/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

export class yardTemplate {

eModalYardTemplateAssertions(){
cy.get('span[class="app-title ng-tns-c51-0 ng-star-inserted"]').should('have.text','eModal Community Portal').then(()=>{
cy.get('span[class="page-title"]').should('have.text','Yard Template Manager').then(()=>{
cy.get('span[class="mat-mdc-button-touch-target"]').should('be.visible').then(()=>{
cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.sticky-container > div.header3 > div.terminalInfoDiv > label').should('have.text','Terminal').then(()=>{
cy.get('span[class="title"]').should('have.text','Everport Terminal Services - Oakland')/* .then(()=>{
//cy.get('span[class="mat-button-wrapper"]').should('include.text','Create new')
cy.get('button[class="mat-focus-indicator mat-menu-trigger mat-stroked-button mat-button-base"]').dblclick({force:true})
cy.get('div[class="mat-menu-content ng-tns-c65-7"]').should('be.visible')
cy.get('div[class="mat-menu-content ng-tns-c65-7"] button').should('have.length', 3)
                        })   */
                    })
                
            })
        })
    })
}


createNewDdeModal(option) {
cy.get('button[class="mat-focus-indicator mat-menu-trigger mat-stroked-button mat-button-base"]').click({force:true})
cy.get('div[class="mat-menu-content ng-tns-c65-7"]').should('be.visible')
cy.get('div[class="mat-menu-content ng-tns-c65-7"] button').should('have.length', 3)
cy.get('div[class="mat-menu-content ng-tns-c65-7"] button').contains(option).click({force:true}).then(()=>{
cy.get('app-new-yard-template[class="ng-star-inserted"]').should('be.visible').then(()=>{
cy.get('span[class="confirmtext"]').should('have.text','Create Yard Template').then(()=>{
cy.get('#mat-form-field-label-3 > mat-label').should('have.text','Yard Template Name')
//cy.get('mat-label[class="ng-tns-c59-14 ng-star-inserted"]').should('contain.text','Yard template name').then(()=>{
cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled ng-star-inserted"]').should('be.disabled') .then(()=>{
cy.get('button.mat-focus-indicator:nth-child(1) > span').should('not.be.disabled').and('have.text','Cancel').then(()=>{
cy.get('#mat-form-field-label-5 > mat-label').should('have.text',"Description")
                        })
                    })              })
            })
        })
        
   // })

    }

enterYardTemplateNameeModal(){
cy.get('mat-form-field.text-input:nth-child(1) > div').type(Cypress.env('enterYardTemplateNameeModal'))//.should('include.text', Cypress.env('enterYardTemplateNameeModal'))
//cy.get('#mat-input-0').should('include.text', Cypress.env('enterYardTemplateNameeModal'))
}


enterYardTemplateDescriptioneModal(){
cy.get('div[class="mat-form-field-wrapper ng-tns-c59-12"]').type(Cypress.env('enterYardTemplateDescriptioneModal')).then(()=>{
cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn ng-star-inserted"]').should('be.enabled')
cy.get(".mat-raised-button > span").should('have.text','Submit')
cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn ng-star-inserted"]').click({force:true})
cy.wait(3000)
cy.get('tbody[role="rowgroup"]').should('be.visible')
//cy.get("button[class='mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted cdk-focused cdk-mouse-focused'] mat-icon[role='img']").should('be.visible')
//cy.get('button[class="mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted"]').should('be.visible')
//cy.get("#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.sticky-container > div.deleteExcelButtonsDiv > app-downloadexcel").click({force:true})
})
    }


selectYardTemplateName(option){
    cy.wait(3000)
    cy.get('#mat-select-0 > div > div.mat-select-arrow-wrapper.ng-tns-c60-9').click()
    cy.get('#mat-select-0-panel mat-option').contains(option).click({force:true}).then(()=>{
    cy.wait(7000)
})
}

clickDeleteButton(){
    cy.get('button[class="mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted"]').click({force:true})

}
}