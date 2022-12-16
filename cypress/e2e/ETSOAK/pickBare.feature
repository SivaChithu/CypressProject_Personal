Feature: Create a Pick Bare transanction
	As a trucker user already logged to the application
	I want to go to create a Pick Bare appointment in Moves view
    then be able to perform various use cases such as reschedule, cancel 
    and rebook in the appointment

@moves
Scenario: Create a Pick Bare appointment
    Given The user creates a new Pick Bare Visit for ETSOAK
	When The user searches the visit created by 'BOOKING'
	And The Appointment is displayed with 'CONFIRMED' status
