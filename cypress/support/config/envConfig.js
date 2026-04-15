/**
 * Centralized Environment Configuration Management
 * Provides validated access to Cypress environment variables with defaults and type checking
 */

export const ENV_KEYS = {
    // Credentials
    USERNAME: 'username',
    PASSWORD: 'password',
    
    // Terminal/Environment
    TERMINAL: 'terminal',
    ENVIRONMENT: 'environment',
    VERSION: 'version',
    BASE_URL: 'baseUrl',
    
    // Company/Organization
    TRUCKING_COMPANY: 'truckingCompany',
    SHIPPING_LINE: 'shippingLine',
    
    // Test Data
    BOOKING_NUMBER: 'bookingNumber',
    CONTAINER: 'container',
    REFERENCE: 'reference',
    MOVE_TYPE: 'moveType',
    
    // Feature-Specific
    PICK_EMPTY: 'pickEmpty',
    PICK_FULL: 'pickFull',
    DROP_EMPTY: 'dropEmpty',
    DROP_EXPORT: 'dropExport',
    
    // GW-Specific
    GW_USERNAME: 'gwUsername',
    GW_PASSWORD: 'gwPassword',
    
    // Debug/Config
    DEBUG: 'debug',
    HEADLESS: 'headless',
    SLOW_MO: 'slowMo'
}

/**
 * EnvConfig provides a centralized way to manage environment variables
 * with validation, defaults, and type checking
 */
export class EnvConfig {
    /**
     * Get environment variable with validation
     * @param {string} key - The environment key from ENV_KEYS
     * @param {*} defaultValue - Default value if not set
     * @returns {*} The environment value or default
     */
    static get(key, defaultValue = null) {
        const value = Cypress.env(key)
        return value !== undefined ? value : defaultValue
    }

    /**
     * Get environment variable and validate it exists
     * @param {string} key - The environment key
     * @returns {*} The environment value
     * @throws {Error} If the key is not set
     */
    static getRequired(key) {
        const value = this.get(key)
        if (value === null || value === undefined) {
            throw new Error(`Required environment variable not set: ${key}`)
        }
        return value
    }

    /**
     * Set environment variable
     * @param {string} key - The environment key
     * @param {*} value - The value to set
     */
    static set(key, value) {
        Cypress.env(key, value)
    }

    /**
     * Get all environment variables as object
     * @returns {object} All environment variables
     */
    static getAll() {
        return Cypress.env()
    }

    /**
     * Clear all environment variables (useful for test cleanup)
     */
    static clear() {
        const allEnv = this.getAll()
        Object.keys(allEnv).forEach(key => {
            Cypress.env(key, undefined)
        })
    }

    // Convenience getters for common values
    
    static getUsername() {
        return this.getRequired(ENV_KEYS.USERNAME)
    }

    static getPassword() {
        return this.getRequired(ENV_KEYS.PASSWORD)
    }

    static getTerminal() {
        return this.get(ENV_KEYS.TERMINAL, 'ETSOAK')
    }

    static getEnvironment() {
        return this.get(ENV_KEYS.ENVIRONMENT, 'hoat')
    }

    static getBaseUrl() {
        return this.getRequired(ENV_KEYS.BASE_URL)
    }

    static getTruckingCompany() {
        return this.getRequired(ENV_KEYS.TRUCKING_COMPANY)
    }

    static getBookingNumber() {
        return this.get(ENV_KEYS.BOOKING_NUMBER)
    }

    static setBookingNumber(bookingNumber) {
        this.set(ENV_KEYS.BOOKING_NUMBER, bookingNumber)
    }

    static getContainer() {
        return this.get(ENV_KEYS.CONTAINER)
    }

    static setContainer(container) {
        this.set(ENV_KEYS.CONTAINER, container)
    }

    static getMoveType() {
        return this.get(ENV_KEYS.MOVE_TYPE)
    }

    static setMoveType(moveType) {
        this.set(ENV_KEYS.MOVE_TYPE, moveType)
    }

    static isDebugMode() {
        return this.get(ENV_KEYS.DEBUG, false)
    }

    static isHeadless() {
        return this.get(ENV_KEYS.HEADLESS, false)
    }

    /**
     * Validate that all required environment variables are set
     * @param {string[]} requiredKeys - Array of required keys
     * @throws {Error} If any required keys are missing
     */
    static validateRequired(requiredKeys) {
        const missing = []
        requiredKeys.forEach(key => {
            if (!this.get(key)) {
                missing.push(key)
            }
        })
        
        if (missing.length > 0) {
            throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
        }
    }
}
