// eslint-disable-next-line no-undef
const report = require('multiple-cucumber-html-reporter')

report.generate({
    jsonDir: './cucumber-json',
    reportPath: './reports/cucumber-htmlreport',
    metadata: {
        browser: {
            name: 'firefox',
            version: '104',
        },
        device: 'Local test machine',
        platform: {
            name: 'windows',
            version: '10',
        },
    },
})
