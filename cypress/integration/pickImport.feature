Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to the Add Visit option in pregate moves screen
	So that the user is able to create a Pick Import appointment

@visits
Scenario: Create a Pick Import appointment
    And The user creates a new Pick Import Visit
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status

@visits
Scenario: Reschedule Pick Import appointment for the same day
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit with a different slot in the same day
	And The Appointment is displayed with 'RESCHEDULED' status

@visits
Scenario: Reschedule Pick Import appointment for Another day
	Then The user searches the visit created
	And The Appointment is displayed with 'RESCHEDULED' status
	Then The user reschedule the visit with a different slot in another day
	And The user performs a new search to the last visit
	And The Appointment is displayed with '*CONFIRMED' status

@visits
Scenario: Cancel Pick Import appointment 
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is not displayed in Visits

@moves
Scenario: Rebook canceled Pick Import appointment 
	Then The user searches the visit created
	And The move is displayed with 'CANCELED' status
	Then The user rebooks the appointment
	Then The user performs a new search to the last visit
	And The move is displayed with '*CONFIRMED' status