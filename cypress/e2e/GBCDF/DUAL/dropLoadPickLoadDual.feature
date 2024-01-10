Feature: Create a Dual Drop Load and Pick Load Appointment
	As a trucker user already logged in the application
	I want to create a Dual Appointment for Drop Load and Pick Load

@gwmove
Scenario: Create a Dual Drop Load and Pick Load Appointment
    Given The user creates a new Drop Load and Pick Load Dual Visit for GBCDF
    Then The Ticket number is stored from the Pop-up
	When The user searches the visit created by 'TICKETS'
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application