Feature: Create a Twin Pick Load Appointment
	As a trucker user already logged in the application
	I want to create a Twin Appointment for Pick Load

@gwmove
Scenario: Create a Twin Pick Load Appointment
    Given The user creates a new Pick Load Twin Visit for GBCDF
    Then The Ticket number is stored from the Pop-up
	When The user searches the visit created by 'TICKETS'
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application