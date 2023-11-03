Feature: Create a Pick Bare transanction
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as create,
	  reschedule, cancel, and rebook the appointment.

@MyAppointments
Scenario: Create a Pick Bare appointment
    Given The user creates a new Pick Bare Visit for ETSOAK
    When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	When The user searches the visit created by 'BOOKING'
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	When The user searches the visit created by 'BOOKING'
	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
	When The user reload the page with defaultview
	When The user searches 'BOOKING' 
	Then The Appointment is displayed with 'CONFIRMED' status
	When The user cancels the appointment
	Then The user searches the cancelled visit 'BOOKING'
	Then The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	When The user searches the visit created by 'BOOKING'
    Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' and 'REBOOKED' status
	Then The Container number is displaying in the Booking watchlist
	
#	Then The user logged out the application