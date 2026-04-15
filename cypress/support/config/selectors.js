/**
 * Centralized selector definitions for all page elements
 * This ensures single source of truth and reduces selector maintenance
 */

export const SELECTORS = {
    LOGIN: {
        USERNAME_INPUT: '#Username',
        PASSWORD_INPUT: '#Password',
        LOGIN_BUTTON: '#login-button',
        LOGOUT_BTN: 'button.logout-link',
        GW_USERNAME: "input[placeholder='Username']",
        GW_PASSWORD: "input[placeholder='Password']",
        GW_LOGIN_BTN: "button[type='submit']"
    },
    
    MENU: {
        MENU_ICON: '.menu-icon',
        MENU_ITEM: 'h3.menu-header-item',
        SUBMENU_ITEM: 'mat-tree-node.nav-list-item',
        MENU_DROPDOWN: '.mat-select-placeholder'
    },
    
    ADD_VISIT: {
        ADD_VISIT_BTN: 'button[id="AddVisit"]',
        TRUCKING_COMPANY_DD: 'select[id="TruckingCompanyCode"]',
        TERMINAL_DD: '#mat-select-value-3',
        TERMINAL_OPTION: '#mat-select-2-panel > mat-option',
        MOVE_TYPE_DD: 'ng-select[name="MovementType"]',
        REFERENCE_INPUT: 'input[ng-model="visit.Reference"]',
        CONTAINER_INPUT: 'input[ng-change="PreValidate($index)"]',
        SLOT_DD: "select[id='apptSlot']",
        DATE_PICKER: '.dateTime-picker',
        SAVE_BTN: 'button[id="saveAndClose"]',
        SAVE_AND_CONTINUE: 'button[id="saveAndContinue"]'
    },
    
    VISITS_VIEW: {
        VIEW_CONTAINER: '.visits-container',
        FROM_DATE: 'input[id="fromDate"]',
        TO_DATE: 'input[id="toDate"]',
        SEARCH_BTN: 'button[id="searchButton"]',
        TERMINAL_FILTER: 'select[id="terminalFilter"]',
        VISIT_ROW: 'tr.visit-row',
        DELETE_BTN: 'button[id="deleteVisit"]',
        EDIT_BTN: 'button[id="editVisit"]'
    },
    
    CONTAINER: {
        CONTAINER_NUMBER: 'input[title="Unit #"]',
        CONTAINER_DISPLAY: 'span[ng-bind="move.Unit_Num"]',
        CONTAINER_STATUS: 'span.container-status'
    },
    
    SLOT_SCHEDULE: {
        SLOT_GRID: '.slot-schedule-grid',
        TIME_SLOT: '.time-slot',
        ADD_SLOT_BTN: 'button[id="addSlot"]',
        DELETE_SLOT_BTN: 'button[id="deleteSlot"]'
    },
    
    YARD_TEMPLATE: {
        YARD_GRID: '.yard-template-grid',
        SAVE_TEMPLATE: 'button[id="saveTemplate"]',
        DELETE_TEMPLATE: 'button[id="deleteTemplate"]'
    },
    
    COMMON: {
        LOADING_SPINNER: '.loading-spinner',
        SUCCESS_MESSAGE: '.success-message',
        ERROR_MESSAGE: '.error-message',
        CONFIRMATION_DIALOG: '.confirmation-dialog',
        CONFIRM_BTN: 'button[id="confirmButton"]',
        CANCEL_BTN: 'button[id="cancelButton"]'
    }
}

/**
 * Get selector with fallback support
 * @param {string} key - Dot notation key (e.g., 'LOGIN.USERNAME_INPUT')
 * @param {string} defaultSelector - Fallback selector if key not found
 * @returns {string} The selector string
 */
export function getSelector(key, defaultSelector = null) {
    const keys = key.split('.')
    let selector = SELECTORS
    
    for (const k of keys) {
        selector = selector?.[k]
    }
    
    if (!selector && defaultSelector) {
        return defaultSelector
    }
    
    if (!selector) {
        throw new Error(`Selector not found for key: ${key}`)
    }
    
    return selector
}
