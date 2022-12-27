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
    postContainer() {
        cy.readFile(availableStatusPayloadPath).then((obj) => {
            obj.msgheader = {
                'source-cd': Cypress.env('terminal'),
                'sender-cd': Cypress.env('terminal'),
                'receiver-cd': 'ECP',
                'gsn-nbr': '8115529',
                'control-nbr': '500046370',
                'interchange-dttm': '2022-12-23T03:10:00',
                'trans-cnt': '1',
                'rcvdtrans-cnt': '1',
            }

            obj.msgdata[0].unitinfo = {
                'terminal-cd': Cypress.env('terminal'),
                'unit-cat': 'CONTAINER',
                'unit-nbr': Cypress.env('container'),
                'unittypeISO-cd': Cypress.env('iso'),
                'unitsztype-cd': Cypress.env('sizeType'),
                'ownerline-cd': Cypress.env('line-cd'),
                'ownerline-scac': Cypress.env('line'),
            }

            obj.msgdata[0].currentconditioninfo = {
                'yard-loc': Cypress.env('yard-loc'),
                'fullempty-cd': 'FULL',
                'gross-wgt': 0,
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
     * POSTs a new entry for a dray container
     *
     * @example
     *    CommonFunctions.postDrayContainer('JMVP1234567')
     *
     */
    postDrayContainer() {
        cy.readFile(availableStatusPayloadPath).then((obj) => {
            obj.msgheader = {
                'source-cd': Cypress.env('terminal'),
                'sender-cd': Cypress.env('terminal'),
                'receiver-cd': 'ECP',
                'gsn-nbr': '8115529',
                'control-nbr': '500046370',
                'interchange-dttm': '2022-12-23T03:10:00',
                'trans-cnt': '1',
                'rcvdtrans-cnt': '1',
            }

            obj.msgdata[0].unitinfo = {
                'terminal-cd': Cypress.env('terminal'),
                'unit-cat': 'CONTAINER',
                'unit-nbr': Cypress.env('container'),
                'unittypeISO-cd': Cypress.env('iso'),
                'unitsztype-cd': Cypress.env('sizeType'),
                'ownerline-cd': Cypress.env('line-cd'),
                'ownerline-scac': Cypress.env('line'),
            }

            obj.msgdata[0].SvcEventinfo[0] = {
                'svcevent-cd': 'I',
                'svcevent-desc': 'GATEIN',
                'svcevent-dttm': '2022-12-23T10:52:00',
            }

            obj.msgdata[0].unitStatusinfo = {
                'unituse-cd': 'X',
                'unituse-desc': 'EXPORT',
            }

            obj.msgdata[0].currentconditioninfo = {
                'yard-loc': Cypress.env('yard-loc'),
                'fullempty-cd': 'FULL',
                'gross-wgt': 0,
            }

            obj.msgdata[0].arrivalinfo = {
                'direction-cd': 'ARRIVAL',
            }

            let body = "'" + JSON.stringify(obj) + "'"

            console.log(body)
            cy.log(body)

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
        cy.readFile(bookingPath).then((obj) => {
            obj.msgheader = {
                'source-cd': Cypress.env('terminal'),
                'sender-cd': Cypress.env('terminal'),
                'receiver-cd': 'ECP',
                'interchange-dttm': '2022-12-15T19:43:13.887Z',
                'trans-cnt': '1',
                'rcvdtrans-cnt': '1',
            }

            obj.msgdata[0].bookinginfo = {
                'terminal-cd': Cypress.env('terminal'),
                'booking-nbr': Cypress.env('bookingNumber'),
                'bookingtype-cd': 'BOOKING',
                'ownerline-scac': Cypress.env('line'),
                'ownerline-cd': Cypress.env('line'),
                'action-cd': 'U',
                'actioncd-desc': 'UPDATE',
                'totalordered-qty': '100',
                'gatefeehold': 'N',
                'railexempt': 'Y',
            }

            obj.msgdata[0].equipmentorderinfo[0] = {
                'hazinfo': [],
                'bookingsztyp-iso': Cypress.env('bookingsztyp-iso'),
                'bookingsztyp-cd': Cypress.env('bookingsztyp-cd'),
                'bookedctr-qty': '20',
                'issued-qty': '0',
                'received-qty': '0',
                'od-flg': 'N',
                'reefer-flg': 'Y',
                'haz-flg': 'Y',
                'eqcontroldatesinfo': [],
            }

            obj.msgdata[0].routeinfo = {
                'pol-cd': Cypress.env('terminal'),
                'pod-cd': 'KRPUS',
                'vessel-cd': '9293818',
                'voyage-nbr': '015W',
                'vslcdtype-cd': 'L',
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
