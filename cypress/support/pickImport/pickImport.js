import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'

const addVisit = new AddVisit()
const common = new CommonFunctions()

Given('The user creates a new Pick Import Visit for ETSOAK', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Import')
    common.postContainer()
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Import Visit for PCT', () => {
    let container = addVisit.randomContainer()
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Import')
    common.postContainer()
    addVisit.enterContainer()
    addVisit.enterTruckPlate(Cypress.env('plate'))
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
