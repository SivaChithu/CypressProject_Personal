import { AddVisit } from '../pages/addVisit'
import { And } from 'cypress-cucumber-preprocessor/steps'
import { CommonFunctions } from '../common/common-functions'
import { VisitsView } from '../pages/visitsView'

const addVisit = new AddVisit()
const common = new CommonFunctions()
const visit = new VisitsView()

And('The user creates a new Pick Empty Visit', () => {
    let bookingNumber, container
    addVisit.clickAddVisit()
    addVisit.selectTruckingCompany('hoatram2')
    addVisit.selectTerminal('ETSLAX')
    addVisit.selectMovetype('Pick Empty')
    bookingNumber = common.randomBookingNumber()
    common.postBookingNumber(bookingNumber)
    addVisit.enterReference(bookingNumber)
    addVisit.enterOriginAddress()
    container = addVisit.randomContainer()
    common.postContainer(container)
    addVisit.enterContainer(container)
    addVisit.selectSlotAppointment(1)
    addVisit.validateSaveButtons()
    addVisit.saveAndCloseVisit(0)
})

And(
    'The Appointment is displayed with {string} status for Pick Empty',
    (status) => {
        visit.validateTicketNumber()
        visit.validateStatus(status, 1)
    }
)
