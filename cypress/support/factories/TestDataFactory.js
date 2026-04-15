/**
 * Test Data Factory
 * Generates consistent, validated test data for all test scenarios
 * Ensures test data follows business rules and format requirements
 */

// Constants for data generation
const CONTAINER_ISO_LENGTH = 4
const CONTAINER_NUMBER_LENGTH = 7
const BOOKING_PREFIX = 'BOOK'
const BOOKING_LENGTH = 7
const REFERENCE_PREFIX = 'REF'

export class TestDataFactory {
    /**
     * Generate a random container number in ISO 6346 format
     * Format: {4 chars ISO}{7 digit number}
     * Example: ABCD1234567
     * @returns {string} Generated container number
     */
    static generateContainer() {
        const iso = this.generateISO(CONTAINER_ISO_LENGTH)
        const number = this.generateNumber(CONTAINER_NUMBER_LENGTH)
        return iso + number
    }

    /**
     * Generate a random booking number
     * Format: BOOK{7 digits}
     * @returns {string} Generated booking number
     */
    static generateBooking() {
        const number = this.generateNumber(BOOKING_LENGTH)
        return BOOKING_PREFIX + number
    }

    /**
     * Generate a random reference number
     * Format: REF{7 digits}
     * @returns {string} Generated reference number
     */
    static generateReference() {
        const number = this.generateNumber(BOOKING_LENGTH)
        return REFERENCE_PREFIX + number
    }

    /**
     * Generate random ISO code (4 capital letters)
     * Common ISO codes: COFC, SECU, etc.
     * @param {number} length - Length of ISO code (default 4)
     * @returns {string} Generated ISO code
     */
    static generateISO(length = CONTAINER_ISO_LENGTH) {
        return this.generateChars(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    }

    /**
     * Generate random number string
     * @param {number} length - Length of number (default 7)
     * @returns {string} Generated number as string
     */
    static generateNumber(length = BOOKING_LENGTH) {
        return Array.from({ length }, () => 
            Math.floor(Math.random() * 10)
        ).join('')
    }

    /**
     * Generate random character string
     * @param {number} length - Length of string
     * @param {string} charset - Character set to use (default alphanumeric)
     * @returns {string} Generated string
     */
    static generateChars(length, charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') {
        return Array.from({ length }, () =>
            charset.charAt(Math.floor(Math.random() * charset.length))
        ).join('')
    }

    /**
     * Generate test visit data
     * @param {object} overrides - Partial data to override defaults
     * @returns {object} Visit data object with all required fields
     */
    static generateVisitData(overrides = {}) {
        return {
            moveType: 'Pick Empty',
            reference: this.generateReference(),
            container: this.generateContainer(),
            terminal: 'ETSOAK',
            truckingCompany: 'legacyemodalram',
            ...overrides
        }
    }

    /**
     * Generate test move data
     * @param {object} overrides - Partial data to override defaults
     * @returns {object} Move data object
     */
    static generateMoveData(overrides = {}) {
        return {
            moveType: 'Pick Full',
            reference: this.generateReference(),
            container: this.generateContainer(),
            terminal: 'PCT',
            truckingCompany: 'legacyemodalram',
            ...overrides
        }
    }

    /**
     * Generate twin move data (for dual/twin moves)
     * @param {object} overrides - Partial data to override defaults
     * @returns {object} Twin move data with two move sets
     */
    static generateTwinMoveData(overrides = {}) {
        return {
            reference1: this.generateReference(),
            container1: this.generateContainer(),
            reference2: this.generateReference(),
            container2: this.generateContainer(),
            terminal: 'GBCDF',
            truckingCompany: 'legacyemodalram',
            ...overrides
        }
    }

    /**
     * Generate a valid date from current date
     * @param {number} daysFromNow - Days to add to current date (default 0)
     * @returns {object} Date object with formatted strings
     */
    static generateDate(daysFromNow = 0) {
        const date = new Date()
        date.setDate(date.getDate() + daysFromNow)
        
        return {
            date: date,
            formatted: this.formatDate(date),
            iso: date.toISOString().split('T')[0]
        }
    }

    /**
     * Format date for display
     * @param {Date} date - Date to format
     * @returns {string} Formatted date string (MM/DD/YYYY)
     */
    static formatDate(date) {
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        const year = date.getFullYear()
        return `${month}/${day}/${year}`
    }

    /**
     * Generate random time slot
     * @returns {number} Hour (0-23)
     */
    static generateTimeSlot() {
        return Math.floor(Math.random() * 24)
    }

    /**
     * Validate container number format
     * @param {string} container - Container to validate
     * @returns {boolean} True if valid format
     */
    static isValidContainer(container) {
        if (typeof container !== 'string') return false
        if (container.length !== CONTAINER_ISO_LENGTH + CONTAINER_NUMBER_LENGTH) return false
        
        const iso = container.substring(0, CONTAINER_ISO_LENGTH)
        const num = container.substring(CONTAINER_ISO_LENGTH)
        
        return /^[A-Z]+$/.test(iso) && /^\d+$/.test(num)
    }

    /**
     * Validate booking number format
     * @param {string} booking - Booking to validate
     * @returns {boolean} True if valid format
     */
    static isValidBooking(booking) {
        return typeof booking === 'string' && 
               booking.startsWith(BOOKING_PREFIX) && 
               booking.length === BOOKING_PREFIX.length + BOOKING_LENGTH &&
               /^\d+$/.test(booking.substring(BOOKING_PREFIX.length))
    }
}
