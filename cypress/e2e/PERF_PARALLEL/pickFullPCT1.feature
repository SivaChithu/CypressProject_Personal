Feature: Complete a Pick Full Appointment creation
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user can create the pick full Appointment


Scenario Outline: Create a pick full appointment for the PCT terminal in hoat
Given The user login to the emodal hoat application using the '<username>' and '<password>'
Then The user legacychandan Navigates to the add appointments screen
Then The User Creates a Pick full Visit for PCT terminal using the container '<importcontainer>'
    Examples:
    |username|password|importcontainer|
	|legacychandan|advent12|CFFS4758685|


