
import { yardTemplate } from '../pages/yardTemplate'
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor'



const yardTemp = new yardTemplate()

Given ('The user Navigates to ETSOAK terminal site', ()=>{
    yardTemp.eModalYardTemplateAssertions1()
    //yardTemp.createNewDd('New Template')
})

Then ('The user Creates a new yard template', ()=>{
    yardTemp.createNewDdeModal('New Template')
    yardTemp.enterYardTemplateNameeModal()
    yardTemp.enterYardTemplateDescriptioneModal()

   // yardTemp.clickDeleteButton()
})

Then ('The user group some yard areas', ()=>{
    yardTemp.clickManageGroups('74')  
    yardTemp.editYardTemplate(Cypress.env('yardAreasEtsoak'),'GROUP1')

})

Then ('The user delete the created yard template', ()=>{
    yardTemp.selectYardTemplateName(Cypress.env('enterYardTemplateNameeModal'))
    yardTemp.clickDeleteButton()
})



