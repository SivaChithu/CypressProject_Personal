Feature: Create a Drop Export Reservation
As a trucker user already logged in the application
I want to go to the Add Visit option in pregate moves screen
So that,will able to create a Drop Export appointment then perform reschedule, cancel and rebook actions

@moves 
Scenario: Create a Drop Export appointment
#DROP EXPORT PREGATE CREATE
    Given The user creates a new Drop Export Visit for PA
	When The user searches the visit created by 'BOOKING'
	And the user reload the page to wait TOS Confirmation
	Then The Appointment is displayed with '*CONFIRMED' status


