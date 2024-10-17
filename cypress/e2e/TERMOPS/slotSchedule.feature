Feature: Perform Various Actions on the new Slot Schedule Screen for the PCT Terminal 
    As a terminal user already logged in to the application
	I want to navigate to the new Slot Schedule Screen 
	So that, as a user, will be able to perform the required actions on the new Slot Schedule Screen


@SlotSchedule
Scenario Outline: Navigate to the new slot schedule screen of PCT terminal and select the move type
Given The user Navigates to PCT terminal site
Then The user selects the move type '<moveType>'
    Examples:
    |moveType|
	| PICK FULL |