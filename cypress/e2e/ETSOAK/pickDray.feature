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
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status
	Given The user filters by Move Status 'CONFIRMED' in advance search
	When The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The ticket number is stored
	Then The user cancels the appointment
	Then The user filters by Move Status 'CANCELED' in advance search
	Then The Appointment is displayed with 'CANCELED' status
	When The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user filters by Move Status 'CONFIRMED' in advance search
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user logged out the application