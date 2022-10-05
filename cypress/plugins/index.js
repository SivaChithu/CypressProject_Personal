/// <reference types="cypress" />
/**
 * @type {Cypress.PluginConfig}
 */
const xlsx = require('node-xlsx').default // calling xlsx plugin explicitly
const fs = require('fs') // for file
const path = require('path') // for file path
const cucumber = require('cypress-cucumber-preprocessor').default

module.exports = (on, config) => {
    const environment = config.env.version || 'hoat'
    config.env = require(`./config/${environment}.json`)
    config.baseUrl = config.env.baseUrl

    const paths = path.join(__dirname, 'dataCreated.json')
    let dataStored = {
        ticketNumber: '',
    }
    let data = JSON.stringify(dataStored, null, 2)

    if (!fs.existsSync(paths)) {
        fs.writeFile(paths, data, (err) => {
            if (err) throw err
            console.log('Data written to file')
        })
    }

    on('file:preprocessor', cucumber())
    return config
}
