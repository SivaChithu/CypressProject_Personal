// eslint-disable-next-line no-undef
const report = require('multiple-cucumber-html-reporter')

report.generate({
    jsonDir: './results/Cucumber',
    reportPath: './reports/cucumber-htmlreport',
    metadata: {
        browser: {
            name: 'firefox',
            version: '107',
        },
        device: 'Local test machine',
        platform: {
            name: 'windows',
            version: '10',
        },
    },
})
