Feature: Create a Dual Drop Empty and Pick Empty Appointment
	As a trucker user already logged in the application
	I want to create a Dual Appointment for Drop Empty and Pick Empty

@gwmove
Scenario: Create a Dual Drop Empty and Pick Empty Appointment
    Given The user creates a new Drop Empty and Pick Empty Dual Visit for GBCDF
    Then The Ticket number is stored from the Pop-up
	When The user searches the visit created by 'TICKETS'
	Then The DualAppointments are displayed with 'CONFIRMED' and 'CONFIRMED' status
    Then The user logged out the application