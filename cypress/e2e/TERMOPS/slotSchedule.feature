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
	| DROP EMPTY |

@SlotSchedule
Scenario Outline: Add a new Time slot to the existing slot schedule for PCT terminal
Given The user Navigates to PCT terminal site
Then The user selects the move type '<moveType>'
Then The user Navigates to the add time slots pop-up of '<moveType>' Schedule
Then The user selects the New slot '<From>' to '<To>'
Then The user selects the '<Copy From>' Slot 
Then The user verifies the summary and click Submit for '<moveType>' move
    Examples:
    |moveType|From|To|Copy From|
	| PICK FULL |02:00|02:30|08:00 - 09:00|


