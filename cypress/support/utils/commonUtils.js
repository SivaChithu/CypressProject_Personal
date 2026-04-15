/**
 * Common Utilities - Reusable helper functions across framework
 */

/**
 * Debug Utility - Configurable logging for debugging
 */
export class DebugUtil {
    /**
     * Log message if debug mode is enabled
     * @param {string} message - Message to log
     * @param {*} data - Optional data to log
     */
    static log(message, data = null) {
        const isDebug = Cypress.env('debug') === true
        if (isDebug) {
            cy.log(`[DEBUG] ${message}`)
            if (data) {
                cy.log(JSON.stringify(data, null, 2))
            }
        }
    }

    /**
     * Log info message
     * @param {string} message - Message to log
     */
    static info(message) {
        cy.log(`[INFO] ${message}`)
    }

    /**
     * Log error message
     * @param {string} message - Error message
     */
    static error(message) {
        cy.log(`[ERROR] ${message}`)
    }

    /**
     * Log warning message
     * @param {string} message - Warning message
     */
    static warn(message) {
        cy.log(`[WARN] ${message}`)
    }

    /**
     * Log with timestamp
     * @param {string} message - Message to log
     */
    static logWithTime(message) {
        const timestamp = new Date().toLocaleTimeString()
        cy.log(`[${timestamp}] ${message}`)
    }
}

/**
 * Error Handling Utility
 */
export class ErrorHandler {
    /**
     * Handle error with logging and optional retry
     * @param {number} retries - Number of retries remaining
     * @param {function} onError - Error callback function
     */
    static handleError(error, retries = 0, onError = null) {
        DebugUtil.error(`Error occurred: ${error.message}`)
        
        if (onError) {
            onError(error, retries)
        }
        
        if (retries > 0) {
            DebugUtil.info(`Retrying... (${retries} attempts left)`)
            return true
        }
        
        throw error
    }

    /**
     * Execute with retry logic
     * @param {function} action - Action to execute
     * @param {number} maxRetries - Max retry attempts
     * @param {number} delayMs - Delay between retries
     */
    static async executeWithRetry(action, maxRetries = 3, delayMs = 1000) {
        let lastError
        
        for (let i = 0; i < maxRetries; i++) {
            try {
                return await action()
            } catch (error) {
                lastError = error
                DebugUtil.warn(`Attempt ${i + 1}/${maxRetries} failed, retrying...`)
                await new Promise(resolve => setTimeout(resolve, delayMs * Math.pow(2, i)))
            }
        }
        
        throw lastError
    }

    /**
     * Validate response success
     * @param {object} response - API response object
     * @param {string} context - Context/name for logging
     * @throws {Error} If response indicates failure
     */
    static validateResponse(response, context = 'API call') {
        if (!response) {
            throw new Error(`${context}: Response is null or undefined`)
        }
        
        if (response.status && response.status >= 400) {
            throw new Error(
                `${context}: Server error ${response.status}. ` +
                `Message: ${response.body?.message || 'No message'}`
            )
        }
    }
}

/**
 * DOM/UI Utility - Common DOM operations
 */
export class UIUtil {
    /**
     * Get element count
     * @param {string} selector - CSS selector
     * @returns {number} Count of elements
     */
    static getElementCount(selector) {
        return cy.get(selector).then(($el) => $el.length)
    }

    /**
     * Check if element exists
     * @param {string} selector - CSS selector
     * @returns {boolean} True if element exists
     */
    static elementExists(selector) {
        return cy.get('body').then(($body) => {
            return $body.find(selector).length > 0
        })
    }

    /**
     * Get element text content
     * @param {string} selector - Selector
     * @returns {Cypress.Chainable} Text content
     */
    static getElementText(selector) {
        return cy.get(selector).invoke('text')
    }

    /**
     * Get multiple element texts
     * @param {string} selector - Selector for multiple elements
     * @returns {Cypress.Chainable} Array of texts
     */
    static getElementTexts(selector) {
        return cy.get(selector).then(($els) => {
            return [...$els].map((el) => el.innerText)
        })
    }

    /**
     * Scroll element into view
     * @param {string} selector - Selector to scroll to
     */
    static scrollIntoView(selector) {
        return cy.get(selector).scrollIntoView()
    }

    /**
     * Highlight element (for debugging)
     * @param {string} selector - Selector to highlight
     */
    static highlightElement(selector) {
        return cy.get(selector).then(($el) => {
            $el.css('border', '3px solid red')
            $el.css('backgroundColor', 'yellow')
            return $el
        })
    }

    /**
     * Force click (bypasses hidden element checks)
     * Use rarely and with caution
     * @param {string} selector - Selector
     */
    static forceClick(selector) {
        return cy.get(selector).click({ force: true })
    }

    /**
     * Type with clear first
     * @param {string} selector - Input selector
     * @param {string} text - Text to type
     */
    static typeText(selector, text) {
        return cy.get(selector)
            .clear()
            .type(text)
    }

    /**
     * Select dropdown option by value
     * @param {string} selector - Select element selector
     * @param {string} value - Value to select
     */
    static selectDropdownValue(selector, value) {
        return cy.get(selector).select(value)
    }

    /**
     * Select dropdown option by visible text
     * @param {string} selector - Select element selector
     * @param {string} text - Visible text to select
     */
    static selectDropdownText(selector, text) {
        return cy.get(selector).then(($select) => {
            cy.wrap($select)
                .find('option')
                .contains(text)
                .then(($option) => {
                    cy.wrap($select).select($option.val())
                })
        })
    }
}

/**
 * Data Validation Utility
 */
export class ValidationUtil {
    /**
     * Validate field is not empty
     * @param {string} fieldName - Field name for error message
     * @param {*} value - Value to check
     * @throws {Error} If value is empty
     */
    static validateNotEmpty(fieldName, value) {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            throw new Error(`${fieldName} cannot be empty`)
        }
    }

    /**
     * Validate field format
     * @param {string} fieldName - Field name
     * @param {*} value - Value to validate
     * @param {RegExp} pattern - Regex pattern
     * @throws {Error} If format doesn't match
     */
    static validateFormat(fieldName, value, pattern) {
        if (!pattern.test(value)) {
            throw new Error(`${fieldName} format is invalid: ${value}`)
        }
    }

    /**
     * Validate field length
     * @param {string} fieldName - Field name
     * @param {string} value - Value to validate
     * @param {number} minLength - Min length
     * @param {number} maxLength - Max length
     * @throws {Error} If length is out of range
     */
    static validateLength(fieldName, value, minLength, maxLength) {
        if (value.length < minLength || value.length > maxLength) {
            throw new Error(
                `${fieldName} length must be between ${minLength} and ${maxLength}, got ${value.length}`
            )
        }
    }

    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @throws {Error} If email format is invalid
     */
    static validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        this.validateFormat('Email', email, emailRegex)
    }

    /**
     * Validate that value is in allowed list
     * @param {string} fieldName - Field name
     * @param {*} value - Value to check
     * @param {array} allowed - Array of allowed values
     * @throws {Error} If value not in list
     */
    static validateAllowedValue(fieldName, value, allowed) {
        if (!allowed.includes(value)) {
            throw new Error(
                `${fieldName} value '${value}' is not allowed. Allowed: ${allowed.join(', ')}`
            )
        }
    }
}
