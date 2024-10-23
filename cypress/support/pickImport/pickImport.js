/* eslint-disable cypress/no-unnecessary-waiting */
import { AddVisit } from '../pages/addVisit'
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor'
import { CommonFunctions } from '../common/common-functions'

const addVisit = new AddVisit()
const common = new CommonFunctions()

Given('The user creates a new Pick Import Visit for ETSOAK', () => {
    let container = Cypress.env('pickImportContainerNumber')
    Cypress.env('container', container)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    //   cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    //  cy.wait(5000)
    addVisit.selectMovetype('Pick Import')
    //   cy.wait(5000)
    addVisit.enterContainer()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
Given(
    'Complete a Pick Import appointment with GroupCode Visit for ETSOAK',
    () => {
        let groupcode = Cypress.env('pickImportGroupcodeNumber')
        Cypress.env('groupcode', groupcode)
        addVisit.clickAddVisit()
        addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        //   cy.wait(5000)
        addVisit.selectTerminal(Cypress.env('terminal'))
        //   cy.wait(5000)
        addVisit.selectMovetype('Pick Import')
        //  cy.wait(5000)
        addVisit.enterGroupcode()
        addVisit.selectSlotAppointment(1)
        addVisit.validateSaveButtons()
        addVisit.saveAndCloseVisit()
    }
)

Given('The user creates a new Pick Import Visit for PCT', () => {
    let pickImport = Cypress.env('container') //pickImport
    Cypress.env('container', pickImport) //pickImport.container
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Import')
    cy.wait(5000)
    addVisit.enterContainer()
    addVisit.enterTruckPlate(Cypress.env('plate'))
    cy.wait(5000)
    common.loadingConfirmation()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Load Visit for GBCDF', () => {
    let pickLoad = Cypress.env('pickLoad')
    let booking = pickLoad.reference
    let container = pickLoad.container
    Cypress.env('container', container)
    Cypress.env('bookingNumber', booking)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    // cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    //  cy.wait(5000)
    addVisit.selectMovetype('Pick Load')
    // cy.wait(6000)
    addVisit.enterReferenceGW(booking)
    //  cy.wait(5000)
    addVisit.enterContainerGW(container)
    // cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(5000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
    //  addVisit.storeTicketFromPopUpGW()
})

Given('The user creates a new Pick Load Twin Visit for GBCDF', () => {
    let pickLoadTwin = Cypress.env('pickLoadTwin')
    let booking1 = pickLoadTwin.reference1
    let container1 = pickLoadTwin.container1
    let booking2 = pickLoadTwin.reference2
    let container2 = pickLoadTwin.container2
    Cypress.env('bookingNumber', booking1)
    Cypress.env('container', container1)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Load')
    cy.wait(6000)
    addVisit.enterReferenceGW(booking1)
    cy.wait(5000)
    addVisit.enterContainerGW(container1)
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(8000)
    addVisit.selectTwinPickMove()
    cy.wait(5000)
    addVisit.selectSecondMovetype('Pick Load')
    cy.wait(6000)
    addVisit.enterReferenceGW(booking2)
    cy.wait(5000)
    addVisit.enterContainerGW(container2)
    cy.wait(5000)
    addVisit.enterTruckPlate()
    addVisit.selectSlotAppointment(1)
    cy.wait(8000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})

Given('The user creates a new Pick Import Visit for TRPOAK', () => {
    let containerImport = Cypress.env('pickImport')
    let container1 = containerImport.container
    Cypress.env('container', container1)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectMovetype('Pick Import')
    cy.wait(5000)
    addVisit.enterContainer()
    cy.wait(5000)
    addVisit.enterTruckPlate(Cypress.env('plate'))
    cy.wait(5000)
    addVisit.selectSlotAppointment(1)
    cy.wait(5000)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
Given('The user creates a new Pick Import Twin Visit for ETSOAK', () => {
    let pickImportTwin = Cypress.env('pickImportTwin')
    let container1 = pickImportTwin.container1
    let container2 = pickImportTwin.container2
    Cypress.env('container', container1)
    Cypress.env('container', container2)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectTwinPickMove()
    cy.wait(5000)
    addVisit.selectMovetype('Pick Import')
    addVisit.enterTwinContainer(container1)
    cy.wait(5000)
    addVisit.selectSecondMovetype('Pick Import')
    cy.wait(5000)
    addVisit.enterTwinContainer(container2)
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})
Given('The user creates a new Pick Import Twin Visit for PCT', () => {
    let pickImportTwin = Cypress.env('pickImportTwin')
    let container1 = pickImportTwin.container1
    let container2 = pickImportTwin.container2
    Cypress.env('container', container1)
    Cypress.env('container', container2)
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    cy.wait(5000)
    addVisit.selectTerminal(Cypress.env('terminal'))
    cy.wait(5000)
    addVisit.selectTwinPickMove()
    cy.wait(5000)
    addVisit.selectMovetype('Pick Import')
    addVisit.enterTwinContainer(container1)
    cy.wait(5000)
    common.loadingConfirmation()
    addVisit.selectSecondMovetype('Pick Import')
    cy.wait(5000)
    addVisit.enterTwinContainer(container2)
    cy.wait(8000)
    common.loadingConfirmation()
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit()
})



Then('The User Creates a Pick full Visit for PCT terminal using the container {string}',(container) =>{
     let PCT = 'Pacific Container Terminal'
        // addVisit.clickAddVisit()
        cy.wait(5000)
        addVisit.selectTerminal(PCT)
        addVisit.enterpickfullcontainer(container)
        addVisit.clickfirstnext()
        addVisit.clicksecondnext()
        addVisit.clicksubmit()

        cy.wait(10000)


})


