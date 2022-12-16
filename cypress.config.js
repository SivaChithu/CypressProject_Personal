/* eslint-disable no-undef */
const { defineConfig } = require('cypress')

const fs = require('fs') // for file
const cucumber = require('cypress-cucumber-preprocessor').default

module.exports = defineConfig({
    video: false,
    reporter: 'cypress-multi-reporters',
    reporterOptions: {
        reportPageTitle: 'Pregate Test Suite',
        configFile: 'reporter-config.json',
    },
    chromeWebSecurity: false,
    pageLoadTimeout: 150000,
    defaultCommandTimeout: 90000,
    e2e: {
        // We've imported your old cypress plugins here.
        // You may want to clean this up later by importing these.
        setupNodeEvents(on, config) {
            let environment = config.env.version || 'hoat'
            config.env = require(`./cypress/plugins/config/${environment}.json`)
            config.baseUrl = config.env.baseUrl
            const paths = 'cypress/fixtures/dataCreated.json'
            let dataStored = {
                ticketNumber: '',
                container: '',
                reference: '',
                chassisUnit: '',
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
        },
        specPattern: 'cypress/e2e/**/*.feature',
        baseUrl: 'http://testportcheck.uatemodal.com/',
    },
})
