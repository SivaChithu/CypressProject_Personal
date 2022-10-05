let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'

export class Login {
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
