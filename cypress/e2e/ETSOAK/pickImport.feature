Feature: Complete a Pick Import transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to perform various use cases such as creation,
	reschedule, cancel and rebook in the appointment

@moves
Scenario: Complete a Pick Import appointment
    Given The user creates a new Pick Import Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status
	Then The user filters by Move Status 'CONFIRMED' in advance search
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The ticket number is stored
	Then The user cancels the appointment
	Then The user filters by Move Status 'CANCELED' in advance search
	Then The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user filters by Move Status 'CONFIRMED' in advance search
	Then The Appointment is displayed with 'CONFIRMED' status
    Then The user logged out the application

   