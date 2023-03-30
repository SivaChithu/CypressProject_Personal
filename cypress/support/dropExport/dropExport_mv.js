import { MultiVisit } from '../pages/multiVisit'
import { Given } from '@badeball/cypress-cucumber-preprocessor'

const multiVisit = new MultiVisit()

//Drop Export=XD
//By selecting file from explorer
Given(
    'The user creates a new Drop Export Multi Visit for ETSOAK By selecting file',
    () => {
        multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
        multiVisit.selectTerminal(Cypress.env('terminal'))
        multiVisit.selectMove('DROP EXPORT')
        multiVisit.selectMaxItems('XD')
        multiVisit.selectFileInput('XD', 'ExcelData_ref.csv')
        multiVisit.selectSubmit('XD')
        multiVisit.selectSaveAll()
    }
)
//By entering value in text field
Given('The user creates a new Drop Export Multi Visit for ETSOAK', () => {
    let booking = Cypress.env('multiVisitReference')
    Cypress.env('bookingNums', booking)
    multiVisit.selectTruckingCompany(Cypress.env('truckingCompany'))
    multiVisit.selectTerminal(Cypress.env('terminal'))
    multiVisit.selectMove('DROP EXPORT')
    multiVisit.selectMaxItems('XD')
    multiVisit.enterBookingNums('XD')
    multiVisit.selectSubmit('XD')
    multiVisit.selectSaveAll()
})
