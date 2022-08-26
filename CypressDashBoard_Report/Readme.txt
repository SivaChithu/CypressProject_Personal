npm init

to initialize the project 

npm install cypress

 npm install cypress@9.7.0
 
npm install node-xlsx --save-dev    [XLSX feature]

add .npmrc file and add get authentication token

npm install emodal-cypress-automation-framework@1.0.17

/// related to Feature file

npm install cypress cypress-cucumber-preprocessor  


run the feature file and check if its running


post that run npm run cypress:open which opens the spec files and feature files 

Click on the Runs tab of your project within the Cypress App.
Click Connect to Dashboard.
You will need to log in to record your tests, so you'll be prompted to log in to the Cypress Dashboard here if you haven't already done so. 


1. projectId: c9tb2j has been saved to your cypress.json file. Make sure to check this file into source control.

2. Run this command now, or in CI.

cypress run --record --key ef1880f1-16a5-4bab-8bb1-fad9d1916cff
