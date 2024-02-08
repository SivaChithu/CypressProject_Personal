Feature: Create a New Template through yard template screen for ETSOAK Terminal 
    As a terminal user already logged in to the application
	I want to navigate to the yardTemplate screen 
	So that, as a user, will be able to perform the required actions on the yard template

@YardTemplateeModal
Scenario Outline: Create a New Template and adjust the capacity for some yard areas
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity for single yard area multiple time windows
    Examples:
    |template Name|
	|ABC WORLD 7777|
@YardTemplateeModal
Scenario Outline: Create a New Template and group some yard areas
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user group some yard areas
    Examples:
    |template Name|
	|New world100|
@YardTemplateeModal
Scenario Outline: Create a New Template and adjust the capacity for some yard areas
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity for some yard areas
    Examples:
    |template Name|
	|New world101|

#@YardTemplateeModal
#Scenario: Delete a Yard Template
#Then The user delete the created yard template





