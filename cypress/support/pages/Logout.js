let profileselection = '.icons-right #div_ico_hdr_Person'
let logoutButton = 'div[style="display: block;"] ul li a'

export class Logout {
    logoutSteps() {
        this.profile()
        this.logout()
    }

    profile() {
        cy.get(profileselection).click({ force: true })
    }

    logout() {
        cy.get(logoutButton).last().click({ force: true })
    }
}
