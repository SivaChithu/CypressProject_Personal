import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'

const addVisit = new AddVisit()
const common = new CommonFunctions()

Given('The user creates a new Drop Dray Visit for ETSOAK', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectSingleDropMove()
    addVisit.selectMovetype('Drop Dray')
    common.postContainer()
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
