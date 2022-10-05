import { Login } from '../pages/Login'
import { CommonFunctions } from '../common/common-functions'
import { Given } from 'cypress-cucumber-preprocessor/steps'

let login = new Login()
let commonFunctions = new CommonFunctions()

Given('that the user logged in the application', () => {
    login.navigate()
    login.username(Cypress.env('username'))
    login.password(Cypress.env('password'))
    login.loginButton()
    commonFunctions.loadingConfirmation()
})
