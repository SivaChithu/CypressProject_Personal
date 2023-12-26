Feature: Complete a Drop Empty Reservation
As a trucker user already logged in the application
I want to go to the Add Visit option in pregate moves screen
So that,will able to create a Drop Empty appointment then perform reschedule, cancel and rebook actions

 @MyAppointments
Scenario: Complete a Drop Empty appointment for TRPOAK
    Given The user creates a new Drop Empty Visit for TRPOAK
	Then The user filters by Move Status 'CONFIRMED' in advance search
	When The user searches 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE SAME DAY	
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The user filters by Move Status 'CONFIRMED' in advance search
	When The user searches 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE FUTURE DATE	
	Then The user reschedule the visit by 'SLOT' in different day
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
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	Then The user filters by Move Status 'All' in advance search
	When The user searches 'CONTAINER'
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' and 'REBOOKED' status
	Then The Container number is displaying in the Container watchlist
	#Then The user logged out the application

   # Update dropEmpty JSON Object in hoat-TRPOAK.json file with valid container number, Iso and random truck plate