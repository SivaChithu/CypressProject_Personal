Feature: Create a Drop Export Reservation
As a trucker user already logged in the application
I want to go to the Add Visit option in pregate moves screen
So that, the user is able to create a Drop Export appointment

@moves 
Scenario: Create a Drop Export appointment
    Given The user creates a new Drop Export Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with '*CONFIRMED' status

@moves
Scenario: Reschedule Drop Export appointment for the same day
	When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with '*CONFIRMED' status 
    Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Appointments are displayed with '*CONFIRMED' and 'RESCHEDULED' status
@moves
Scenario: Reschedule Drop Export appointment for Another day
    Given The user filters by Move Status '*CONFIRMED' in advance search
	When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	Then The user performs a new search to the last visit by 'BOOKING'
	Then The Appointment is displayed with '*CONFIRMED' status
	Then The ticket number is stored

	@moves
Scenario: Cancel Drop Export appointment 
	Given The user searches the visit created by 'TICKET'
	Then The Appointment is displayed with '*CONFIRMED' status
	Then The ticket number is stored
	Then The user cancels the appointment
    Then The Appointment is displayed with 'CANCELED' status


@moves
Scenario: Rebook canceled Drop Export appointment 
	When The user searches the visit created by 'TICKET'
	Then The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user performs a new search to the last visit by 'BOOKING'
	Then The user filters by Move Status '*CONFIRMED' in advance search
	Then The Appointment is displayed with '*CONFIRMED' status