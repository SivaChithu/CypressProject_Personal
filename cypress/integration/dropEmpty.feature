Feature: Create a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to create a Drop Empty appointment

@visits
Scenario: Create a Drop Empty appointment
    And The user creates a new Drop Empty Visit
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status

@visits
Scenario: Reschedule Drop Empty appointment for the same day
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit with a different slot in the same day
	And The Appointment is displayed with 'RESCHEDULED' status

@visits
Scenario: Reschedule Drop Empty appointment for Another day
	Then The user searches the visit created
	And The Appointment is displayed with 'RESCHEDULED' status
	Then The user reschedule the visit with a different slot in another day
	And The user performs a new search to the last visit
	And The Appointment is displayed with '*CONFIRMED' status

@visits
Scenario: Cancel Drop Empty appointment 
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is not displayed in Visits


@moves
Scenario: Rebook canceled Drop Empty appointment 
	Then The user searches the visit created
	And The move is displayed with 'CANCELED' status
	Then The user rebooks the appointment
	Then The user performs a new search to the last visit
	And The move is displayed with '*CONFIRMED' status