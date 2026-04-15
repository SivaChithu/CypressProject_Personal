const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");// have to import these, so that cypress can recognise cucumber keywords

  import { Trapacterminalmovesscripts } from "../pages/PageObject_Trapac_moves.js";  //D:\Auto\emodal.PregateAutomation\cypress\support\pages\PageObject_Trapac_moves.js
 const  trapacspecs =new Trapacterminalmovesscripts();
 
 Given('Login With Valid Trucker credintials', () => {
  trapacspecs.logineModal();
  
 });
// Step 2: Validate user navigated to the home page
Then('Validate user navigated to User Profile Page', () => {
  trapacspecs.verifyHomePage();
});

// Step 3: Validate User navigated to Add Appointment page
Then('Validate User navigated to Add Visit page', () => {
  trapacspecs.navigateToAddAppointment();
});

// Step 4: Verify user is able to provide Terminal, "<MoveTypes>", and "<ContainerNumber>" details
Then('Verify user is able to provide Terminal , {string} and {string} details',(MoveTypes,ContainerNumber) => {
 trapacspecs.AddToRequiredDataforTRAPAC(MoveTypes,ContainerNumber);   
 
});

// Step 5: Verify user is able to provide trucker name if mandatory for "<MoveTypes>"
Then('Verify user is able to provide trucker number if it is manadatory for {string} and {string} in the terminal',(MoveTypes,ContainerNumber) => {
    trapacspecs.TrapacAddMoveDetails(MoveTypes,ContainerNumber);

});

// Step 6: Verify user is able to select the time slot based on the "<MoveTypes>"
Then('Verify user is able to select the time slot based on Trapac terminal slots', () => {
  trapacspecs.TrapacChoseAppointmentTime();
});

// Step 7: Verify User is able to validate the confirmation page
Then('Verify User is able to validate the confirmation page for all movetypes', () => {
  trapacspecs.Trapacconfirmationpagevalidation();
});

// Step 8: Verify User is able to navigate to my appointment page and validate Pick Full appointment creation
Then('Verify User is able to navigaye to my appointment page and validating the Pick full appointment created by {string} for the Trpac terminal',(ContainerNumber) => {
   trapacspecs.TrapacValidatingPIckAppointmentinMyAppointmentpage(ContainerNumber)
  });