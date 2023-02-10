Feature: Complete a Drop Empty transanction
	As a trucker user already logged in the application
	I want to go to the Add Visit option in pregate moves screen
	So that, the user is able to perform various use cases such as creation,
	reschedule, cancel and rebook in the appointment

@gwmove
Scenario: Complete a Drop Empty appointment
    Given The user creates a new Drop Empty Visit for GBCDF
	When The user searches the visit created by 'CONTAINER'
	Then The Appointment is displayed with 'CONFIRMED' status