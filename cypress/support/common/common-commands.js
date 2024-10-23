/* eslint-disable cypress/no-unnecessary-waiting */
import { Login } from '../pages/Login'
import { Menu } from '../pages/Menu'
import { CommonFunctions } from '../common/common-functions'
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { AdvanceSearch } from '../pages/advanceSearch'
import { MovesView } from '../pages/movesView'
import { Action } from '../pages/action'
import { AddVisit } from '../pages/addVisit'
import { Logout } from '../pages/Logout'
import { WatchList } from '../pages/watchlist'

let login = new Login()
let commonFunctions = new CommonFunctions()
let menu = new Menu()
let advanceSearch = new AdvanceSearch()
let move = new MovesView()
let action = new Action()
let addVisit = new AddVisit()
let logout = new Logout()
let watchlist = new WatchList()

When('The user clicks on {string}', (menuItem) => {
    menu.displayMenu()
    menu.selectMenuSubItem(menuItem)
})

Given('that the user logged in the application', () => {
    login.navigate()
    login.username(Cypress.env('username'))
    login.password(Cypress.env('password'))
    login.loginButton()
    commonFunctions.loadingConfirmation()
})

When('The user searches the visit created by {string}', (option) => {
    if (option === 'CONTAINER') {
        // advanceSearch.selectContainerDropdown('Equal')
        advanceSearch.openCustomizeView()
        //  advanceSearch.selectApptStatusCustomizeView('CONFIRMED')
        advanceSearch.enterContainerNumberInCustomizeView()
        advanceSearch.applyAdvanceSearch()
        move.validateContainerNumber()
    } else if (option === 'TICKET') {
        advanceSearch.enterTicketNumberInCustomizeView()
        //advanceSearch.selectTicketDropdown('Equal')
        // advanceSearch.enterTicketNumber()
        advanceSearch.applyAdvanceSearch()
        move.validateTicketNumber()
    } else if (option == 'TICKETS') {
        advanceSearch.enterTicketNumberInCustomizeView()
        //advanceSearch.selectTicketDropdown('Equal')
        //advanceSearch.enterTicketNumber()
        advanceSearch.applyAdvanceSearch()
        move.validateTicketNumber()
    } else if (option === 'BOOKING') {
        advanceSearch.openCustomizeView()
        advanceSearch.enterReferenceNumberInCustomizeView()
        advanceSearch.applyAdvanceSearch()
        move.validateBookingNumber()
    } else if (option === 'CONTAINER RESCHEDULED') {
        advanceSearch.selectContainerDropdown('Equal')
        advanceSearch.enterContainerNumber()
        advanceSearch.submitAdvanceSearch()
        move.validateContainerNumber()
    } else if (option === 'GROUPCODE') {
        advanceSearch.enterGroupcodeNumberInCustomizeView()
        advanceSearch.applyAdvanceSearch()
        move.validateGroupcodeNumber()
    }

    //move.storeTicketNumber()
})

/* When(
    'The user filters by Move Status {string} in advance search',
    (moveStatus) => {
        advanceSearch.displayToolBoxSearch()
        advanceSearch.openAdvanceSearch()
        cy.wait(3000)
        advanceSearch.selectMoveStatusDropdown('Equal')
        advanceSearch.selectMoveStatusValue(moveStatus)
        advanceSearch.submitAdvanceSearch()
        move.storeTicketNumber()
    }
) */

Then(
    'The user filters by Move Type {string} in advance search',
    (moveStatus) => {
        advanceSearch.displayToolBoxSearch()
        advanceSearch.openAdvanceSearch()
        cy.wait(3000)
        advanceSearch.selectMoveTypeDropdown('Equal')
        advanceSearch.selectMoveTypeValue(moveStatus)
        advanceSearch.submitAdvanceSearch()
        cy.wait(1500)
        move.storeTicketNumber()
        cy.wait(1500)
    }
)
When('The user searches {string}', (option) => {
    // advanceSearch.submitQuickSearch()
    //  cy.wait(5000)
    if (option === 'CONTAINER') {
        advanceSearch.submitQuickSearch(Cypress.env('container'))
        move.validateContainerNumber()
    } else if (option === 'TICKET') {
        advanceSearch.selectTicketDropdown('Equal')
        advanceSearch.submitQuickSearch(Cypress.env('ticket'))
        move.validateTicketNumber()
    } else if (option === 'BOOKING') {
        advanceSearch.submitQuickSearch(Cypress.env('bookingNumber'))
        move.validateBookingNumber()
    }
})

Then('The ticket number is stored', () => {
    move.storeTicketNumber()
})

Then('The user resets the filters', () => {
    move.resetFilters()
})

Then('The Appointment is displayed with {string} status', (status) => {
    //  cy.wait(2000)
    move.validateStatus(status)
})

Then(
    'the user reload the page to wait TOS Confirmation to get {string}',
    (status) => {
        move.waitVBSStatus(status)
    }
)

Then('the user reload the page to wait TOS Confirmation', () => {
    //  cy.wait(12000)
    move.waitVBSStatus()
    cy.wait(5000)
})
Then(
    'The DualAppointments are displayed with {string} and {string} status',
    (statusVBS1, statusVBS2) => {
        cy.wait(8000)
        move.validateDualStatus(statusVBS1, statusVBS2)
        move.storeTicketNumber()
    }
)
Then(
    'The Appointments are displayed with {string} and {string} status',
    (statusVBS, statusTOS) => {
        //   cy.wait(2000)
        move.validateTwoStatus(statusVBS, statusTOS)
        move.storeTicketNumber()
    }
)
Then(
    'The Appointments are displayed with {string} and {string} and {string} status',
    (statusVBS1, statusVBS2, statusTOS) => {
        //  cy.wait(2000)
        move.validateTwoStatus_RB(statusVBS1, statusVBS2, statusTOS)
        move.storeTicketNumber()
    }
)
Then('The user cancels the appointment', () => {
    move.checkAllMyApps()
    action.openActionDropDown()
    action.cancelVisit()
    action.confirmCancel(true)
})

Then(
    'The user {string} the visit by {string} in the same day',
    (editType, option) => {
        if (editType === 'EDIT') {
            move.checkSingleAppt()
            action.openActionDropDown()
            action.editVisits()
        } else if (editType === 'REBOOK' || editType === 'REBOOKGW') {
            move.checkSingleAppt()
            action.openActionDropDown()
            action.rebookVisit()
        }
        if (option === 'SLOT') {
            if (editType === 'REBOOK') {
                addVisit.selectNewSlotAppointment(1)
            } else if (editType === 'REBOOKGW') {
                addVisit.selectNewSlotAppointmentGW(1)
                //  cy.wait(5000)
            } else {
                addVisit.changeSlotAppointmentSameDay()
            }
        } else if (option === 'DATE') {
            addVisit.DatePickerCurrentDay()
        }

        addVisit.saveAndCloseVisit(1)
    }
)

Then(
    'The user performs a new search to the last visit by {string}',
    (option) => {
        //  advanceSearch.openAdvanceSearch()
        //   advanceSearch.clearAdvanceSearch()
        advanceSearch.openCustomizeView()
        //  cy.wait(5000)
        if (option === 'TICKET') {
            advanceSearch.enterContainerNumber()
            advanceSearch.applyAdvanceSearch()
            move.validateContainerNumber()
        } else if (option === 'CONTAINER') {
            advanceSearch.selectContainerDropdown('Equal')
            advanceSearch.enterContainerNumber()
        } else if (option === 'BOOKING') {
            advanceSearch.selectBookingDropdown('Equal')
            advanceSearch.enterBookingNumber()
        }
        advanceSearch.submitAdvanceSearch()
    }
)

Then('The user reschedule the visit by {string} in different day', (option) => {
    move.checkSingleAppt()
    action.openActionDropDown()
    action.editVisits()
    if (option === 'SLOT') {
        addVisit.changeSlotAppointmentAnotherDay()
    } else if (option === 'DATE') {
        addVisit.changeDateAppointmentAnotherDay()
    }
    addVisit.saveAndCloseVisit()
    // move.storeTicketNumber()
})

When('The user reload the page with defaultview', () => {
    advanceSearch.selectDefaultView('Default View')
})
Then('The user logged out the application', () => {
    logout.logoutSteps()
})

Then('The Ticket number is stored from the Pop-up', () => {
    addVisit.storeTicketFromPopUpGW()
    // cy.wait(5000)
})

Then('The user reload the page to wait for ASB Confirmation', () => {
    //  cy.wait(3000)
    move.waitASBStatus()
})

Then('The Container number is displaying in the Container watchlist', () => {
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItemEmodalCommunityPortal('CONTAINERS')
    watchlist.openAdvanceSrchInWatchlist()
    watchlist.srchContainerInWatchList()
    watchlist.verifyContainerInWatchlist()
})

Then('The Booking number is displaying in the Booking watchlist', () => {
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItemEmodalCommunityPortal('BOOKINGS')
    watchlist.openAdvanceSrchInWatchlist()
    watchlist.srchBookingInWatchList()
    watchlist.verifyBookingInWatchlist()
})

Then('The GroupCode number is displaying in the GroupCode watchlist', () => {
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItemEmodalCommunityPortal('GROUP CODES')
    watchlist.openAdvanceSrchInWatchlist()
    watchlist.srchGroupCodeInWatchList()
    watchlist.verifyGroupCodeInWatchlist()
})

Then('the user log out from the Container watchlist', () => {
    //  cy.wait(5000)
    logout.logoutFromContainersWatchlist()
})

Then('The user goes to the Pregate Moves screen', () => {
    menu.displayMenuPregateMoves()
    menu.selectMenuSubItemEmodal('PREGATE MOVES')
    //  cy.wait(5000)
})

When(
    'The user searches the visit created by {string} with MultiVisit',
    (option) => {
        advanceSearch.displayToolBoxSearch()
        advanceSearch.openAdvanceSearch()
        //    cy.wait(5000)
        if (option === 'CONTAINERS') {
            advanceSearch.enterContainerNumber()
            advanceSearch.selectContainerDropdown('In')
        } else if (option === 'BOOKINGS') {
            advanceSearch.selectBookingDropdown('In')
            advanceSearch.enterBookingNumber()
        }
        advanceSearch.submitAdvanceSearch()
        //  cy.wait(5000)
    }
)
When('The user sorts the appointment', () => {
    advanceSearch.selectSortBy()
})
Then('The user sorts the appointment order', () => {
    advanceSearch.selectOrder()
})
When('User Creates a customview', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectDates()
    advanceSearch.selectApptStatusCustomizeView('All')
    advanceSearch.applyAdvanceSearch()
    advanceSearch.saveCustomizeView()
    advanceSearch.nameCustomizeView()
})
Then('User Delete the created customview', () => {
    advanceSearch.selectView(Cypress.env('nameOfView'))
    advanceSearch.openCustomizeView()
    advanceSearch.deleteCustomizeView()
})
When('User selects DefaultView', () => {
    advanceSearch.selectView('Default View', { force: true })
    advanceSearch.openCustomizeView()
})
Then('User verify From and To dates', () => {
    advanceSearch.verifyDates()
})
Then('User verify From and To dates_GW', () => {
    advanceSearch.verifyDates_ddmmyyyy()
})
Then('User Searches data by selecting a Terminal', () => {
    advanceSearch.selectTerminal('GBCDF')
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyTerminalResult('GBCDF')
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a TruckingCompany', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectTruckingCompany(Cypress.env('truckingCompany'))
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyTruckingCompanyResult()
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a MoveType', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectMoveType('DROP EMPTY')
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyMoveTypeResult('DROP EMPTY')
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a ISO', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectISO(Cypress.env('iso'))
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyISOResult(Cypress.env('iso'))
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a CheckedIn', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectCheckIn('YES')
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyCheckInResult('YES')
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a SingleOrDual', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectVisitType('SINGLE')
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyVisitResult()
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by entering a TruckPlate', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.enterTruckPlateDetails(Cypress.env('plate'))
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyTruckplateResult(Cypress.env('plate'))
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by entering a Line', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.enterLineDetails(Cypress.env('line'))
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifyLineResult(Cypress.env('line'))
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})
Then('User Searches data by selecting a SIZETYPE', () => {
    advanceSearch.openCustomizeView()
    advanceSearch.selectSIZETYPE(Cypress.env('sizeType'))
    advanceSearch.applyAdvanceSearch()
    advanceSearch.verifySIZETYPEResult(Cypress.env('sizeType'))
    cy.wait(8000)
    cy.reload()
    cy.wait(10000)
})

// /*temporary solution*/
// Then('The user searches the cancelled visit {string}', (option) => {
//     advanceSearch.openCustomizeView()
//     cy.wait(5000)
//     advanceSearch.selectCancelApptStatus()
//     cy.wait(5000)
//     if (option === 'CONTAINER') {
//         // advanceSearch.selectContainerDropdown('Equal')
//         advanceSearch.enterContainerNumberInCustomizeView()
//         advanceSearch.applyAdvanceSearch()
//         move.validateContainerNumber()
//     } else if (option === 'TICKET') {
//         advanceSearch.selectTicketDropdown('Equal')
//         advanceSearch.enterTicketNumber()
//         advanceSearch.submitAdvanceSearch()
//         move.validateTicketNumber()
//     } else if (option == 'TICKETS') {
//         advanceSearch.selectTicketDropdown('Equal')
//         advanceSearch.enterTicketNumber()
//         advanceSearch.submitAdvanceSearch()
//         move.validateTicketNumbers()
//     } else if (option === 'BOOKING') {
//         advanceSearch.enterReferenceNumberInCustomizeView()
//         advanceSearch.applyAdvanceSearch()
//         move.validateBookingNumber()
//     } else if (option === 'CONTAINER RESCHEDULED') {
//         advanceSearch.selectContainerDropdown('Equal')
//         advanceSearch.enterContainerNumber()
//         advanceSearch.submitAdvanceSearch()
//         move.validateContainerNumber()
//     }
//})

When(
    'The user searches the visit created by {string} in customize view for trpoak',
    (option) => {
        advanceSearch.openCustomizeView()
        //       cy.wait(5000)

        if (option === 'CONTAINER') {
            // advanceSearch.selectContainerDropdown('Equal')
            //          cy.wait(5000)
            advanceSearch.selectApptStatusCustomizeView('CONFIRMED')
            advanceSearch.enterContainerNumberInCustomizeView()
            advanceSearch.applyAdvanceSearch()
            move.validateContainerNumber()
        } else if (option === 'TICKET') {
            advanceSearch.selectTicketDropdown('Equal')
            advanceSearch.enterTicketNumber()
            advanceSearch.submitAdvanceSearch()
            move.validateTicketNumber()
        }
    }
)

Then('The user filters by Move Status {string} in advance search', (option) => {
    //   cy.wait(3000)
    advanceSearch.openCustomizeView()
    advanceSearch.selectApptStatusCustomizeView(option)
    //  advanceSearch.enterContainerNumberInCustomizeView()
    advanceSearch.applyAdvanceSearch()
})


Given ('The user login to the emodal hoat application using the {string} and {string}',(username, password)=>{
    login.navigate()
    login.username(username)
    login.password(password)
    login.loginButton1()
})


Then ('The user legacydivya Navigates to the add appointments screen',()=>{
    cy.wait(3000)
    menu.displayMenufrmUsrPrfl()
    menu.selectMainMenuItem('eModal Community Portal')
    menu.selectSubMenuECP('Add Appointment')
    cy.wait(3000)
})


Then ('The user legacychandan Navigates to the add appointments screen',()=>{
    cy.wait(5000)
    menu.displayMenufrmUsrPrfl()
    menu.selectMainMenuItem('eModal Community Portal')
    menu.selectSubMenuECP('Add Appointment')
    cy.wait(5000)
})

