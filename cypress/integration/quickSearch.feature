Feature: Perform a quick search in Visits
Background:
	Given that the user logged in the application
	
Scenario: Search visits by attributes in the appointment
	When The user clicks on Visits tab
    Then Visits page will be displayed with the latest visits created
	And The user performs a quick search to find a truck plate
	Then The results will be narrowed to match the search criteria