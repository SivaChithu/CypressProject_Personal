let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'

export class Login {
    login() {
        this.navigate()
        this.username(Cypress.env('username'))
        this.password(Cypress.env('password'))
        this.loginButton()
    }

    navigate() {
        cy.visit('/')
    }

    username(username) {
        cy.get(usernameSelector).type(username)
        return this
    }

    password(password) {
        cy.get(passwordSelector).type(password)
        return this
    }

    loginButton() {
        cy.get(loginButtonSelector).click({})
        return this
    }
}
