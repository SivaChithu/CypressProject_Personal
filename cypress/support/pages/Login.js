let usernameSelector = '#Username'
let passwordSelector = '#Password'
let loginButtonSelector = '#btnLogin'
let loadingmessageSelector = 'div[ng-class="$_blockUiMessageClass"]'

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

    confirmationLogin() {
        cy.get(loadingmessageSelector).should('not.be.visible')
        return this
    }
}
