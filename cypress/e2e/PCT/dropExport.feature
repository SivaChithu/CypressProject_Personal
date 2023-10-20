Feature: Create a Drop Export Reservation
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as create,
	  reschedule, cancel, and rebook the appointment.

@MyAppointments
Scenario: Create a Drop Export appointment
#DROP EXPORT PREGATE CREATE
    Given The user creates a new Drop Export Visit for PCT
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE SAME DAY
    Then The user 'EDIT' the visit by 'SLOT' in the same day
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE FUTURE DATE
	Then The user reschedule the visit by 'SLOT' in different day
	And the user reload the page to wait TOS Confirmation
	And The Appointment is displayed with 'CONFIRMED' status
#CANCEL THE PREGATE
#	Then The user cancels the appointment
	#Then The Appointment is displayed with 'CANCELED' status
#REBOOK THE CANCELED PREGATE
#	Then The user 'REBOOK' the visit by 'DATE' in the same day
	#And The user filters by Move Status 'PENDING' in advance search
	#And The user performs a new search to the last visit by 'CONTAINER'
	#And The ticket number is stored
	#And The user resets the filters
	#Then The user searches the visit created by 'TICKET'
#	And the user reload the page to wait TOS Confirmation
	#And The Appointment is displayed with '*CONFIRMED' status
  #  Then The user logged out the application

# Update dropExport JSON Object in hoat-PA.json file with valid reference number, random container number and truck plate