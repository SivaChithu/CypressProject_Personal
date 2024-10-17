/* eslint-disable cypress/no-unnecessary-waiting */
import { Before } from '@badeball/cypress-cucumber-preprocessor'
import { Login } from '../pages/Login.js'
import { MovesView } from '../pages/movesView.js'
import { Menu } from '../pages/Menu.js'
import { Menugw } from '../pages/Menugw.js'
import { menueModalTerminalSite } from '../pages/menueModalTerminalSite.js'

let login = new Login()
const move = new MovesView()
const menu = new Menu()
const menugw = new Menugw()
const menueModalTerminal = new menueModalTerminalSite()

// this will only get called before scenarios tagged with @foo
Before({ tags: '@visits' }, () => {
    login.login()
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItemEmodalCommunityPortal('My Appointments')
    move.validatePage('My Appointments')
})

Before({ tags: '@MyAppointments' }, () => {
    login.logineModal()
    cy.wait(5000)
})

Before({ tags: '@gwmove' }, () => {
    login.loginGW('User Profile')
    menugw.displayMenu()
   menugw.selectMenuItem('APPOINTMENTS')
   menugw.selectMenuSubItemAppointments('MY APPOINTMENTS')
   move.validatePage('My Appointments')
})

Before({ tags: '@gwmulti' }, () => {
    login.loginGW('User Profile')
    menugw.displayMenu()
    menugw.selectMenuItem('APPOINTMENTS')
    menugw.selectMenuSubItemAppointments('MY APPOINTMENTS')
    move.validatePage('My Appointments')
})

Before({ tags: '@addappt' }, () => {
    login.logineModal()
  //  menu.selectMenuSubItemEmodal('ADD APPOINTMENT')
})

Before({ tags: '@YardTemplateeModal' }, () => {
  login.logineModalTerminal('Administration')
  menueModalTerminal.displayMenueModalTerminal()
  menueModalTerminal.selectMenuItemeModalTerminal('Terminal Services 2.0')
  menueModalTerminal.selectMenuSubItemAppointmentseModalTerminal('Yard Template')
})


Before({ tags: '@SlotSchedule' }, () => {
  login.logineModalTerminal('Administration')
  menueModalTerminal.displayMenueModalTerminal()
  menueModalTerminal.selectMenuItemeModalTerminal('Terminal Services 2.0')
  menueModalTerminal.selectNewSlotSchedule(' SLOT SCHEDULE ') 

})
