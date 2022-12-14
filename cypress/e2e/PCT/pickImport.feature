Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to Add Visit option in pregate moves screen
	and create a Pick Import appointment

@moves
Scenario: Create a Pick Import appointment
    Given The user creates a new Pick Import Visit for PCT
	When The user searches the visit created by 'CONTAINER'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with '*CONFIRMED' status

@moves
Scenario: Reschedule Pick Import appointment for the same day
	Given The user searches the visit created by 'CONTAINER'
	When The Appointment is displayed with '*CONFIRMED' status
	And The user 'EDIT' the visit by 'SLOT' in the same day
	And the user reload the page to wait TOS Confirmation
	Then The Appointments are displayed with '*CONFIRMED' and 'RESCHEDULED' status

@moves
Scenario: Reschedule Pick Import appointment for Another day
	Given The user filters by Move Status '*CONFIRMED' in advance search
	And The user performs a new search to the last visit by 'CONTAINER'
	And The Appointment is displayed with '*CONFIRMED' status
	When The user reschedule the visit by 'SLOT' in different day
	And The user filters by Move Status 'PENDING' in advance search
	And The ticket number is stored
	And The user resets the filters
	Then The user searches the visit created by 'TICKET'
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with '*CONFIRMED' status
	And The ticket number is stored

@moves
Scenario: Cancel Pick Import appointment 
	Given The user searches the visit created by 'TICKET'
	When The Appointment is displayed with '*CONFIRMED' status
	And The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status

@moves
Scenario: Rebook canceled Pick Import appointment 
	Given The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CANCELED' status
	When The user 'REBOOK' the visit by 'SLOT' in the same day
	And The user filters by Move Status 'PENDING' in advance search
	And The user performs a new search to the last visit by 'CONTAINER'
	And The ticket number is stored
	And The user resets the filters
	Then The user searches the visit created by 'TICKET'
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with '*CONFIRMED' status
