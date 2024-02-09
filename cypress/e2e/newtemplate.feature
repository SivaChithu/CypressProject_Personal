Feature: Perform Various Actions on the Yard Template Screen for ETSOAK Terminal 
    As a terminal user already logged in to the application
	I want to navigate to the yardTemplate screen 
	So that, as a user, will be able to perform the required actions on the yard template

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





#@YardTemplateeModal
#Scenario: Delete a Yard Template
#Then The user delete the created yard template





