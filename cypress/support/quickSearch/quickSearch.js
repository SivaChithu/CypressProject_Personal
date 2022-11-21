/// <reference types= "cypress" />

import { And, Then } from 'cypress-cucumber-preprocessor/steps'
import { MovesView } from '../pages/movesView'

const move = new MovesView()

And('The user performs a quick search to find a truck plate', () => {
    move.performQuickSearch('TRPCLA-0521-46102')
})

Then('The results will be narrowed to match the search criteria', () => {
    move.validateTruckPlate('abcd4223')
})
