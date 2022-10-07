import { Login } from '../pages/Login'
import { Menu } from '../pages/Menu'
import { CommonFunctions } from '../common/common-functions'
import { Given, When } from 'cypress-cucumber-preprocessor/steps'

let login = new Login()
let commonFunctions = new CommonFunctions()
const menu = new Menu()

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
