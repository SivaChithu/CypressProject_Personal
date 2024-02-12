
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
    //adjustCapacityGeneric(value, length, fromTime, toTime, capacity)
    yardTemp.adjustCapacityGeneric(Cypress.env('adjustYardCapacityGenericETSOAK'),'74', '07', '08', '50')

})

Then ('The user adjust the capacity for single yard area {string} multiple time windows', (yardArea)=>{
    //adjustCapacityGeneric(value, length, fromTime, toTime, capacity)
    yardTemp.singleYardAreaMultiWindow(yardArea, '07', '12', '50' )
})

Then ('The user adjust the capacity {string} for single time windows {string} multiple yard areas', (capacity, timeSlot)=>{
    //adjustCapacityGeneric(value, length, fromTime, toTime, capacity)
    yardTemp.singleWindowMultiYardArea(capacity, timeSlot)


})


Then ('The user Copy the exisiting Yard Template {string} to create a new tmplate {string}', (existingTemplate, newTemplate )=>{
    //adjustCapacityGeneric(value, length, fromTime, toTime, capacity)
    yardTemp.CopyFromTemplate(existingTemplate, newTemplate)


})



