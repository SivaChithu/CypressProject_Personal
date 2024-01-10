Feature: Create a Dual Drop Export and Pick Import Appointment
	As a trucker user already logged in the application
	I want to create a Dual Appointment for Drop Load and Pick Load

@MyAppointments
Scenario: Create a Dual Drop Export and Pick Import Appointment
    Given The user creates a new Drop Export and Pick Import Dual Visit for PCT
    When The user searches 'CONTAINER'
	#Then The Appointment is displayed with 'CONFIRMED' status
	#Then The ticket number is stored
	#And The user resets the filters
	#When The user searches the visit created by 'TICKETS'
	And the user reload the page to wait TOS Confirmation
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application