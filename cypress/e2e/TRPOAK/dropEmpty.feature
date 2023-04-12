Feature: Complete a Drop Empty Reservation
As a trucker user already logged in the application
I want to go to the Add Visit option in pregate moves screen
So that,will able to create a Drop Empty appointment then perform reschedule, cancel and rebook actions

@moves
Scenario: Complete a Drop Empty appointment for TRPOAK
    Given The user creates a new Drop Empty Visit for TRPOAK
	And The user filters by Move Status 'CONFIRMED' in advance search
	When The user searches the visit created by 'CONTAINER'
	Then The user reload the page to wait for ASB Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
   Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user reload the page to wait for ASB Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
	Then The user reschedule the visit by 'SLOT' in different day
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user reload the page to wait for ASB Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
   Then The user cancels the appointment
	And The ticket number is stored
	And The user filters by Move Status 'CANCELED' in advance search
	Then The user performs a new search to the last visit by 'TICKET'
	Then The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'SLOT' in the same day
	And The user resets the filters
	And The user filters by Move Status 'CONFIRMED' in advance search
	Then The user performs a new search to the last visit by 'CONTAINER'
	Then The user reload the page to wait for ASB Confirmation
	Then The Appointment is displayed with 'CONFIRMED' status
	And The ticket number is stored
   Then The Container number is displaying in the Container watchlist
   Then the user log out from the Container watchlist

   # Update dropEmpty JSON Object in hoat-TRPOAK.json file with valid container number, Iso and random truck plate