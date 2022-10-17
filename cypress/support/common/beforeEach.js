import { Before } from 'cypress-cucumber-preprocessor/steps'
import { Login } from '../pages/Login'
import { VisitsView } from '../pages/visitsView'
import { Menu } from '../pages/Menu'

let login = new Login()
const visit = new VisitsView()
const menu = new Menu()

// this will get called before each scenario
Before(() => {
    login.login()
})

// this will only get called before scenarios tagged with @foo
Before({ tags: '@visits' }, () => {
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItem1('PREGATE VISITS')
    visit.validatePage('PREGATE VISITS')
})

Before({ tags: '@moves' }, () => {
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
    menu.selectMenuSubItem1('PREGATE MOVES')
    visit.validatePage('PREGATE MOVES')
})
