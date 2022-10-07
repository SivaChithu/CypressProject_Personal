/// <reference types= "cypress" />

import { And, Then } from 'cypress-cucumber-preprocessor/steps'
import { VisitsView } from '../pages/visitsView'

const visit = new VisitsView()

And('The user performs a quick search to find a truck plate', () => {
    visit.performQuickSearch('TRPCLA-0521-46102')
})

Then('The results will be narrowed to match the search criteria', () => {
    visit.validateTruckPlate('abcd4223')
})
