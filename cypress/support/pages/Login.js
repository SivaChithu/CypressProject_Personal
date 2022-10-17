let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'
let titleTxb = 'span.app-title'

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
     * Navigate to the root URL
     *
     * @example
     *    Login.navigate()
     */

    navigate() {
        cy.visit('/')
    }

    /**
     * Introduces the username for a successful login
     *
     * @example
     *    Login.username()
     */

    username(username) {
        cy.get(usernameSelector).type(username)
        return this
    }

    /**
     * Introduces the password for a successful login
     *
     * @example
     *    Login.password()
     */

    password(password) {
        cy.get(passwordSelector).type(password)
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
                cy.get(titleTxb).should('have.text', headerText)
            })
        return this
    }
}
