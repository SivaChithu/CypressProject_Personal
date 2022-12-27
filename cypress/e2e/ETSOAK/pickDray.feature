Feature: Create a Pick Dray transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Dray appointment in Moves view
    then be able to perform various use cases such as rebook same day, cancel 
    and rebook in a different day in the appointment

@moves
Scenario: Create a Pick Dray appointment
    Given The user creates a new Pick Dray Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'CONFIRMED' status

@moves
Scenario: Reschedule Pick Dray appointment for the same day
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with 'CONFIRMED' status
	Then The user 'EDIT' the visit by 'SLOT' in the same day
	And The Appointments are displayed with 'RESCHEDULED' and 'CONFIRMED' status

@moves
Scenario: Reschedule Pick Empty appointment for Another day
	When The user searches the visit created by 'BOOKING'
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit by 'DATE' in different day
	And The Appointments are displayed with 'RESCHEDULED' and '*CONFIRMED' status

@moves
Scenario: Cancel Pick Empty appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is displayed with 'CANCELED' status

@moves
Scenario: Rebook canceled Pick Empty appointment 
	When The user searches the visit created by 'TICKET'
	And The Appointment is displayed with 'CANCELED' status
	Then The user 'REBOOK' the visit by 'DATE' in the same day
	Then The user performs a new search to the last visit by 'BOOKING'
	And The Appointments are displayed with 'RESCHEDULED' and '*CONFIRMED' status