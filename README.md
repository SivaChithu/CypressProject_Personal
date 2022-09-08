# Introduction

This is the Functional UI automated framework for Pregate.

# Getting Started

# Prerequisites

1. **Install IDE**:
   Visual Studio Code is the preferred IDE for Cypress projects.
   You can download Visual Studio Code from here: https://code.visualstudio.com/download

2. **Install Node.js version 16:** 
   We need to install Node.js v16 because we need to use npm and npx which get downloaded along with node.js.
   You can download node.js from here: https://nodejs.org/en/download/

3. **Install git:** 
   You can download git from here: https://git-scm.com/downloads

# Steps To Clone Git Repo

- Go to location where you want to clone the project. Right click and choose “git bash here”

![Step 1](./Images/Step1.png)

- Clone the repo using this git command --->
   > git clone https://aisemodal.visualstudio.com/eModal%20Product/_git/emodal.PregateAutomation

![Step 2](./Images/Step2.png)

- Once the repository cloning gets completed, we should move inside the "“eModal.PregateAutomation”" folder
   > cd eModal.PregateAutomation

![Step 3](./Images/Step3.png)

- We are on the main branch, we need to change to development branch using the git checkout command
   > git checkout development

![Step 4](./Images/Step4.png)

- Now we need to install this https://aisemodal.visualstudio.com/eModal%20Product/_wiki/wikis/eModal-Product.wiki/2121/eModal-Cypress-Framework-(emodal-npm-package)

# Project Set Up In Visual Studio Code

- Open visual studio code and choose open folder

![Step 5](./Images/Step5.png)

- Select the framework folder and then in visual studio code project structure will be as shown below

![Step 6](./Images/Step6.png)

- Here @Joryi will add information about Eslint

# Installation And Set-Up

- Now that you have all set, you need to execute `npm i` command (you can do this opening an integrated terminal on VS Code)
   **Note:** we recommend to also do a `npm ci` to fix any vulnerabilities that we may have

![Step 7](./Images/Step7.png)

# Plugins used in Vscode

- Open Extensions tab and Install: 
   1. ***ESLint*** 
   1. ***Prettier - Code Formatter*** 
   1. ***Cucumber (Gherkin) Full Support***
   1. ***VSCode Great Icons***

- Open **File → Preferences → Settings** and search for *Default Formatter*

- Set **Prettier - Code Formatter** as the Default Formatter

![Step 8](./Images/DefaultFormatter.png)

- Search Format On Save and Enabled it

![Step 9](./Images/FormatOnSave.png)

- Open **File → Preferences → File Icon Theme** and select __VSCode Great Icons.__

# Guidelines

We are going to follow the guidelines detailed on the Wiki section: https://aisemodal.visualstudio.com/eModal%20Product/_wiki/wikis/eModal-Product.wiki/2646/Pregate-Automated-Functional-tests
