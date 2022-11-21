Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to the Add Visit option in pregate moves screen
	So that the user is able to create a Pick Import appointment

@moves
Scenario: Create a Pick Import appointment
    Given The user creates a new Pick Import Visit
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Pick Import appointment for the same day
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	And The Appointment is displayed with 'RESCHEDULED' status

@moves
Scenario: Reschedule Pick Import appointment for Another day
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'RESCHEDULED' status
	And The user reschedule the visit by 'DATE' in different day
	And The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
	And The user performs a new search to the last visit
	And The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Cancel Pick Import appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CONFIRMED' status
	And The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status

@moves
Scenario: Rebook canceled Pick Import appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CANCELED' status
	Then The user 'RESCHEDULE' the visit by 'DATE' in the same day
	Then The user performs a new search to the last visit
	And The Appointment is displayed with 'CONFIRMED' status