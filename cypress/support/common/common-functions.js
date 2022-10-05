let loadingMessageSelector = 'div[ng-class="$_blockUiMessageClass"]'

export class CommonFunctions {
    loadingConfirmation() {
        cy.get(loadingMessageSelector).should('not.be.visible')
        return this
    }
}
