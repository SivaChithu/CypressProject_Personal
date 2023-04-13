Feature: Complete a Pick Import transanction
	As a trucker user already logged in the application
	I want to go to the Multi Visit option in Add Appointment screen
	So that, the user is able to perform various use cases such as creation,
	reschedule, cancel and rebook in the appointment for Pick Import

    #@addappt 
    #Scenario: Create a Multi visit Pick Import appointment
    #Given The user creates a new Pick Import Multi Visit
    #When The user goes to the Pregate Moves screen
    #And The user searches the visit created by 'CONTAINERS' with MultiVisit
	
    @addappt 
    Scenario: Create a Multi visit Pick Import appointment with file selection
	Given The user creates a new Pick Import Multi Visit By selecting file
    When The user goes to the Pregate Moves screen
    And The user searches the visit created by 'CONTAINERS' with MultiVisit
