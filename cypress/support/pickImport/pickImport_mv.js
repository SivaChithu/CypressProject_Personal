import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const multiVisit = new MultiVisit()

//Pick Import=IP
//By selecting file from explorer
Given(
    'The user creates a new Pick Import Multi Visit for ETSOAK By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('PICK IMPORT')
        multiVisit.selectFileInput('IP', 'ExcelData_cntr.csv')
        multiVisit.selectSubmit('IP')
        multiVisit.selectSaveAll()
    }
)
//By entering value in text field
Given('The user creates a new Pick Import Multi Visit for ETSOAK', () => {
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK IMPORT')
    multiVisit.enterContainerNums('IP')
    multiVisit.selectSubmit('IP')
    multiVisit.selectSaveAll()
})
