Feature: Create a Drop Dray Reservation
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to create a Drop Dray appointment

@moves 
Scenario: Create a Drop Dray appointment
    Given The user creates a new Drop Dray Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Drop Dray appointment for the same day
	Given The user searches the visit created by 'CONTAINER'
	When The Appointment is displayed with 'CONFIRMED' status 
	And The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status


