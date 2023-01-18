Feature: Create a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to create a Drop Empty appointment

@moves
Scenario: Create a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Drop Empty appointment for the same day
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'DATE' in the same day
	Then The Appointment is displayed with 'CONFIRMED' status

@moves 
Scenario: Reschedule Drop Empty appointment for Another day
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'DATE' in different day
	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
	Then The user performs a new search to the last visit by 'TICKET'
	Then The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Cancel Drop Empty appointment 
	When The user searches the visit created by 'TICKET'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status


@moves
Scenario: Rebook canceled Drop Empty appointment 
	When The user searches the visit created by 'TICKET'
	Then The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'DATE' in the same day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status