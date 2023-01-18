import { Before } from '@badeball/cypress-cucumber-preprocessor'
import { Login } from '../pages/Login'
import { MovesView } from '../pages/movesView'
import { Menu } from '../pages/Menu'

let login = new Login()
const move = new MovesView()
const menu = new Menu()

// this will get called before each scenario
Before(() => {
    login.login()
    menu.displayMenu()
    menu.selectMenuItem('EMODAL COMMUNITY PORTAL')
})

// this will only get called before scenarios tagged with @foo
Before({ tags: '@visits' }, () => {
    menu.selectMenuSubItem1('PREGATE VISITS')
    move.validatePage('PREGATE VISITS')
})

Before({ tags: '@moves' }, () => {
    menu.selectMenuSubItem1('PREGATE MOVES')
    move.validatePage('PREGATE MOVES')
})
