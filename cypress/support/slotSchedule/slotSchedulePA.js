import { slotSchedule } from '../pages/slotSchedule'
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor'
/* eslint-disable cypress/no-unnecessary-waiting */
const slotSched = new slotSchedule()

Given ('The user Navigates to PCT terminal site', ()=>{
    cy.wait(3000)
    slotSched.VerifyPageHeader()
    slotSched.VerifyTerminalName()

})

Then ('The user selects the move type {string}', (moveType)=>{
    slotSched.selectMoveType(moveType)
})


Then ('The user Navigates to the add time slots pop-up of {string} Schedule', (move)=>{
    slotSched.addTimeSlotsNavigation(move)
})


Then ('The user selects the New slot {string} to {string}', (From, To)=>{
    slotSched.newSlotAddTimeSlotsPopUp(From, To)
})

Then ('The user selects the {string} Slot', (slot)=>{
    slotSched.copyFromSlotAddTimeSlotsPopUp(slot)
})

Then ('The user verifies the summary and click Submit for {string} move', (move)=>{
    slotSched.summaryAddTimeSlotsPopUp(move)
})

