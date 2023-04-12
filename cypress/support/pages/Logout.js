let profileselection = '.icons-right #div_ico_hdr_Person'
let logoutButton = 'div[style="display: block;"] ul li a'
let profileselectionContainers = 'button.mat-focus-indicator:nth-child(12)'
let logoutButtonContainers = 'button.mat-menu-item:nth-child(3)'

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
    logoutFromContainersWatchlist() {
        cy.get(profileselectionContainers).click({ force: true })
        cy.get(logoutButtonContainers).last().click({ force: true })
    }
}
