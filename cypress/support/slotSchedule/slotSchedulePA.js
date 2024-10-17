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


