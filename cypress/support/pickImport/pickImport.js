import { CommonFunctions } from '../common/common-functions'
import { AddVisit } from '../pages/addVisit'
import { And } from 'cypress-cucumber-preprocessor/steps'

let commonFunctions = new CommonFunctions()
let addVisit = new AddVisit()

And(
    'the user type the information for Pick Import with this {string}',
    (containerNumber) => {
        addVisit.typeContainerNumber(containerNumber)
        commonFunctions.loadingConfirmation()
        cy.get("input[ng-model='move.PIN_Num']").focus().blur()
        addVisit.selectSlotAppointment()
        commonFunctions.loadingConfirmation()
    }
)

And('the user select {string} terminal', (terminalName) => {
    addVisit.selectTerminal(terminalName)
    commonFunctions.loadingConfirmation()
})
