import { AddVisit } from '../pages/addVisit'
import { And } from 'cypress-cucumber-preprocessor/steps'
import { CommonFunctions } from '../common/common-functions'

const addVisit = new AddVisit()
const common = new CommonFunctions()

And('The user creates a new Pick Import Visit', () => {
    let container
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    addVisit.selectTerminal(Cypress.env('terminal'))
    addVisit.selectMovetype('Pick Import')
    container = addVisit.randomContainer()
    common.postContainer(container)
    addVisit.enterContainer(container)
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit(0)
})
