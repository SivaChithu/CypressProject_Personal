Feature: Create a Pick Bare transanction
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as create,
	  reschedule, cancel, and rebook the appointment.

@MyAppointments
Scenario: Create a Pick Bare appointment
    Given The user creates a new Pick Bare Visit for TRPOAK
    When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	When The user searches the visit created by 'BOOKING'
	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
#	Then The ticket number is stored
#	Then The user cancels the appointment
#	Then The user filters by Move Status 'CANCELED' in advance search
#	Then The Appointment is displayed with 'CANCELED' status
#	Then The user 'REBOOK' the visit by 'SLOT' in the same day
#	Then The user performs a new search to the last visit by 'BOOKING'
#	Then The user filters by Move Status 'CONFIRMED' in advance search
#	Then The Appointment is displayed with 'CONFIRMED' status
#	Then The user logged out the application