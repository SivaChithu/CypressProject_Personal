Feature: Create a Pick Empty transanction
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as create,
	  reschedule, cancel, and rebook the appointment.

@MyAppointments
Scenario: Create a Pick Empty appointment
    Given The user creates a new Pick Empty Visit for PCT
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'DATE' in the same day
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'DATE' in different day
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with 'CONFIRMED' status
#	Then The user cancels the appointment
#	Then The Appointment is displayed with 'CANCELED' status
	#Then The user logged out the application