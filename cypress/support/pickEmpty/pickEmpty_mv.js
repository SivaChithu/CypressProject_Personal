import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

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