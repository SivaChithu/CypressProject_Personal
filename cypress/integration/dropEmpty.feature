Feature: Create a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to create a Drop Empty appointment

Background:
	Given that the user logged in the application

@focus
Scenario: Create a Drop Empty Appointment
    When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
    And The user creates a new Drop Empty Visit
	Then The user searches the visit created
	And The Appointment is displayed with CONFIRMED status