/* eslint-disable cypress/no-unnecessary-waiting */
import { Before } from '@badeball/cypress-cucumber-preprocessor'
import { Login } from '../pages/Login'
import { MovesView } from '../pages/movesView'
import { Menu } from '../pages/Menu'
import { Menugw } from '../pages/Menugw'

let login = new Login()
const move = new MovesView()
const menu = new Menu()
const menugw = new Menugw()

// this will only get called before scenarios tagged with @foo
Before({ tags: '@visits' }, () => {
    login.login()
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItemEmodalCommunityPortal('PREGATE VISITS')
    move.validatePage('PREGATE VISITS')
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
