Feature: Complete a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to perform various use cases such as creation,
	reschedule, cancel and rebook in the appointment

@gwmove
Scenario: Complete a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for GBCDF
	Then The Ticket number is stored from the Pop-up
	When The user searches 'CONTAINER'
	And the user reload the page to wait TOS Confirmation
    Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE SAME DAY
 	Then The user 'EDIT' the visit by 'SLOT' in the same day
	Then The Ticket number is stored from the Pop-up
	When The user searches 'CONTAINER'
	And the user reload the page to wait TOS Confirmation
    Then The Appointment is displayed with 'CONFIRMED' status
#RESCHEDULE THE PREGATE FOR THE FUTURE DATE
 	Then The user reschedule the visit by 'SLOT' in different day
	Then The Ticket number is stored from the Pop-up
	Then The user filters by Move Status 'All' in advance search
	When The user searches 'CONTAINER'
#	And the user reload the page to wait TOS Confirmation
 	Then The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status
#CANCEL THE PREGATE 
    When The user reload the page with defaultview
	When The user searches 'CONTAINER' 
	Then The Appointment is displayed with 'CONFIRMED' status
 	Then The user cancels the appointment
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with 'CANCELED' status
#REBOOK THE PREGATE
 	Then The user 'REBOOKGW' the visit by 'SLOT' in the same day
	Then The Ticket number is stored from the Pop-up
	Then The user filters by Move Status 'All' in advance search
	When The user searches 'CONTAINER'
	And the user reload the page to wait TOS Confirmation
	Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' and 'REBOOKED' status
	Then The Container number is displaying in the Container watchlist
	#Then The user logged out the application
	