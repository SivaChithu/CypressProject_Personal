Feature: Create a Twin Drop Empty Appointment
	As a trucker user already logged in the application
	I want to create a Twin Appointment for Drop Empty

@gwmove
Scenario: Create a Twin Drop Empty Appointment
    Given The user creates a new Drop Empty Twin Visit for GBCDF
	Then The Ticket number is stored from the Pop-up
	When The user searches the visit created by 'TICKETS'
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application