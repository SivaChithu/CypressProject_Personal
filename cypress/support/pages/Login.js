/* eslint-disable cypress/no-unnecessary-waiting */
let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'
let titleDefaultPageTxb = '.headertitle.ng-star-inserted'
let titleDefaultPageTxbeModalTerm = '#moduleHeader'
let logingwBtn = 'a + a.a_login'
let modulegwLb = '#moduleTitle'

export class Login {
    /**
     * Introduces the credentials for a successful login
     *
     * @example
     *    Login.login()
     */

    logineModal() {
        this.navigate()
        this.username(Cypress.env('username'))
        this.password(Cypress.env('password'))
        this.loginButton('My Appointments')
    }

    /**
     * Introduces the credentials for a successful login
     *
     * @example
     *    Login.loginGW()
     */

    loginGW(header) {
        this.navigate()
        this.logInClick()
        this.username(Cypress.env('username'))
        this.password(Cypress.env('password'))
        this.loginButtongw(header)
    }

    /**
     * Navigate to the root URL
     *
     * @example
     *    Login.navigate()
     */
    navigate() {
        cy.clearCookies();
        cy.clearLocalStorage();
        //cy.clearAllSessionStorage
        cy.getCookies().should('be.empty')
        cy.clearCookie('token').should('be.null')
        cy.getCookie('token').should('be.null')
        cy.visit(Cypress.env('baseUrl'))
    }

    /**
     * Click on the login button
     *
     * @example
     *    Login.logInClick()
     */

    logInClick() {
        cy.get(logingwBtn).click()
        return this
    }

    /**
     * Introduces the username for a successful login
     *
     * @example
     *    Login.username()
     */

    username(username) {
        cy.get(usernameSelector).clear().type(username)
        return this
    }

    /**
     * Introduces the password for a successful login
     *
     * @example
     *    Login.password()
     */

    password(password) {
        cy.get(passwordSelector).clear().type(password)
        return this
    }

    /**
     * Waits for the page to load after submiting the login
     * And Validate the tittle of the Default Landing Page
     * @example
     *    Login.loginButton('eModal Community Portal')
     */

    loginButton(headerText) {
        cy.get(loginButtonSelector)
            .click({})
            .then(() => {
                cy.get(titleDefaultPageTxb).should('have.text', headerText)
            })
        return this
    }

    loginButtoneModalTerminal(headerText) {
        
        cy.get(loginButtonSelector)
            .click({})
            .then(() => {
                cy.wait(2000)
                cy.get(titleDefaultPageTxbeModalTerm).should(
                    'have.text',
                    headerText
                )
            })
        return this
    }

    /**
     * Waits for the page to load after submiting the login
     *
     * @example
     *    Login.loginButtongw('User Profile')
     */

    loginButtongw(headerText) {
        cy.get(loginButtonSelector)
            .click({})
            .then(() => {
                cy.get(modulegwLb).should('have.text', headerText)
            })
        return this
    }
    logineModalTerminal(headerText) {
        this.navigate()
        this.username(Cypress.env('terminalUsername'))
        this.password(Cypress.env('terminalUserPassword'))
        this.loginButtoneModalTerminal(headerText)
    }

    loginButton1() {
        cy.get(loginButtonSelector)
            .click({force: true})
        return this
    }
}
