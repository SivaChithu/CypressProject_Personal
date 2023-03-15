Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to Add Visit option in pregate moves screen
	and create a Pick Import appointment

@moves
Scenario: Create a Pick Import appointment
    Given The user creates a new Pick Import Visit for PA
	When The user searches the visit created by 'CONTAINER'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with '*CONFIRMED' status
	And The user 'EDIT' the visit by 'SLOT' in the same day
	And the user reload the page to wait TOS Confirmation
	Then The Appointments are displayed with '*CONFIRMED' and 'RESCHEDULED' status
	When The user reschedule the visit by 'SLOT' in different day
	And The user filters by Move Status 'PENDING' in advance search
	And The ticket number is stored
	And The user resets the filters
	Then The user searches the visit created by 'TICKET'
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with '*CONFIRMED' status
	And The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status
	Then The user logged out the application
