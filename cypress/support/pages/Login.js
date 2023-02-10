let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'
let titleMyAppointmentsTxb = 'span.app-title'
let titleVisitsTxb = 'h1.TMIntHeader1 span'
let logingwBtn = 'a + a.a_login'
let modulegwLb = '#moduleTitle'

export class Login {
    /**
     * Introduces the credentials for a successful login
     *
     * @example
     *    Login.login()
     */

    login() {
        this.navigate()
        this.username(Cypress.env('username'))
        this.password(Cypress.env('password'))
        this.loginButton('eModal Community Portal')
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
        cy.visit('/')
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
     *
     * @example
     *    Login.loginButton('eModal Community Portal')
     */

    loginButton(headerText) {
        cy.get(loginButtonSelector)
            .click({})
            .then(() => {
                cy.get(titleMyAppointmentsTxb || titleVisitsTxb).should(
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
}
