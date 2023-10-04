Feature: Complete a Drop Empty transanction
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as creation,
	   reschedule, cancel, and rebook with the appointment.

 @MyAppointments
 Scenario: Complete a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for ETSOAK
 	When The user searches the visit created by 'CONTAINER'
    Then The Appointment is displayed with 'CONFIRMED' status
 	Then The user 'EDIT' the visit by 'DATE' in the same day
	When The user searches the visit created by 'CONTAINER'
    Then The Appointment is displayed with 'CONFIRMED' status
 	Then The user reschedule the visit by 'DATE' in different day
	When The user searches the visit created by 'CONTAINER'
 	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
 	#Then The user performs a new search to the last visit by 'TICKET'
 #	Then The Appointment is displayed with 'CONFIRMED' status
 #	Then The user cancels the appointment
 #	Then The Appointment is displayed with 'CANCELED' status
 #	Then The user 'REBOOK' the visit by 'DATE' in the same day
 #	Then The user performs a new search to the last visit by 'CONTAINER'
 #	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
 #	Then The user logged out the application

