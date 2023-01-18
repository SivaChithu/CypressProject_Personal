Feature: Create a Pick Dray transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Dray appointment in Moves view
    then be able to perform various use cases such as rebook same day, cancel 
    and rebook in a different day in the appointment

@moves
Scenario: Create a Pick Dray appointment
    Given The user creates a new Pick Dray Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Pick Dray appointment for the same day
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status

@moves
Scenario: Reschedule Pick Dray appointment for Another day
	Given The user filters by Move Status 'CONFIRMED' in advance search
	When The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The ticket number is stored

@moves
Scenario: Cancel Pick Dray appointment 
	Given The user searches the visit created by 'TICKET'
	When The Appointment is displayed with 'CONFIRMED' status
	Then The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status

@moves
Scenario: Rebook canceled Pick Dray appointment 
	Given The user searches the visit created by 'TICKET'
	Then The Appointment is displayed with 'CANCELED' status
	When The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user filters by Move Status 'CONFIRMED' in advance search
	Then The Appointment is displayed with 'CONFIRMED' status