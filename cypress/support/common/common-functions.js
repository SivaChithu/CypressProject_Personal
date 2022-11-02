let loadingMessageSelector = 'div[ng-class="$_blockUiMessageClass"]'
const availableStatusPayloadPath = 'cypress/fixtures/availableStatus.json'
const bookingPath = 'cypress/fixtures/booking.json'

export class CommonFunctions {
    /**
     * Waits until the Loading message disappears
     *
     * @example
     *    CommonFunctions.loadingConfirmation()
     *
     */

    loadingConfirmation() {
        cy.get(loadingMessageSelector).should('not.be.visible')
        return this
    }

    /**
     * Returns a random Booking number
     *
     * @example
     *    addVisit.randomBookingNumber()
     *
     */

    randomBookingNumber() {
        let number = ''
        let numberCharacters = '0123456789'
        let numberCharactersLength = numberCharacters.length

        for (let j = 0; j < 7; j++) {
            number += numberCharacters.charAt(
                Math.floor(Math.random() * numberCharactersLength)
            )
        }
        return 'BOOK' + number
    }

    /**
     * POSTs a new entry for a container
     *
     * @example
     *    CommonFunctions.postContainer('JMVP1234567')
     *
     */
    postContainer(containerNumber) {
        cy.readFile(availableStatusPayloadPath).then((obj) => {
            obj.msgdata[0].unitinfo = {
                'terminal-cd': Cypress.env('terminal'),
                'unit-cat': 'CONTAINER',
                'unit-nbr': containerNumber,
                'unittypeISO-cd': '20H0',
                'unitsztype-cd': '20H0',
                'ownerline-cd': 'COS',
                'ownerline-scac': 'COSU',
            }
            let body = "'" + JSON.stringify(obj) + "'"

            let payload = {
                method: 'POST',
                url: Cypress.env('availableStatus'),
                headers: {
                    'Content-Type': 'application/json',
                },
                body: body,
            }
            cy.request(payload).as('container')
            cy.get('@container').should((response) => {
                expect(response.body.Keys[0]).to.have.property(
                    'Status',
                    'Processed'
                )
                expect(response.body.Keys[0]).to.have.property('Success', 'Y')
            })
        })
    }

    /**
     * POSTs a new entry for a Booking number
     *
     * @example
     *    CommonFunctions.postBookingNumber()
     *
     */
    postBookingNumber() {
        let booking
        booking = this.randomBookingNumber()

        cy.readFile(bookingPath).then((obj) => {
            obj.msgdata[0].bookinginfo = {
                'terminal-cd': Cypress.env('terminal'),
                'booking-nbr': booking,
                'bookingtype-cd': 'BOOKING',
                'ownerline-scac': 'EGLV',
                'ownerline-cd': 'EVG',
                'action-cd': 'U',
                'actioncd-desc': 'UPDATE',
                'totalordered-qty': '100',
                'gatefeehold': 'N',
                'railexempt': 'Y',
            }
            let body = "'" + JSON.stringify(obj) + "'"

            let payload = {
                method: 'POST',
                url: Cypress.env('booking'),
                headers: {
                    'Content-Type': 'application/json',
                },
                body: body,
            }
            cy.request(payload).as('booking')
            cy.get('@booking').should((response) => {
                expect(response.body.Keys[0]).to.have.property(
                    'Status',
                    'Processed'
                )
                expect(response.body.Keys[0]).to.have.property('Success', 'Y')
            })
        })
    }

    /**
     * Returns a random container number in the correct format
     * 4 Characters and 7 numbers
     *
     * @example
     *    addVisit.randomContainer()
     *
     */

    randomContainer() {
        let iso = ''
        let number = ''
        let isoCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        let numberCharacters = '0123456789'
        let isoCharactersLength = isoCharacters.length
        let numberCharactersLength = numberCharacters.length
        for (let i = 0; i < 4; i++) {
            iso += isoCharacters.charAt(
                Math.floor(Math.random() * isoCharactersLength)
            )
        }

        for (let j = 0; j < 7; j++) {
            number += numberCharacters.charAt(
                Math.floor(Math.random() * numberCharactersLength)
            )
        }
        return iso + number
    }
}
