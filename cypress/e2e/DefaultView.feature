Feature: Perform actions in defaultview
@MyAppointments
Scenario: Default View creation and deletion
When User selects DefaultView 
 Then User verify From and To dates
 Then User Searches data by selecting a Terminal
 Then User Searches data by selecting a TruckingCompany
 Then User Searches data by selecting a MoveType
 Then User Searches data by selecting a ISO
 Then User Searches data by selecting a CheckedIn
 Then User Searches data by selecting a SingleOrDual
 Then User Searches data by entering a Line
 Then User Searches data by entering a TruckPlate 
# Then User Searches data by entering a Ticket number
# Then User Searches data by entering a ContainerNumber
# Then User Searches data by entering a ReferenceNumber

