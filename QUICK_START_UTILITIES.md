# Quick Start Guide - Framework Utilities

## For Test Engineers & QA Automation

This guide shows practical examples of using the new framework utilities.

---

## 1. Using Intelligent Waits (Replace cy.wait)

### ❌ OLD WAY (Slow & Unreliable)
```javascript
addVisit.clickAddVisit()
cy.wait(5000)  // Blocks 5 seconds always
addVisit.selectTerminal('ETSOAK')
```

### ✅ NEW WAY (Fast & Reliable)
```javascript
import { waitForElement, waitForDropdownOptions } from '../utils/waitUtils'
import { SELECTORS } from '../config/selectors'

addVisit.clickAddVisit()
waitForElement(SELECTORS.ADD_VISIT.TERMINAL_DD)  // Waits only until visible
addVisit.selectTerminal('ETSOAK')
```

**Common Wait Functions**:
- `waitForElement(selector)` - Wait for element to be visible
- `waitForClickable(selector)` - Wait for element to be clickable
- `waitForText(selector, text)` - Wait for specific text
- `waitForDropdownOptions(selector)` - Wait for dropdown to populate
- `waitForApiResponse(alias)` - Wait for API call to complete
- `waitForLoading(selector)` - Wait for loading spinner to disappear

---

## 2. Using Centralized Selectors

### ❌ OLD WAY (Selector Chaos)
```javascript
cy.get('#mat-select-value-3 > .mat-select-placeholder').click()
cy.get('#mat-select-2-panel > mat-option').contains('ETSOAK').click()
```

### ✅ NEW WAY (Single Source of Truth)
```javascript
import { SELECTORS } from '../config/selectors'

cy.get(SELECTORS.ADD_VISIT.TERMINAL_DD).click()
cy.get(SELECTORS.ADD_VISIT.TERMINAL_OPTION).contains('ETSOAK').click()
```

**Benefits**:
- When selector breaks, fix in one place
- IDE auto-complete helps
- Easy to track which selectors are used

---

## 3. Using Environment Configuration

### ❌ OLD WAY (Magic Strings Everywhere)
```javascript
const company = Cypress.env('trucking_company')  // Typo prone
const terminal = Cypress.env('terminal')
if (!company) {
    // Fail later in test
}
```

### ✅ NEW WAY (Type-Safe & Validated)
```javascript
import { EnvConfig, ENV_KEYS } from '../config/envConfig'

const company = EnvConfig.getTruckingCompany()  // Predefined getter
const terminal = EnvConfig.getTerminal()

// Built-in defaults
const moveType = EnvConfig.get(ENV_KEYS.MOVE_TYPE, 'Pick Empty')

// Validate at start
EnvConfig.validateRequired([
    ENV_KEYS.USERNAME,
    ENV_KEYS.PASSWORD,
    ENV_KEYS.TERMINAL
])
```

---

## 4. Using Test Data Factory

### ❌ OLD WAY (Inconsistent Data)
```javascript
const booking = 'BOOK' + Math.random()  // Invalid format!
const container = 'CONT' + Math.random()  // Also invalid!
```

### ✅ NEW WAY (Valid, Formatted Data)
```javascript
import { TestDataFactory } from '../factories/TestDataFactory'

// Generate valid data
const booking = TestDataFactory.generateBooking()  // BOOK1234567
const container = TestDataFactory.generateContainer()  // ABCD1234567

// Generate complete visit data with one call
const visitData = TestDataFactory.generateVisitData({
    terminal: 'PCT',
    moveType: 'Pick Full'
})

// Validate data format
if (TestDataFactory.isValidContainer(container)) {
    // Good to use
}
```

---

## 5. Writing Better Step Definitions

### Complete Example: Creating a Visit

```javascript
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { AddVisit } from '../pages/addVisit'
import { EnvConfig } from '../config/envConfig'
import { TestDataFactory } from '../factories/TestDataFactory'
import { DebugUtil } from '../utils/commonUtils'

Given('The user creates a new Visit for {string}', function(terminal) {
    // Fresh instance per step (avoid shared state)
    const addVisit = new AddVisit()
    
    // Debug logging (only if enabled)
    DebugUtil.log(`Creating visit for terminal: ${terminal}`)
    
    // Generate valid test data
    const visitData = TestDataFactory.generateVisitData({ terminal })
    EnvConfig.setBookingNumber(visitData.reference)
    
    // Execute with fluent interface (method chaining)
    addVisit
        .clickAddVisit()
        .selectTruckingCompany(EnvConfig.getTruckingCompany())
        .selectTerminal(terminal)
        .typeContainerNumber(visitData.container)
        .selectSlotAppointment(0)
        .saveVisit()
    
    // Verify (will be in Then step typically)
    cy.contains('Visit created successfully').should('be.visible')
})

When('The user performs a valid action', function() {
    const addVisit = new AddVisit()
    addVisit.selectTerminal('PCT')
})

Then('The system should respond correctly', function() {
    cy.contains('success').should('be.visible')
})
```

---

## 6. Using Debug & Error Utilities

```javascript
import { DebugUtil, ErrorHandler, UIUtil } from '../utils/commonUtils'

// Debug logging (only shows if Cypress.env('debug') = true)
DebugUtil.log('User booking:', bookingData)
DebugUtil.info('Starting visit creation flow')
DebugUtil.warn('Container format is unusual')
DebugUtil.error('API response failed')

// Retry logic for flaky operations
await ErrorHandler.executeWithRetry(() => {
    return cy.api({
        method: 'POST',
        url: '/api/visits',
        body: visitData
    })
}, 3, 1000)  // Retry 3 times, 1s delay, doubles each retry

// Safe UI operations
UIUtil.scrollIntoView('#slot-container')
UIUtil.typeText('#reference-input', 'REF123')
UIUtil.selectDropdownValue('#terminal', 'ETSOAK')
```

---

## 7. Method Chaining in Page Objects

### Updated Page Object Pattern
```javascript
export class AddVisit extends CommonFunctions {
    clickAddVisit() {
        cy.get(SELECTORS.ADD_VISIT.BTN).click()
        return this  // Enable chaining!
    }

    selectTerminal(terminal) {
        cy.get(SELECTORS.ADD_VISIT.TERMINAL_DD).click()
        cy.get(SELECTORS.ADD_VISIT.TERMINAL_OPTION)
            .contains(terminal)
            .click()
        return this  // Always return this for fluent interface
    }

    selectMoveType(moveType) {
        cy.get(SELECTORS.ADD_VISIT.MOVE_TYPE_DD).select(moveType)
        return this
    }
}

// Usage - Clean & Readable
const addVisit = new AddVisit()
addVisit
    .clickAddVisit()
    .selectTerminal('ETSOAK')
    .selectMoveType('Pick Empty')
    .saveVisit()
```

---

## 8. Practical Example: Pick Empty Scenario

```javascript
import { Given } from '@badeball/cypress-cucumber-preprocessor'
import { AddVisit } from '../pages/addVisit'
import { EnvConfig } from '../config/envConfig'
import { TestDataFactory } from '../factories/TestDataFactory'
import { waitForElement } from '../utils/waitUtils'
import { SELECTORS } from '../config/selectors'
import { DebugUtil } from '../utils/commonUtils'

Given('The user creates a new Pick Empty Visit for {string}', function(terminal) {
    // Setup
    const addVisit = new AddVisit()
    const pickEmptyData = TestDataFactory.generateVisitData({
        terminal: terminal,
        moveType: 'Pick Empty'
    })
    
    DebugUtil.log(`Creating Pick Empty for ${terminal}`, pickEmptyData)
    
    // Save test data for later verification
    EnvConfig.setBookingNumber(pickEmptyData.reference)
    EnvConfig.setContainer(pickEmptyData.container)
    EnvConfig.setMoveType('Pick Empty')
    
    // Create visit using fluent interface
    addVisit
        .clickAddVisit()
        .selectTruckingCompany(EnvConfig.getTruckingCompany())
        .selectTerminal(terminal)
        .enterReference(pickEmptyData.reference)
        .typeContainerNumber(pickEmptyData.container)
        .selectSlotAppointment(0)
        .DatePickerCurrentDay()
        .saveAndCloseVisit()
    
    // Verify success
    waitForElement(SELECTORS.COMMON.SUCCESS_MESSAGE)
        .should('contain', 'Visit created successfully')
})
```

---

## 9. Configuration in Feature Files

```gherkin
Feature: Create Visit
    Background:
        # Set terminal via environment
        And The user is on terminal "ETSOAK"
    
    @pick-empty @smoke
    Scenario: Create Pick Empty Visit
        Given The user is logged in
        When The user creates a new Pick Empty Visit for "ETSOAK"
        Then The visit should be created successfully
```

---

## 10. Running Tests with Utilities

```bash
# Normal run
npm run cy:run

# Debug mode (enables DebugUtil logging)
CYPRESS_DEBUG=true npm run cy:run

# Specific environment
CYPRESS_VERSION=hoat-PCT npm run cy:run

# Combined
CYPRESS_VERSION=hoat-ETSOAK CYPRESS_DEBUG=true npm run cy:run
```

---

## Tips & Best Practices

✅ **DO:**
- Always return `this` from page object methods
- Use `EnvConfig` instead of `Cypress.env()`
- Generate data with `TestDataFactory`
- Use intelligent waits instead of `cy.wait()`
- Log important steps with `DebugUtil.log()`

❌ **DON'T:**
- Use `cy.wait()` for timing - use `waitForElement()` instead
- Hardcode selectors in step files - use `SELECTORS` constant
- Create global instances of page objects
- Scatter `Cypress.env()` calls everywhere
- Add hundreds of hardcoded waits

---

## Cheat Sheet

```javascript
// Waits
waitForElement(selector)
waitForClickable(selector)
waitForText(selector, text)
waitForDropdownOptions(selector)
waitForApiResponse(alias)
waitForLoading(selector)

// Environment
EnvConfig.get(key, default)
EnvConfig.getRequired(key)
EnvConfig.set(key, value)

// Test Data
TestDataFactory.generateContainer()
TestDataFactory.generateBooking()
TestDataFactory.generateVisitData(overrides)
TestDataFactory.generateTwinMoveData()

// Debug/Errors
DebugUtil.log(message, data)
DebugUtil.info(message)
DebugUtil.warn(message)
ErrorHandler.executeWithRetry(action, retries)

// UI
UIUtil.scrollIntoView(selector)
UIUtil.typeText(selector, text)
UIUtil.selectDropdownValue(selector, value)
UIUtil.getElementText(selector)
```

---

## More Help

- See `FRAMEWORK_IMPROVEMENTS.md` for detailed architecture
- Check JSDoc comments in utility files for full documentation
- Review example files in `cypress/support/` directory
