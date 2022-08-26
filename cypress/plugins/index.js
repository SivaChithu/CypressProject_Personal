/// <reference types="cypress" />

const faker = require('faker');

/**
 * @type {Cypress.PluginConfig}
 */
 const xlsx = require('node-xlsx').default; // calling xlsx plugin explicitly
 const fs = require('fs');  // for file
 const path = require('path');  // for file path
 
module.exports = (on, config) => {
  require('cypress-mochawesome-reporter/plugin')(on);
  on("task", {
    log (message) {
      console.log(message)
      return null
    },
  }),
  on('task', { parseXlsx({ filePath }) 
  { return new Promise((resolve, reject) =>
    { try 
     {
        const jsonData = xlsx.parse(fs.readFileSync(filePath)); 
        resolve(jsonData);
        } catch (e) 
        {
           reject(e);
        } 
       });
      } 
     }); 
 // return config
}
