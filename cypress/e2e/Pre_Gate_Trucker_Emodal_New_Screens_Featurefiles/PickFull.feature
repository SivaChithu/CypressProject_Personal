Feature: Trucker should login with valid credintial and navigate to homepage
         Trucker should navigate to add apointment page and create pickfull appointment
         Validate pickfull movetype is created or not



Scenario Outline: End To End: User Should Login to Trucker credintials and created a appointment for pickfull and Submit Validation for the ETSLAX terminal validating the PINNUMBER Field
                   
Given Login With Valid credintials
Then Validate user navigated to home page
Then Validate User navigated to Add Appointment page 
Then Verify user is able to provide "<Terminal>", Trucker company and "<ContainerNumber>" details
Then Verify user is able to provide trucker name and should not provide the PIN number for "<Terminal>"
Then Verify user is able to select the time slot  
Then Verify User is able to validate the confirmation page 
Then Verify User is able to navigaye to my appointment page and validating the Pick full appointment created or not by "<ContainerNumber>"
Examples:
  | Terminal | ContainerNumber   |
  |TraPac LLC-Los Angeles| TERM276889|
  |Everport Terminal Services - Los Angeles| TERM9271636|
 

Scenario: Negative Case: Provide Duplicate Container Number and capture the Error Message while creating the Appointment  
Given URL is navigating to Add Appointment Page 
Then Validate Add Appointment page and Verify the page
Then Verify user is able to provide Trucker company and Terminal details 
Then Verify user is able to provide Duplicate Container number for Pick Full Appointment
Then Verify user is able to Validate Thrown Error Message   





 




