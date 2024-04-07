Feature: Perform Various Actions on the Yard Template Screen for ETSOAK Terminal 
    As a terminal user already logged in to the application
	I want to navigate to the yardTemplate screen 
	So that, as a user, will be able to perform the required actions on the yard template

@YardTemplateeModal
Scenario Outline: Create a New Template then Adjust the capacity capacity for a specific yard area and time slot
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity randomly with some yard area and time slots
    Examples:
    |template Name|
	|RED DAY 15|

@YardTemplateeModal
Scenario Outline: Copy the exisiting Yard Template to create a new template
Given The user Navigates to ETSOAK terminal site
Then The user Copy the exisiting Yard Template '<existingTemplate>' to create a new tmplate '<newTemplate>'  
    Examples:
    |existingTemplate|newTemplate|
	|ABC WORLD 1|New work day 28|

@YardTemplateeModal
Scenario Outline: Delete a Yard Template
Then The user delete the created yard template '<yardTemplate>'
    Examples:
    |yardTemplate|
	|New work day 28|

@YardTemplateeModal
Scenario Outline: Create a New Template then adjust the capacity for multiple yard area with single time window
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity '<capacity>' for single time windows '<timeSlot>' multiple yard areas
    Examples:
    |template Name|timeSlot|capacity|
	|WORKDAY12|07:00-08:00|50|

@YardTemplateeModal
Scenario Outline: Create a New Template then adjust the capacity for single yard area and multiple time windows
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity for single yard area '<yardArea>' multiple time windows
    Examples:
    |template Name|yardArea|
	|WORKDAY13|A1|
	|WORKDAY14|Y1|

@YardTemplateeModal
Scenario Outline: Create a New Template and group some yard areas
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user group some yard areas
    Examples:
    |template Name|
	|WORKDAY15|

@YardTemplateeModal
Scenario Outline: Create a New Template and adjust the capacity for some yard areas
Given The user Navigates to ETSOAK terminal site
Then The user Creates a new yard template: '<template Name>'
Then The user adjust the capacity for some yard areas
    Examples:
    |template Name|
	|WORKDAY16|











