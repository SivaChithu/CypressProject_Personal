Feature: Create a Pick Empty transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Empty appointment in Visits view
    then be able to perform various use cases such as reschedule, cancel 
    and rebook in the appointment

@visits
Scenario: Create a Pick Empty appointment
    And The user creates a new Pick Empty Visit
	Then The user searches the visit created
	And The Appointment is displayed with 'CONFIRMED' status

@visits
Scenario: Reschedule Pick Import appointment for the same day
	Then The user searches the visit created
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit with a different slot in the same day
	And The Appointment is displayed with 'RESCHEDULED' status for Pick Empty

@visits
Scenario: Reschedule Pick Import appointment for Another day
	Then The user searches the visit created
	And The Appointment is displayed with 'RESCHEDULED' status for Pick Empty
	Then The user reschedule the visit with a different slot in another day
	And The user performs a new search to the last visit
	And The Appointment is displayed with 'CONFIRMED' status

@visits
Scenario: Cancel Pick Import appointment 
	Then The user searches the visit created
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is not displayed in Visits

@moves
Scenario: Rebook canceled Pick Import appointment 
	Then The user searches the visit created
	And The move is displayed with 'CANCELED' status
	Then The user rebooks the appointment
	Then The user performs a new search to the last visit
	And The move is displayed with 'CONFIRMED' status