import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'
/* eslint-disable cypress/no-unnecessary-waiting */
const multiVisit = new MultiVisit()

//Pick Import=IP
//By selecting file from explorer
Given(
    'The user creates a new Pick Import Multi Visit By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('PICK IMPORT')
        multiVisit.selectFileInput('IP', 'ExcelData_cntr.txt', 'container')
        multiVisit.selectSubmit('IP')
        multiVisit.selectSaveAll()
    }
)
//By entering value in text field
Given('The user creates a new Pick Import Multi Visit for ETSOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK IMPORT')
    multiVisit.enterContainerNums('IP','ETSOAKIP')
    multiVisit.selectSubmit('IP')
    multiVisit.selectSaveAll()
})

Given('The user creates a new Pick Import Multi Visit for PCT', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK IMPORT')
    multiVisit.enterContainerNums('IP','PCTIP')
    multiVisit.selectSubmit('IP')
    multiVisit.selectSaveAll()
})

Given('The user creates a new Pick Import Multi Visit for TRPOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK IMPORT')
    multiVisit.enterContainerNums('IP','TRPOAKIP')
    multiVisit.selectSubmit('IP')
    multiVisit.selectSaveAll()
    multiVisit.verifyMassEditMessage()
})


Given('The user creates a new Pick Load Multi Visit in GBCDF', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK FULL')
    multiVisit.enterContainerNums('OP','GBCDFOP')
    multiVisit.selectSubmit('OP')
   // multiVisit.enterContainerNumMassEditScreenGW('GBCDFOP')
  cy.wait(7000)
    multiVisit.enterBookingNumMassEditScreenGW()
   cy.wait(3000)
    multiVisit.selectNewSlotAppointment()
    cy.wait(3000)
    multiVisit.selectSaveAll()
})