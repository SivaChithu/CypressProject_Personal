Feature: Creating Multiple Move Type Appointments like PICK FULL, DROP FULL, PICK EMPTY,DROP EMPTY For the TraPac LLC-Los Angeles Terminal

Scenario Outline:Multiple Move Type Appointment Creation For The TraPac LLC-Los Angeles Terminal
Given Login With Valid Trucker credintials
Then Validate user navigated to User Profile Page
Then Validate User navigated to Add Visit page 
Then Verify user is able to provide Terminal , "<MoveTypes>" and "<ContainerNumber>" details
Then Verify user is able to provide trucker number if it is manadatory for "<MoveTypes>" and "<ContainerNumber>" in the terminal
Then Verify user is able to select the time slot based on Trapac terminal slots
Then Verify User is able to validate the confirmation page for all movetypes
Then Verify User is able to navigaye to my appointment page and validating the Pick full appointment created by "<ContainerNumber>" for the Trpac terminal 
Examples:
  |MoveTypes   |ContainerNumber|
  |PICK FULL   |NOOR7012613    |
  |DROP FULL   |BOXEWQ19       |
  |PICK EMPTY  |RAEQPF22       |
  |DROP EMPTY  |KAKL8428471    |