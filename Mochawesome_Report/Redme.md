Prerequisite for mochaswome Reports:


npm install mochawesome-report-generator --save-dev
npm install mochawesome --save-dev  
npm install mocha --save-dev   
 npm install cypress-multi-reporters --save-dev
npm install mochawesome-merge --save-dev
npm install cypress-mochawesome-reporter


Report configuration in cypress.json


"reporter": "cypress-mochawesome-reporter",
    "reporterOptions": {
      "reportDir": "cypress/reports",
      "charts": true,
      "reportPageTitle": "My Test Suite",
      "embeddedScreenshots": false,
      "inlineAssets": true,
      "overwrite": true
    },
    "screenshotsFolder": "cypress/reports/mochawesome-report/assets"



script configuration in package.json

"cleanup": "rm -fr cypress/reports/mochawesome-html-report",
"merge_reports": "mochawesome-merge cypress/reports/mochawesome-report/*.json > output.json",
"mochawesome_report": "marge --reportDir cypress/reports/mochawesome-html-report -t Cypress_Test_Report -p Cypress_HMTL_Report -f Cypress_HMTL_Report --timestamp mmddyyyy_HHMMss --charts true output.json",
"cy:report": "npm run cleanup && cypress run && npm run merge_reports && npm run mochawesome_report"



Run the script and the HTML mochawesome report gets generated
   