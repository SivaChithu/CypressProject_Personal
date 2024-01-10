Feature: Create a Twin Pick Import Appointment
	As a trucker user already logged in the application
	I want to create a Twin Appointment for Pick Import

@MyAppointments
Scenario: Create a Twin Pick Import Appointment
    Given The user creates a new Pick Import Twin Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	#Then The ticket number is stored
	#When The user searches the visit created by 'TICKETS'
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application