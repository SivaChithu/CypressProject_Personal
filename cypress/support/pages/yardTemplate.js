/// <reference types= "cypress" />
/* eslint-disable cypress/no-unnecessary-waiting */

let pageHeader = 'span[class="app-title ng-tns-c51-0 ng-star-inserted"]'

export class yardTemplate {

       /**
     * Assertion to validate when the user freshly enters in to the yard template screen
     *
     * @example
     *    yardTemplate.eModalYardTemplateAssertions1()
     *
     */ 

eModalYardTemplateAssertions1(){
cy.get(pageHeader).should('have.text','eModal Community Portal').then(()=>{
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

       /**
     * to create the yard template barely without any data
     *
     * @example
     *    yardTemplate.createNewDdeModal()
     *
     */ 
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

           /**
     * to enter the yard template name with new template Option of Create New
     *
     * @example
     *    yardTemplate.enterYardTemplateNameeModal()
     *
     */ 

enterYardTemplateNameeModal(name){
cy.get('mat-form-field.text-input:nth-child(1) > div').type(name)//.should('include.text', Cypress.env('enterYardTemplateNameeModal'))
//cy.get('#mat-input-0').should('include.text', Cypress.env('enterYardTemplateNameeModal'))
}

           /**
     * to enter the yard template Description with new template Option of Create New
     *
     * @example
     *    yardTemplate.enterYardTemplateDescriptioneModal()
     *
     */ 

enterYardTemplateDescriptioneModal(name){
cy.get('div[class="mat-form-field-wrapper ng-tns-c59-12"]').type(Cypress.env('enterYardTemplateDescriptioneModal')).then(()=>{
cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn ng-star-inserted"]').should('be.enabled')
cy.get(".mat-raised-button > span").should('have.text','Submit')
cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn ng-star-inserted"]').click({force:true})
cy.wait(3000)
cy.get('tbody[role="rowgroup"]').should('be.visible')
cy.get('div[class="yard-template-table-column-name"]>span').should('have.text',name)
//cy.get("button[class='mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted cdk-focused cdk-mouse-focused'] mat-icon[role='img']").should('be.visible')
//cy.get('button[class="mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted"]').should('be.visible')
//cy.get("#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.sticky-container > div.deleteExcelButtonsDiv > app-downloadexcel").click({force:true})
})
    }

           /**
     * to select the yard template from the Drop down
     *
     * @example
     *    yardTemplate.selectYardTemplateName()
     *
     */ 
selectYardTemplateName(option){
    cy.wait(3000)
    cy.get('#mat-select-0 > div > div.mat-select-arrow-wrapper.ng-tns-c60-9').click()
    cy.get('#mat-select-0-panel mat-option').contains(option).click({force:true}).then(()=>{
    cy.wait(7000)
})
}
           /**
     * to click the delete button in the yard template screen
     *
     * @example
     *    yardTemplate.selectYardTemplateName()
     *
     */ 
clickDeleteButton(){
    cy.get('button[class="mat-focus-indicator icon-button mat-icon-button mat-button-base ng-star-inserted"]').click({force:true}).then(()=>{
    cy.get('div[class="mat-mdc-dialog-surface mdc-dialog__surface"]').should('be.visible').then(()=>{
    cy.get('span[class="contentmsg"]').should('contain.text','Are you sure want to delete?').then(()=>{
    cy.get('button[class="mat-focus-indicator cnlbtn mat-button mat-button-base"]').should('contain.text','Cancel').and('be.enabled')
    cy.get('button[class="mat-focus-indicator sbtbtn mat-button mat-button-base"]').should('have.text','Ok').and('be.enabled').then(()=>{
    cy.get('button[class="mat-focus-indicator sbtbtn mat-button mat-button-base"]').click({force: true})
                })
            })
        })
    })

}

           /**
     * to click the Export to excel button in the yard template screen
     *
     * @example
     *    yardTemplate.clickExportExcelButton()
     *
     */ 
    clickExportExcelButton(){
    cy.get('#Path_346').click({force:true})
        
        }

                   /**
     * to create yard group in the yard template screen 
     *
     * @example
     *    yardTemplate.manageGroups()
     *
     */ 
    clickManageGroups(length){
    cy.get('th.mat-header-cell:nth-child(1) > div:nth-child(1) > button:nth-child(2) > span:nth-child(1) > mat-icon').click({force:true}).then(()=>{
    cy.get('#mat-menu-panel-6').should('be.visible')
    cy.get('#mat-menu-panel-6 > div >button').eq(1).should('have.text', 'Adjust Capacity')
    cy.get('#mat-menu-panel-6 > div >button').eq(0).should('have.text', 'Manage Groups')
    cy.get('#mat-menu-panel-6 > div >button').eq(0).click({force: true}).then(()=>{
    cy.get('mat-dialog-container[class="mat-mdc-dialog-container mdc-dialog cdk-dialog-container mdc-dialog--open"]').should('be.visible')  
    cy.get('span[class="confirmtext"]').should('have.text','Edit Yard Template')
    cy.get('span[class="section-label ml-2 mb-4"]').eq(0).should('have.text', 'Select Yard Areas')
    cy.get('span[class="section-label ml-2 mb-4"]').eq(1).should('have.text', 'Yard Area Groups')
    cy.get('div[class="yardtemplates_list"]>ul >li').should('have.length', length).then(()=>{
    cy.get('button[class="mat-focus-indicator self-center mergeButton mat-stroked-button mat-button-base mat-button-disabled"]').should('have.attr', 'disabled', 'disabled')
    })


    })           
                
})}
/**
     * to group the yard areas
     *
     * @example
     *    yardTemplate.editYardTemplate()
     *
     */ 
manageGroupGeneric(value, text){
      let yardAreas = Cypress.env('yardAreasEtsoak')
      let span = yardAreas.length
        if(value==='SELECT ALL'){
            cy.get('mat-chip[class="mat-chip mat-focus-indicator mat-primary mat-standard-chip"]').click({force:true})
        }
        else{
           for (let a=0; a<span; a++){
            cy.get('div[class="yardtemplates_list"]>ul >li').contains(value[a]).click({force: true})
            
        }}
        cy.get('button[class="mat-focus-indicator mat-stroked-button mat-button-base"]> span[class="mat-button-wrapper"]').should('have.text', 'Cancel')
        cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]>span[class="mat-button-wrapper"]').should('have.text', 'Update').then(()=>{
        cy.get('mat-icon[class="mat-icon notranslate rotate-90 text-[var(--navigation-color)] material-icons mat-ligature-font mat-icon-no-color"]').click({force:true})
        cy.get('mat-label[class="ng-tns-c59-14 ng-star-inserted"]').should('contain.text','Yard Area Group Name')
        cy.get('mat-label[class="ng-tns-c59-14 ng-star-inserted"]').click({force:true})
        cy.get('#mat-input-2').type(text).then(()=>{
        
            for (let a=0; a<span; a++){
                cy.get('mat-chip[class="mat-chip mat-focus-indicator mat-primary mat-standard-chip mat-chip-with-trailing-icon ng-star-inserted"]').eq(a).should('contain.text',value[a])
                cy.get('mat-chip[class="mat-chip mat-focus-indicator mat-primary mat-standard-chip mat-chip-with-trailing-icon ng-star-inserted"]').eq(a).should('contain.text','cancel')
                
            }
        })
        cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]').click({force:true})  
        cy.wait(5000)     
            })

     
        
 }
/**
     * to adjust the capacity of the user given yard areas generically
     *
     * @example
     *    yardTemplate.adjustCapacityGeneric()
     *
     */ 
 adjustCapacityGeneric(value, length, fromTime, toTime, capacity){
    let yardAreas = Cypress.env('adjustYardCapacityGenericETSOAK')
      let span = yardAreas.length
        //cy.wait(5000)
        cy.get('th.mat-header-cell:nth-child(1) > div:nth-child(1) > button:nth-child(2) > span:nth-child(1) > mat-icon').click({force:true}).then(()=>{
        cy.get('#mat-menu-panel-6').should('be.visible')
        cy.get('#mat-menu-panel-6 > div >button').eq(1).should('have.text', 'Adjust Capacity')
        cy.get('#mat-menu-panel-6 > div >button').eq(0).should('have.text', 'Manage Groups')
        cy.get('#mat-menu-panel-6 > div >button').eq(1).click({force: true})
        cy.get('div[class="mat-mdc-dialog-container-bulk"]').should('be.visible')
        cy.get('span[class="section-label ml-2 mb-4"]').should('have.text','Select Yard Areas')
        cy.get('span.confirmtext').should('have.text','Bulk Edit Yard Template')
        cy.get('div[class="mat-step-text-label ng-star-inserted"]').eq(0).should('have.text','Select Yards')
        cy.get('div[class="mat-step-text-label ng-star-inserted"]').eq(1).should('have.text','Adjust Capacity')
        cy.get('div[class="mat-step-text-label ng-star-inserted"]').eq(2).should('have.text','Summary')
        cy.get('button[class="mat-focus-indicator mat-stroked-button mat-button-base"]').eq(0).should('be.enabled')
        cy.get('button[class="mat-focus-indicator mat-stepper-next mat-stroked-button mat-button-base mat-button-disabled"]').eq(0).should('be.disabled')
        cy.get('div[class="yardtemplates_list"]>ul >li').should('have.length', length).then(()=>{
            if(value==='SELECT ALL'){
                cy.get('mat-chip[class="mat-chip mat-focus-indicator mat-primary mat-standard-chip"]').click({force:true})
            }
            else{
               for (let a=0; a<span; a++){
                cy.get('div[class="yardtemplates_list"]>ul >li').contains(value[a]).click({force: true})
                
            }}
            //cy.wait(5000)
            cy.get('#cdk-step-content-0-0 > div > div > mat-dialog-actions > button.mat-focus-indicator.mat-stepper-next.mat-stroked-button.mat-button-base').click({force: true})
            for (let a=0; a<span; a++){
                cy.get('mat-chip[class="mat-chip mat-focus-indicator mat-primary mat-standard-chip ng-star-inserted"]').eq(a).should('contain.text',value[a])
                
            }
            cy.get('div[class="selected-yard-areas ng-star-inserted"]>p').should('have.text','Selected Yard Areas:')
            //cy.wait(1500)
            cy.get('span[class="additionalscopetitle"]').should('have.text', 'Apply Additional Time Window')
            cy.get('mat-icon[class="mat-icon notranslate additionalscopeaddicon material-icons mat-ligature-font mat-icon-no-color"]').should('contain.text', 'add')
            //cy.wait(3000)
            //cy.get('button[class="mat-focus-indicator mat-button mat-button-base"]').click({force: true})
            //cy.wait(1000)
            cy.get('input[class="mat-input-element mat-form-field-autofill-control ng-tns-c59-19 ng-untouched ng-pristine ng-valid cdk-text-field-autofill-monitored"]').should('have.attr', 'min', '0')
            //cy.wait(1000)
            cy.get('button[class="mat-focus-indicator mat-stepper-previous mat-stroked-button mat-button-base"]').should('be.enabled')
            cy.get('button[class="mat-focus-indicator mat-stepper-previous mat-stroked-button mat-button-base"]').and('contain.text', 'Back').then(()=>{
            cy.get('button[class="mat-focus-indicator mat-stepper-next mat-stroked-button mat-button-base mat-button-disabled"]').should('be.disabled')
            cy.get('button[class="mat-focus-indicator mat-stepper-next mat-stroked-button mat-button-base mat-button-disabled"]>span[class="mat-button-wrapper"]').should('have.text','Next')
            cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled"]').should('be.disabled')
            cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled"]>span[class="mat-button-wrapper"]').should('have.text','Submit').then(()=>{
            cy.get('div[class="mat-form-field-flex ng-tns-c59-15"]').click({force:true})
            cy.get('div[class="ng-tns-c60-16 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(fromTime).click({force:true})
            cy.get('div[class="mat-form-field-flex ng-tns-c59-17"]').click({force:true})
            cy.get('div[class="ng-tns-c60-18 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(toTime).click({force:true})
            cy.get('input[id="mat-input-2"]').type(capacity)
            cy.get('body').click()
            cy.get('button[class="switch-open"]>span').should('have.text','Open')
            cy.get('button[class="mat-focus-indicator mat-stepper-next mat-stroked-button mat-button-base"]').eq(1).click({force: true}).then(()=>{
                for (let a=0; a<span; a++){
                    let from = fromTime.replace(/^0+/, '');
                    let to = toTime.replace(/^0+/, '');

                    cy.get('#cdk-step-content-0-2 > div > div.summary-table-container.summaryDiv > table > tbody >tr').eq(a).should('contain.text',value[a])
                    cy.get('#cdk-step-content-0-2 > div > div.summary-table-container.summaryDiv > table > tbody >tr').eq(a).should('contain.text',capacity)
                    cy.get('#cdk-step-content-0-2 > div > div.summary-table-container.summaryDiv > table > tbody >tr').eq(a).should('contain.text',from)
                    cy.get('#cdk-step-content-0-2 > div > div.summary-table-container.summaryDiv > table > tbody >tr').eq(a).should('contain.text',to)
                    
                } 
                cy.get('table[class="summary-table"]>thead>tr>th').eq(0).should('have.text', 'Block')
                cy.get('table[class="summary-table"]>thead>tr>th').eq(1).should('have.text', 'Capacity')
                cy.get('table[class="summary-table"]>thead>tr>th').eq(2).should('have.text', 'Slot Time')
                cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]').click({force: true})
               // cy.get('app-bulk-edit-yard-template[class="ng-star-inserted"]').should('not.be.visible')
               cy.wait(5000) 
            })

            })
            })

             
        })   
 
})
 }

singleYardAreaMultiWindow(yard, fromTime, toTime, capacity){

if(yard === 'A1'){
    cy.wait(3000)
    cy.get('tr.mat-row:nth-child(1) > td:nth-child(1) > div:nth-child(1) > div:nth-child(2) > app-three-dots-icon-button:nth-child(1) > button:nth-child(1) > span:nth-child(1) > mat-icon').click()
    cy.get('.mat-dialog-content').should('be.visible').then(()=>{
    cy.get('mat-icon[role="img"]').contains('schedule').click({force:true})
    cy.get('div[class="ng-tns-c60-16 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(fromTime).click({force:true})
    cy.get('mat-icon[class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color ng-tns-c59-17"]').click({force:true})
    cy.get('div[class="ng-tns-c60-18 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(toTime).click({force:true})
    cy.get('input[id="mat-input-2"]').type(capacity)
    cy.get('body').click({force:true})
    cy.wait(3000)
    cy.get('button[class="mat-focus-indicator mat-stepper-next custom-button mat-stroked-button mat-button-base"]').click({force:true})
    cy.get('p[class="greytext"]').should('contain.text', ' For time slot ')
    cy.get('.greytext > span').eq(1).should('contain.text', capacity)
    cy.get('.greytext > span').eq(2).should('contain.text',yard )
    cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]').click({force: true})
    cy.wait(7000)
    cy.get('tbody[role="rowgroup"]>tr').should('contain.text', capacity)

    })
}

else if(yard === 'Y1'){
    cy.wait(3000)
    cy.get('tr.mat-row:nth-child(74) > td:nth-child(1) > div:nth-child(1) > div:nth-child(2) > app-three-dots-icon-button:nth-child(1) > button:nth-child(1) > span:nth-child(1) > mat-icon').click()
    cy.get('.mat-dialog-content').should('be.visible').then(()=>{
    cy.get('mat-icon[role="img"]').contains('schedule').click({force:true})
    cy.get('div[class="ng-tns-c60-16 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(fromTime).click({force:true})
    cy.get('mat-icon[class="mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color ng-tns-c59-17"]').click({force:true})
    cy.get('div[class="ng-tns-c60-18 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(toTime).click({force:true})
    cy.get('input[id="mat-input-2"]').type(capacity)
    cy.get('body').click({force:true})
    cy.wait(3000)
    cy.get('button[class="mat-focus-indicator mat-stepper-next custom-button mat-stroked-button mat-button-base"]').click({force:true})
    cy.get('p[class="greytext"]').should('contain.text', ' For time slot ')
    cy.get('.greytext > span').eq(1).should('contain.text', capacity)
    cy.get('.greytext > span').eq(2).should('contain.text',yard )
    cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]').click({force: true})
    cy.wait(7000)
    cy.get('tbody[role="rowgroup"]>tr').should('contain.text', capacity)

    })
}

}

singleWindowMultiYardArea(capacity, timeSlot){

    if(timeSlot.includes('07:00-08:00')) {
    let allyardAreas = Cypress.env('allYardAreasEtsoak')
      let span = allyardAreas.length
    cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > thead > tr > th.mat-header-cell.cdk-header-cell.cdk-column-07-00---08-00.mat-column-07-00---08-00.ng-star-inserted.mat-table-sticky.mat-table-sticky-border-elem-top > div > button > span.mat-button-wrapper > mat-icon').click({force:true}).then(()=>{
        cy.get('span.titleText').should('contain.text', ' Adjust Capacity for Time Window 07:00 - 08:00 ')
        cy.get('div[class="mat-step-text-label ng-star-inserted"]').eq(0).should('contain.text', 'Adjust Capacity')
        cy.get('div[class="mat-step-text-label ng-star-inserted"]').eq(1).should('contain.text', 'Summary').then(()=>{
        cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled"]').should('be.disabled')
        cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled"]>span').eq(0).should('have.text', 'Submit')
        cy.get('button[class="mat-focus-indicator mat-stepper-next mat-stroked-button mat-button-base mat-button-disabled"]').should('be.disabled')
cy.wait(3000)
            for (let a=0; a<span; a++){ 

                cy.get('tbody[role="rowgroup"]>tr').eq(a).should('contain.text',allyardAreas[a])
                
                cy.get('tbody[role="rowgroup"]>tr').eq(a).should('include.text','CLOSED')
            }
cy.wait(3000)
            for (let a=0; a<span; a++){ 
                cy.get('input[type="number"]').eq(a).type(capacity)
                cy.get('body').click({force:true})

            }
cy.wait(3000)

            cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn mat-button-disabled"]').should('be.disabled')
            cy.get('button.mat-stroked-button:nth-child(1) > span').eq(0).should('have.text', 'Cancel').then(()=>{
            cy.get('.mat-stepper-next').contains('Next').click({force: true})
            cy.get('div.table-container:nth-child(3) > table:nth-child(1) > thead:nth-child(1) > tr:nth-child(1) > th').eq(0).should('contain.text',' Time Window ')
            cy.get('div.table-container:nth-child(3) > table:nth-child(1) > thead:nth-child(1) > tr:nth-child(1) > th').eq(1).should('contain.text',' Capacity ')
            cy.get('div.table-container:nth-child(3) > table:nth-child(1) > thead:nth-child(1) > tr:nth-child(1) > th').eq(2).should('contain.text',' Status ')
 cy.wait(3000)
            for (let a=0; a<span; a++){ 
                cy.get('tbody[role="rowgroup"]>tr').eq(a).should('contain.text',allyardAreas[a])

                }
cy.wait(3000)
            for (let a=0; a<span; a++){ 
                    cy.get('div.table-container:nth-child(3) > table:nth-child(1) > tbody>tr').eq(a).should('contain.text',' Open')
                    cy.get('div.table-container:nth-child(3) > table:nth-child(1) > tbody>tr').eq(a).should('contain.text', capacity)

                }

            cy.get('div.actionButtons:nth-child(4) > mat-dialog-actions:nth-child(1) > button').contains('Submit').click({force: true}).then(()=>{
cy.wait(8000)
                   cy.get('table tbody tr').find('td').eq(4).should('contain.text', '50')

})
})
})
})
}
}


CopyFromTemplate(existingTemplate, newTemplate){
cy.get('button[class="mat-focus-indicator mat-menu-trigger mat-stroked-button mat-button-base"]').click({force:true})
cy.get('div[class="mat-menu-content ng-tns-c65-7"]').should('be.visible')
cy.get('div[class="mat-menu-content ng-tns-c65-7"] button').should('have.length', 3)
cy.get('div[class="mat-menu-content ng-tns-c65-7"] button').contains('Copy From Template').click({force:true}).then(()=>{
cy.wait(5000)
    cy.get('span[class="mat-button-wrapper"]').eq(2).should('have.text', 'Copy') 
    cy.get('span[class="mat-button-wrapper"]').eq(1).should('have.text', 'Cancel') 
    cy.get('mat-icon[class="mat-icon notranslate close material-icons mat-ligature-font mat-icon-no-color"]').should('be.visible')
    cy.get('button[disabled="true"]').should('be.disabled')
    cy.get('button[class="mat-focus-indicator mat-stroked-button mat-button-base"]').should('be.enabled')
    cy.get('#mat-input-0').type(newTemplate)
    cy.get('mat-select[role="combobox"]').eq(1).click({force: true})
    cy.get('div[class="ng-tns-c60-13 ng-trigger ng-trigger-transformPanel mat-select-panel mat-primary"]>mat-option').contains(existingTemplate).click({force: true})
cy.wait(5000)
    cy.get('button[class="mat-focus-indicator mat-raised-button mat-button-base mat-warn"]').click({force: true}).then(()=>{
    cy.get('tbody[role="rowgroup"]').should('be.visible')
cy.wait(8000)
    cy.get('div[class="yard-template-table-column-name"]>span').should('have.text', newTemplate)
    })
})
}

adjustCapacitySingleCell(capacity){

        // yard area = A1 and the time slot 07:00-08:00
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(1) > td.mat-cell.cdk-cell.cdk-column-07-00---08-00.mat-column-07-00---08-00.ng-star-inserted > div:nth-child(1) > div > div > mat-icon').click({force: true})
cy.wait(2000)
        cy.get('div[class="adjustCapacityC ng-star-inserted"]').should('be.visible')
        cy.get('span[class="titleText text-[var(--text-primary)]"]').should('have.text', 'Adjust Capacity')
        cy.get('button[type="button"]').eq(0).should('be.enabled')
        cy.get('button[type="button"]').eq(1).should('be.enabled')
        cy.get('input[type="number"]').type(capacity)
        cy.get('button[type="button"]').eq(1).click({force:true})
cy.wait(3000)
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(1) > td.mat-cell.cdk-cell.cdk-column-07-00---08-00.mat-column-07-00---08-00.ng-star-inserted > div:nth-child(1) > div').should('contain.text', capacity)
        // yard area = E4 and the time slot 14:00-15:00
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(38) > td.mat-cell.cdk-cell.cdk-column-14-00---15-00.mat-column-14-00---15-00.ng-star-inserted > div:nth-child(12) > div').scrollIntoView()
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(38) > td.mat-cell.cdk-cell.cdk-column-14-00---15-00.mat-column-14-00---15-00.ng-star-inserted > div:nth-child(12) > div > div > mat-icon').click({force: true})
        cy.wait(2000)
                cy.get('div[class="adjustCapacityC ng-star-inserted"]').should('be.visible')
                cy.get('span[class="titleText text-[var(--text-primary)]"]').should('have.text', 'Adjust Capacity')
                cy.get('button[type="button"]').eq(0).should('be.enabled')
                cy.get('button[type="button"]').eq(1).should('be.enabled')
                cy.get('input[type="number"]').type(capacity)
                cy.get('button[type="button"]').eq(1).click({force:true})
        cy.wait(3000)
                cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(38) > td.mat-cell.cdk-cell.cdk-column-14-00---15-00.mat-column-14-00---15-00.ng-star-inserted > div:nth-child(12) > div').should('contain.text', capacity)
                        // yard area = Y1 and the time slot 23:00-00:00
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(74) > td.mat-cell.cdk-cell.cdk-column-23-00---00-00.mat-column-23-00---00-00.ng-star-inserted > div:nth-child(18) > div').scrollIntoView()
        cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(74) > td.mat-cell.cdk-cell.cdk-column-23-00---00-00.mat-column-23-00---00-00.ng-star-inserted > div:nth-child(18) > div > div > mat-icon').click({force: true})
        cy.wait(2000)
                cy.get('div[class="adjustCapacityC ng-star-inserted"]').should('be.visible')
                cy.get('span[class="titleText text-[var(--text-primary)]"]').should('have.text', 'Adjust Capacity')
                cy.get('button[type="button"]').eq(0).should('be.enabled')
                cy.get('button[type="button"]').eq(1).should('be.enabled')
                cy.get('input[type="number"]').type(capacity)
                cy.get('button[type="button"]').eq(1).click({force:true})
        cy.wait(3000)
                cy.get('#root > app-yardschedule-header > emodal-header > mat-sidenav-container > mat-sidenav-content > main > app-yard-template-manager > div > div.table-container > app-yard-template-table > div > table > tbody > tr:nth-child(74) > td.mat-cell.cdk-cell.cdk-column-23-00---00-00.mat-column-23-00---00-00.ng-star-inserted > div:nth-child(18) > div').should('contain.text', capacity)


}

}

