
const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");// have to import these, so that cypress can recognise cucumber keywords

  import { LoginPage } from "../pages/emodalloginpage";
 const loginpage =new LoginPage();

 //let ticket;
  Given('Login With Valid credintials', () => {
  loginpage.logineModal();
  });

  Then('Validate user navigated to home page', () => {
  loginpage.verifyHomePage();
  });

  Then('Validate User navigated to Add Appointment page', () => {
  loginpage.navigateToAddAppointment();
  });
  Then('Verify user is able to provide {string}, Trucker company and {string} details', (Terminal, ContainerNumber) => {
    loginpage.AddToRequiredData1(Terminal, ContainerNumber);
  });

  /*Then('Verify user is able to provide Container number Trucker company Terminal details',() => {
  loginpage.AddToRequiredData();  
  });*/
  Then('Verify user is able to provide trucker name and should not provide the PIN number for {string}', (Terminal) => {
    loginpage.AddMoveDetails(Terminal);
  });


  /*Then('Verify user is able to provide trucker name',() => {
  loginpage.AddMoveDetails(); 
  });*/

  Then('Verify user is able to select the time slot',() => {
  loginpage.ChoseAppointmentTime();
  });

  Then('Verify User is able to validate the confirmation page',() => {
  loginpage.confirmationpagevalidation();
  });

  Then('Verify User is able to navigaye to my appointment page and validating the Pick full appointment created or not by {string}',(ContainerNumber) => {
  loginpage.ValidatingPIckAppointmentinMyAppointmentpage(ContainerNumber);
  });


  
  Given('URL is navigating to Add Appointment Page', () => {
    loginpage.logineModal();
   loginpage.URLNavigationtoAddAppointmentpage();
  });
  
  Then('Validate Add Appointment page and Verify the page', () => {
    loginpage.navigateToAddAppointment();

  });
  
  Then('Verify user is able to provide Trucker company and Terminal details', () => {
     loginpage.Addrequireddatapage();
  });
  
  Then('Verify user is able to provide Duplicate Container number for Pick Full Appointment', () => {
    loginpage.Duplicatecontainernumber();
  });
  
  Then('Verify user is able to Validate Thrown Error Message', () => {
  loginpage.Validatingerrormessage();

  });
  
  
 