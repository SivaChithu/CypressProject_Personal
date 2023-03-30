import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const multiVisit = new MultiVisit()

//Drop Empty=MD
//By selecting file from explorer
Given(
    'The user creates a new Drop Empty Multi Visit for ETSOAK By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('DROP EMPTY')
        multiVisit.selectFileInput('MD', 'ExcelData_cntr.csv')
        multiVisit.selectSubmit('MD')
        multiVisit.selectSaveAll()
    }
)
//By entering value in text field
Given('The user creates a new Drop Empty Multi Visit for ETSOAK', () => {
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EMPTY')
    multiVisit.enterRandomContainerNums('MD')
    multiVisit.selectSubmit('MD')
    multiVisit.selectSaveAll()
})
