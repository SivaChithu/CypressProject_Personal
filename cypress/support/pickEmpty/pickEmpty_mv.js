import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const multiVisit = new MultiVisit()

//Pick Empty=MP
//By selecting file from explorer
Given(
    'The user creates a new Pick Empty Multi Visit for ETSOAK By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('PICK EMPTY')
        multiVisit.selectMaxItems('MP')
        multiVisit.selectFileInput('MP', 'ExcelData_ref.csv')
        multiVisit.selectSubmit('MP')
        multiVisit.selectSaveAll()
    }
)
//By entering value in text field
Given('The user creates a new Pick Empty Multi Visit for ETSOAK', () => {
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('PICK EMPTY')
    multiVisit.selectMaxItems('MP')
    multiVisit.enterBookingNums('MP')
    multiVisit.selectSubmit('MP')
    multiVisit.selectSaveAll()
})
