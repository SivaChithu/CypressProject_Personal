Feature: Create a Drop Export Reservation
As a trucker user already logged in the application
I want to go to the Add Visit option in pregate moves screen
So that, the user is able to create a Drop Export appointment

@moves 
Scenario: Create a Drop Export appointment
    Given The user creates a new Drop Export Visit for ETSOAK
	When The user searches the visit created by 'CONTAINER'
	And The Appointment is displayed with '*CONFIRMED' status