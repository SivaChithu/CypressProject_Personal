CUCUMBER CYPRESS INTEGRATION and HTML REPORT Generation

Open the terminal and enter npm install cypress cypress-cucumber-preprocessor, this will install cypress and cucumber in your project.
Dependencies should get added in package.json file.

To enable the cucumber preprocessor plugin:

Open cypress/plugins/index.js and this snippet

const cucumber = require('cypress-cucumber-preprocessor').default

module.exports = (on, config) => {
  on('file:preprocessor', cucumber())
}





Add support for feature files to your Cypress configuration

cypress.json

{
  "testFiles": "**/*.feature"
}


Add this section to your package.json:

"cypress-cucumber-preprocessor": {
  "nonGlobalStepDefinitions": true
}

To bind our step definitions to our features files.


Cucumber Feature File:

A feature file can contain a scenario or can contain many scenarios in a single feature file but it usually contains a list of scenarios in English format using some BDD keywords and the language is called “Gherkin“.

Steps:

    Create a folder under the Integration folder as CucumberTests
    Create a file login.feature and click login.feature and type Feature and the syntax for the same will get poped up automatically:
	
	
Since we have feature file with us, now we have to create step definition file for the same :

    Create a folder login, remember folder name should be the same as the name of feature file. 
    login.feature is the feature file name and folder should have name as login
    Under the login folder, create a loginSteps.js file and start Mapping the test steps with feature file test cases.

Hit the command npx cypress run and output on console will be displayed 
and also a video will be generated for the test under vidio folder. To disable please set   "video": false, in cypress.json

Generating HTML Cucumber Reports:

Add below code snippet in package.json

"cypress-cucumber-preprocessor": {
    "cucumberJson": {
      "generate": true,
      "outputFolder": "cypress/cucumber-json",
      "filePrefix": "",
      "fileSuffix": ".cucumber"
    }
  }
  
  
  and remember we have already have cypress-cucumber-preprocessor “nonGlobalStepDefinitions”: true,
  after that cucumberJson should be put in package.json and output will be generated under cypress/cucumber-json.
  
  And to create HTML report : Install this plugin with the following command:

    npm install multiple-cucumber-html-reporter –save-dev
    Add cucumberHTMLReport.js file under your parent project and paste the below code:


const report = require("multiple-cucumber-html-reporter");
report.generate({
    jsonDir: "cypress/cucumber-json",  // ** Path of .json file **//
    reportPath: "./reports/cucumber-htmlreport.html",
    metadata: {
        browser: {
            name: "chrome",
            version: "96",
        },
        device: "Local test machine",
        platform: {
            name: "windows",
            version: "10",
},
},
});


Now, we need to execute this js file to get the HTML Report , just hit the command as 
node cucumberHTMLReport.js

Report path is displayed which you can hit and check the report