
import { yardTemplate } from '../pages/yardTemplate'
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor'



const yardTemp = new yardTemplate()

Given ('The user Navigates to ETSOAK terminal site', ()=>{
    yardTemp.eModalYardTemplateAssertions1()
    //yardTemp.createNewDd('New Template')
})

Then ('The user Creates a new yard template: {string}', (tempName)=>{
    yardTemp.createNewDdeModal('New Template')
    yardTemp.enterYardTemplateNameeModal(tempName)
    yardTemp.enterYardTemplateDescriptioneModal(tempName)

   // yardTemp.clickDeleteButton()
})

Then ('The user group some yard areas', ()=>{
    yardTemp.clickManageGroups('74')  
    yardTemp.manageGroupGeneric(Cypress.env('yardAreasEtsoak'),'GROUP1')

})

Then ('The user delete the created yard template {string}', (yardTemplate)=>{
    yardTemp.selectYardTemplateName(yardTemplate)
    yardTemp.clickDeleteButton()
})

Then ('The user adjust the capacity for some yard areas', ()=>{
   
    yardTemp.adjustCapacityGeneric(Cypress.env('adjustYardCapacityGenericETSOAK'),'74', '07', '08', '50')

})

Then ('The user adjust the capacity for single yard area {string} multiple time windows', (yardArea)=>{
    
    yardTemp.singleYardAreaMultiWindow(yardArea, '07', '12', '50' )
})

Then ('The user adjust the capacity {string} for single time windows {string} multiple yard areas', (capacity, timeSlot)=>{
  
    yardTemp.singleWindowMultiYardArea(capacity, timeSlot)


})


Then ('The user Copy the exisiting Yard Template {string} to create a new tmplate {string}', (existingTemplate, newTemplate )=>{
    
    yardTemp.CopyFromTemplate(existingTemplate, newTemplate)


})

Then ('The user adjust the capacity randomly with some yard area and time slots', ()=>{
    //Example : yardTemp.adjustCapacitySingleCell('capacity')
    yardTemp.adjustCapacitySingleCell('333')


})



