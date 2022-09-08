/// <reference types= "cypress" />

import { And, Then, When } from 'cypress-cucumber-preprocessor/steps'
import { Menu } from '../pages/Menu'
import { VisitsView } from '../pages/visitsView'

const menu = new Menu()
const visit = new VisitsView()

When('The user clicks on Visits tab', () => {
    menu.displayMenu()
    menu.selectMenuSubItem('Pregate Visits')
})
Then('Visits page will be displayed with the latest visits created', () => {
    visit.validatePage('PREGATE VISITS')
})

And('The user performs a quick search to find a truck plate', () => {
    visit.performQuickSearch('TRPCLA-0521-46102')
})

Then('The results will be narrowed to match the search criteria', () => {
    visit.validateTruckPlate('abcd4223')
})
