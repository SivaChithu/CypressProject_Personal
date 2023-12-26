Feature: Complete a Drop Empty transanction
    As a trucker user already logged in to the application
	I want to go to the Add Visit screen through My Appointments page
	So that, as a user, will be able to perform various use cases such as create,
	  reschedule, cancel, and rebook the appointment.

 @MyAppointments
 Scenario: Complete a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for ETSOAK
	Then The user filters by Move Status 'CONFIRMED' in advance search
	When The user searches 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE SAME DAY	
 	Then The user 'EDIT' the visit by 'DATE' in the same day
	Then The user filters by Move Status 'CONFIRMED' in advance search
	When The user searches 'CONTAINER' 
    Then The Appointment is displayed with 'CONFIRMED' status
 	Then The user reschedule the visit by 'DATE' in different day
#RESCHEDULE THE PREGATE FOR THE FUTURE DATE	
	Then The user filters by Move Status 'All' in advance search
	When The user searches 'CONTAINER'
 	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
	When The user reload the page with defaultview
	When The user searches 'CONTAINER' 
	Then The Appointment is displayed with 'CONFIRMED' status
#CANCEL THE PREGATE 
	Then The user cancels the appointment
	Then The Appointment is displayed with 'CANCELED' status
#REBOOK THE PREGATE
	Then The user 'REBOOK' the visit by 'DATE' in the same day
	Then The user filters by Move Status 'All' in advance search
	When The user searches 'CONTAINER'
    Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' and 'REBOOKED' status
	Then The Container number is displaying in the Container watchlist 
	#Then The user logged out the application


