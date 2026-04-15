Feature: Creating Multiple terminals appointments for STS, E-modal Hoat, GNW, BNSF

Scenario Outline:Multiple Terminal Appointments should be Created for STS, E-modal Hoat, GNW, BNSF
    Given I am logged into the "<environment>" environment
    When I create an appointment for "<appointmentType>" in "<environment>" with container number "<containerNumber>"
    Then I Should navigate to the Choose appointment Time Stage and confirm Appointmnt is created in every "<environment>"
    Then User Should navigate to my appointment screen and validate appointments are created with same "<containerNumber>" for different "<environment>" 

    Examples:
      | environment | appointmentType | containerNumber |
      | POV         | DROP EMPTY      | RTRN3631543     |
     
   
      
    
      