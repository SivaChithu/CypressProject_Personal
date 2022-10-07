import { Before } from 'cypress-cucumber-preprocessor/steps'
import { Login } from '../pages/Login'
import { CommonFunctions } from './common-functions'
import { VisitsView } from '../pages/visitsView'
import { Menu } from '../pages/Menu'

let login = new Login()
let commonFunctions = new CommonFunctions()
const visit = new VisitsView()
const menu = new Menu()

// this will get called before each scenario
Before(() => {
    login.login()
    commonFunctions.loadingConfirmation()
})

// this will only get called before scenarios tagged with @foo
Before({ tags: '@visits' }, () => {
    menu.displayMenu()
    menu.selectMenuSubItem('Pregate Visits')
    visit.validatePage('PREGATE VISITS')
})

Before({ tags: '@moves' }, () => {
    menu.displayMenu()
    menu.selectMenuSubItem('Pregate Moves')
    visit.validatePage('PREGATE MOVES')
})
