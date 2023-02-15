Feature: Create a Drop Bare transanction
	As a trucker user already logged to the application
	I want to go to create a Drop Bare appointment in Moves view
    then be able to perform various use cases such as reschedule, cancel 
    and rebook in the appointment

@moves
Scenario: Create a Drop Bare appointment
    Given The user creates a new Drop Bare Visit for ETSOAK
	Then The user filters by Move Status 'CONFIRMED' in advance search
    Then The user filters by Move Type 'DROP BARE CHASSIS' in advance search
    Then The ticket number is stored
    And The user resets the filters
    When The user searches the visit created by 'TICKET'
	#Then The Appointment is displayed with 'CONFIRMED' status
	#Then The user 'EDIT' the visit by 'SLOT' in the same day
	#Then The Appointments are displayed with 'CONFIRMED' and 'RESCHEDULED' status
	#Given The user filters by Move Status 'CONFIRMED' in advance search
	#When The user performs a new search to the last visit by 'BOOKING'
	#Then The Appointment is displayed with 'CONFIRMED' status
	#Then The user reschedule the visit by 'SLOT' in different day
	#Then The user performs a new search to the last visit by 'BOOKING'
	#Then The Appointment is displayed with 'CONFIRMED' status
	
	#Then The user cancels the appointment
	#Then The user filters by Move Status 'CANCELED' in advance search
	#Then The Appointment is displayed with 'CANCELED' status
	#Then The user 'REBOOK' the visit by 'SLOT' in the same day
	#Then The user performs a new search to the last visit by 'BOOKING'
	#Then The user filters by Move Status 'CONFIRMED' in advance search
	#Then The Appointment is displayed with 'CONFIRMED' status
	#Then The user logged out the application