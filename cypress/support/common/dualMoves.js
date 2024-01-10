/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const addVisit = new AddVisit()

Given(
    'The user creates a new Drop Load and Pick Empty Dual Visit for GBCDF',
    () => {
        let dualMove = Cypress.env('dropLoadPickEmptyDual')
        let booking1 = dualMove.referenceDrop1
        let container1 = dualMove.containerDrop1
        let booking2 = dualMove.referencePick2
        let container2 = dualMove.containerPick2
        Cypress.env('container', container1)
        Cypress.env('bookingNumber', booking1)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        addVisit.selectMovetype('Drop Load')
        cy.wait(6000)
        addVisit.enterReferenceGW(booking1)
        addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        cy.wait(5000)
        addVisit.enterContainerGW(container1)
        cy.wait(5000)
        addVisit.enterSealNumber(Cypress.env('sealNumber'))
        addVisit.enterWeightGW(Cypress.env('weight'))
        cy.wait(5000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.selectDualPickMove()
        cy.wait(5000)
        addVisit.enterReferenceGW(booking2)
        cy.wait(5000)
        addVisit.enterContainerGW(container2)
        cy.wait(5000)
        cy.wait(5000)
        //  addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        // cy.wait(7000)
        addVisit.enterTruckPlate()
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)

Given(
    'The user creates a new Drop Empty and Pick Load Dual Visit for GBCDF',
    () => {
        let dualMove = Cypress.env('dropEmptyPickLoadDual')
        let booking1 = dualMove.referenceDrop1
        let container1 = dualMove.containerDrop1
        let booking2 = dualMove.referencePick2
        let container2 = dualMove.containerPick2
        Cypress.env('container', container1)
        Cypress.env('bookingNumber', booking1)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        addVisit.selectMovetype('Drop Empty')
        cy.wait(6000)
        addVisit.enterReferenceGW(booking1)
        addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        cy.wait(5000)
        addVisit.enterContainerGW(container1)
        cy.wait(7000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.selectDualPickMove()
        cy.wait(7000)
        addVisit.selectSecondMovetype('Pick Load')
        cy.wait(7000)
        addVisit.enterReferenceGW(booking2)
        cy.wait(7000)
        addVisit.enterContainerGW(container2)
        cy.wait(7000)
        // addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        // cy.wait(7000)
        addVisit.enterTruckPlate()
        cy.wait(7000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)

Given(
    'The user creates a new Drop Load and Pick Load Dual Visit for GBCDF',
    () => {
        let dualMove = Cypress.env('dropLoadPickLoadDual')
        let booking1 = dualMove.referenceDrop1
        let container1 = dualMove.containerDrop1
        let booking2 = dualMove.referencePick2
        let container2 = dualMove.containerPick2
        Cypress.env('container', container1)
        Cypress.env('bookingNumber', booking1)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        addVisit.selectMovetype('Drop Load')
        cy.wait(6000)
        addVisit.enterReferenceGW(booking1)
        addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        cy.wait(5000)
        addVisit.enterContainerGW(container1)
        cy.wait(5000)
        addVisit.enterSealNumber(Cypress.env('sealNumber'))
        addVisit.enterWeightGW(Cypress.env('weight'))
        cy.wait(5000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.selectDualPickMove()
        cy.wait(5000)
        addVisit.selectSecondMovetype('Pick Load')
        cy.wait(5000)
        addVisit.enterReferenceGW(booking2)
        cy.wait(5000)
        addVisit.enterContainerGW(container2)
        cy.wait(5000)
        cy.wait(5000)
        //addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        //cy.wait(7000)
        addVisit.enterTruckPlate()
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)

Given(
    'The user creates a new Drop Export and Pick Import Dual Visit for ETSOAK',
    () => {
        let dualMove = Cypress.env('dropExportPickImportDual')
        let booking = dualMove.referenceDrop
        let container = dualMove.containerPick
        Cypress.env('container', container)
        Cypress.env('bookingNumber', booking)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        addVisit.selectMovetype('Drop Export')
        cy.wait(6000)
        addVisit.enterReferenceGW(booking)
        cy.wait(5000)
        addVisit.enterSealNumber(Cypress.env('sealNumber'))
        cy.wait(5000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.selectDualPickMove()
        cy.wait(5000)
        addVisit.selectSecondMovetype('Pick Import')
        cy.wait(5000)
        addVisit.enterContainerGW(container)
        cy.wait(5000)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)

Given(
    'The user creates a new Drop Empty and Pick Empty Dual Visit for GBCDF',
    () => {
        let dualMove = Cypress.env('dropEmptyPickEmptyDual')
        let booking1 = dualMove.referenceDrop1
        let container1 = dualMove.containerDrop1
        let booking2 = dualMove.referencePick2
        let container2 = dualMove.containerPick2
        Cypress.env('container', container1)
        Cypress.env('bookingNumber', booking1)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        cy.wait(6000)
        addVisit.enterReferenceGW(booking1)
        cy.wait(7000)
        addVisit.enterContainerGW(container1)
        cy.wait(7000)
        addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        cy.wait(7000)
        addVisit.selectDualPickMove()
        cy.wait(7000)
        addVisit.enterReferenceGW(booking2)
        cy.wait(7000)
        addVisit.enterContainerGW(container2)
        cy.wait(7000)
        addVisit.selectSizeTypeGW(Cypress.env('sizeType'))
        cy.wait(7000)
        addVisit.enterTruckPlate()
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)
Given(
    'The user creates a new Drop Export and Pick Import Dual Visit for PCT',
    () => {
        let dualMove = Cypress.env('dropExportPickImportDual')
        let booking = dualMove.referenceDrop
        let container = dualMove.containerPick
        Cypress.env('container', container)
        Cypress.env('bookingNumber', booking)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        cy.wait(5000)
        addVisit.selectSingleDropMove()
        addVisit.selectMovetype('Drop Export')
        cy.wait(6000)
        addVisit.enterReferenceGW(booking)
        cy.wait(5000)
        addVisit.enterSealNumber(Cypress.env('sealNumber'))
        cy.wait(5000)
        addVisit.selectSlotAppointment(1)
        cy.wait(8000)
        addVisit.selectDualPickMove()
        cy.wait(5000)
        addVisit.selectSecondMovetype('Pick Import')
        cy.wait(5000)
        addVisit.enterContainerGW(container)
        cy.wait(5000)
        addVisit.selectSlotAppointment(1)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)
