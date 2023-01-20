Feature: Create a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to create a Drop Empty appointment

@moves
Scenario: Create a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for PA
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status