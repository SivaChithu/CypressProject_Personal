/// <reference types= "cypress" />

import { Then } from '@badeball/cypress-cucumber-preprocessor'
import { MovesView } from '../pages/movesView'

const move = new MovesView()

Then('The user performs a quick search to find a truck plate', () => {
    move.performQuickSearch('TRPCLA-0521-46102')
})

Then('The results will be narrowed to match the search criteria', () => {
    move.validateTruckPlate('abcd4223')
})
