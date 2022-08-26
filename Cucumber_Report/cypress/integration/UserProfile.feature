Feature: UserProfile-Regression

    Here, you can add some description for the feature file. Please note that before moving to the next statement, press enter and then tab button. 

    Scenario:  User is Logged in 
        Given User is Logged in
        Given We click on Edit button
        When We update First Name
        And Click on Save Button
        Then First Name is updated with New Value
     Scenario:  User is Able to Edit Lastname 
        Given User is Logged in
        Given We click on Edit button
        When We update Last Name
        And Click on Save Button
        Then Last Name is updated with New Value
        


       