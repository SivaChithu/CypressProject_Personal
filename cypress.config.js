/* eslint-disable no-undef */
const { defineConfig } = require('cypress')

const fs = require('fs') // for file
const preprocessor = require('@badeball/cypress-cucumber-preprocessor')
const browserify = require('@badeball/cypress-cucumber-preprocessor/browserify')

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
    viewportHeight: 1000,
     viewportWidth: 1400, 
    e2e: {
        // We've imported your old cypress plugins here.
        // You may want to clean this up later by importing these.
        async setupNodeEvents(on, config) {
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

            await preprocessor.addCucumberPreprocessorPlugin(on, config)
            on('file:preprocessor', browserify.default(config))

            return config
        },
        specPattern: 'cypress/e2e/**/*.feature',
        baseUrl: 'http://testportcheck.uatemodal.com/',
    },
})
