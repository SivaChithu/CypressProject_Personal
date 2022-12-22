Feature: Create a Pick Bare transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Bare appointment in Moves view
    then be able to perform various use cases such as reschedule, cancel 
    and rebook in the appointment

@moves
Scenario: Create a Pick Bare appointment
    Given The user creates a new Pick Bare Visit for ETSOAK
	When The user searches the visit created by 'BOOKING'
	And The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Pick Bare appointment for the same day
	When The user searches the visit created by 'BOOKING'
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status

@moves
Scenario: Reschedule Pick Bare appointment for Another day
	Given The user filters by Move Status 'CONFIRMED' in advance search
	When The user performs a new search to the last visit by 'BOOKING'
	And The Appointment is displayed with 'CONFIRMED' status
	And The user reschedule the visit by 'SLOT' in different day
	And The user performs a new search to the last visit by 'BOOKING'
	And The Appointment is displayed with 'CONFIRMED' status
	Then The ticket number is stored

@moves
Scenario: Cancel Pick Bare appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is displayed with 'CANCELED' status

@moves
Scenario: Rebook canceled Pick Bare appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user performs a new search to the last visit by 'BOOKING'
	Then The user filters by Move Status 'CONFIRMED' in advance search
	And The Appointment is displayed with 'CONFIRMED' status