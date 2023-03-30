Feature: Complete a Pick Empty transanction
	As a trucker user already logged in the application
	I want to go to the Multi Visit option in Add Appointment screen
	So that, the user is able to perform various use cases such as creation,
	reschedule, cancel and rebook in the appointment

    @addappt 
    Scenario: Create a Multi visit Pick Empty appointment
    Given The user creates a new Pick Empty Multi Visit for ETSOAK
	
    @addappt 
    Scenario: Create a Multi visit Pick Empty appointment with file selection
	Given The user creates a new Pick Empty Multi Visit for ETSOAK By selecting file