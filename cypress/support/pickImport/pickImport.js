import { AddVisit } from '../pages/addVisit'
import { And } from 'cypress-cucumber-preprocessor/steps'

const addVisit = new AddVisit()

And('The user creates a new Pick Import Visit', () => {
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany('hoatram2')
    addVisit.selectTerminal('ETSLAX')
    addVisit.selectMovetype('Pick Import')
    addVisit.enterContainer('JMVP8471514')
    addVisit.enterPIN('9351')
    addVisit.enterOriginAddress()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit(0)
})
