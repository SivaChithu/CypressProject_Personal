import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
/* eslint-disable cypress/no-unnecessary-waiting */
const multiVisit = new MultiVisit()

//Drop Export=XD
//By selecting file from explorer
Given(
    'The user creates a new Drop Export Multi Visit By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('DROP EXPORT')
        multiVisit.selectMaxItems('XD')
        multiVisit.selectFileInput('XD', 'ExcelData_ref.txt', 'bookingNumber')
        multiVisit.selectSubmit('XD')
        multiVisit.selectSaveAll()
    }
)

//By entering value in text field
Given('The user creates a new Drop Export Multi Visit for ETSOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EXPORT')
    multiVisit.selectMaxItems('XD')
    multiVisit.enterBookingNums('XD','ETSOAKXD')
    multiVisit.selectSubmit('XD')
    multiVisit.selectSaveAll()
})

Given('The user creates a new Drop Export Multi Visit for PCT', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EXPORT')
    multiVisit.selectMaxItems('XD')
    multiVisit.enterBookingNums('XD','PCTXD')
    multiVisit.selectSubmit('XD')
    multiVisit.selectSaveAll()
})

Given('The user creates a new Drop Export Multi Visit for TRPOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EXPORT')
    multiVisit.selectMaxItems('XD')
    multiVisit.enterBookingNums('XD','TRPOAKXD')
    multiVisit.selectSubmit('XD')
    multiVisit.selectSaveAll()
    multiVisit.verifyMassEditMessage()
})

Given('The user creates a new Drop Load Multi Visit in GBCDF', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP FULL')
    multiVisit.enterBookingNums('OD','GBCDFOD')
    multiVisit.submitForm()
    multiVisit.enterContainerNumMassEditScreenGW('GBCDFOD')
  cy.wait(5000)
    multiVisit.selectSizeTypeMassEditGW()
    multiVisit.selectNewSlotAppointment()
    cy.wait(3000)
    multiVisit.selectSaveAll()
})
