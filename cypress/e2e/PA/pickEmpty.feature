Feature: Create a Pick Empty transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Empty appointment in Visits view
    then be able to perform various use cases such as rebook, cancel 
    and rebook in the appointment

@moves
Scenario: Create a Pick Empty appointment
    Given The user creates a new Pick Empty Visit for PA
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with '*CONFIRMED' status
	Then The user 'EDIT' the visit by 'DATE' in the same day
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit by 'DATE' in different day
	And The user filters by Move Status 'PENDING' in advance search
	And The ticket number is stored
	And The user resets the filters
	Then The user searches the visit created by 'TICKET'
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status
	Then The user logged out the application