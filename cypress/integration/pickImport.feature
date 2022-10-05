Feature: Create a Pick Import transanction
	As a trucker user already logged to the application
	I want to go to the Add Visit option in pregate moves screen
	So that the user is able to create a Pick Import appointment

Background:
	Given that the user logged in the application

Scenario: Create a Pick Import appointment
	When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
    And The user creates a new Pick Import Visit
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status



Scenario: Reschedule Pick Import appointment for the same day
    When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user reschedule the visit with a different slot in the same day
	And The Appointment is displayed with 'RESCHEDULED' status



Scenario: Reschedule Pick Import appointment for Another day
    When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
	Then The user searches the visit created
	And The Appointment is displayed with 'RESCHEDULED' status
	Then The user reschedule the visit with a different slot in another day
	And The user performs a new search to the last visit
	And The Appointment is displayed with '*CONFIRMED' status



Scenario: Cancel Pick Import appointment 
    When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
	Then The user searches the visit created
	And The Appointment is displayed with '*CONFIRMED' status
	Then The user cancels the appointment
	And The Appointment is not displayed in Visits



Scenario: Rebook canceled Pick Import appointment 
    When The user clicks on Moves tab
    Then Moves page will be displayed with the latest moves created
	Then The user searches the visit created
	And The move is displayed with 'CANCELED' status
	Then The user rebooks the appointment
	Then The user performs a new search to the last visit
	And The move is displayed with '*CONFIRMED' status