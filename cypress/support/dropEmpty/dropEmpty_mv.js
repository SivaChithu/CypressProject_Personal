/* eslint-disable cypress/no-unnecessary-waiting */
import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'



const multiVisit = new MultiVisit()

//Drop Empty=MD
//By selecting file from explorer
Given('The user creates a new Drop Empty Multi Visit By selecting file', () => {
    multiVisit.clickMultiVisit()
    cy.wait(5000)
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
    multiVisit.selectFileInput('MD', 'ExcelData_cntrETSOAK.txt', 'container')
    multiVisit.selectSubmit('MD')
    multiVisit.selectSaveAll()
})

//By entering value in text field
Given('The user creates a new Drop Empty Multi Visit for ETSOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
    multiVisit.enterRandomContainerNums('MD', 'ETSOAK')
    multiVisit.selectSubmit('MD')
    multiVisit.selectSaveAll()

})

Given('The user creates a new Drop Empty Multi Visit for PCT', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
    multiVisit.enterRandomContainerNums('MD', 'PCT')
    multiVisit.selectSubmit('MD')
    multiVisit.selectSaveAll()

})

Given('The user creates a new Drop Empty Multi Visit for TRPOAK', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
 //   multiVisit.enterRandomContainerNums('MD', 'TRPOAK')
    multiVisit.enterContainerNums('MD','TRPOAKMD')
    multiVisit.selectSubmit('MD')
 //   addVisit.enterISO()
    multiVisit.enterPlateNumMassEditScreen('TSR81')
    cy.wait(5000)
    multiVisit.enterShippingLineMassEditN4()
    cy.wait(5000)
    multiVisit.enterIsoMassEditN4()
    cy.wait(5000)
    multiVisit.selectSizeTypeMassEditN4()
    cy.wait(5000)
    multiVisit.selectNewSlotAppointment()
    multiVisit.selectNewSlotAppointment()
    multiVisit.selectSaveAll()
    multiVisit.verifyMassEditMessage()

})


Given('The user creates a new Drop Empty Multi Visit in GBCDF', () => {
    multiVisit.clickMultiVisit()
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
    multiVisit.enterBookingNums('ED','GBCDFED')
    multiVisit.submitForm()
  //  multiVisit.enterContainerNumMassEditScreenGW('GBCDFED')
  cy.wait(7000)
    multiVisit.selectNewSlotAppointment()
    cy.wait(3000)
    multiVisit.selectSaveAll()
})
