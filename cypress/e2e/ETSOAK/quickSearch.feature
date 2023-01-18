Feature: Perform a quick search in Visits

@visits
Scenario: Search visits by attributes in the appointment
	Then The user performs a quick search to find a truck plate
	Then The results will be narrowed to match the search criteria