Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to the Add Visit option in pregate moves screen
	So that the user is able to create a Pick Import appointment

Background:
	Given that the user logged in the application

Scenario Outline: Create a PickImport appointment
	Given that the user navigates to the Pregate Move screen from "<page>"
	When the user click on the Add Visit button
	And the user select "<value>" terminal
	And the user type the information for Pick Import with this "<container-number>"
	Then the user click on Save and Close

Examples:
| page | value | container-number |
| PREGATE MOVES | ETSLAX | JPUV0812088 |
