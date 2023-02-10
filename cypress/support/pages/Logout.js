let profileselection = '.icons-right #div_ico_hdr_Person'
let logoutButton = 'a[href="https://testportcheck.uatemodal.com/logout"]'

export class Logout {
    logoutSteps() {
        this.profile()
        this.logout()
    }

    profile() {
        cy.get(profileselection).click()
    }

    logout() {
        cy.get(logoutButton).click()
    }
}
