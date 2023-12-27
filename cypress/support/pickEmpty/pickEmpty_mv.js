import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
/* eslint-disable cypress/no-unnecessary-waiting */
const multiVisit = new MultiVisit()

//Pick Empty=MP
//By selecting file from explorer
Given('The user creates a new Pick Empty Multi Visit By selecting file', () => {
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.selectMaxItems('MP')
    multiVisit.selectFileInput('MP', 'ExcelData_ref.txt', 'bookingNumber')
    multiVisit.selectSubmit('MP')
    multiVisit.selectSaveAll()
})
//By entering value in text field
Given('The user creates a new Pick Empty Multi Visit for ETSOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.selectMaxItems('MP')
    multiVisit.enterBookingNums('MP','ETSOAKMP')
    multiVisit.selectSubmit('MP')
    multiVisit.selectSaveAll()
})
Given('The user creates a new Pick Empty Multi Visit for PCT', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.selectMaxItems('MP')
    multiVisit.enterBookingNums('MP','PCTMP')
    multiVisit.selectSubmit('MP')
    multiVisit.selectSaveAll()
})
Given('The user creates a new Pick Empty Multi Visit for TRPOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.selectMaxItems('MP')
    multiVisit.enterBookingNums('MP','TRPOAKMP')
    multiVisit.selectSubmit('MP')
    multiVisit.selectSaveAll()
    multiVisit.verifyMassEditMessage()
})

Given('The user creates a new Pick Empty Multi Visit in GBCDF', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.enterBookingNums('EP','GBCDFEP')
    multiVisit.submitForm()
    multiVisit.selectSizeTypeMassEditGW()
  //  multiVisit.enterContainerNumMassEditScreenGW('GBCDFEP')
   cy.wait(7000)
    multiVisit.selectNewSlotAppointment()
    cy.wait(3000)
    multiVisit.selectSaveAll()
})