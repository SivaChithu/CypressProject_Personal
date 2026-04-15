/// <reference types="Cypress" />
 
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

import { Multiappointmentcreationforterminals } from "../pages/multi_terminal_appt_creat.js";  //D:\Auto\emodal.PregateAutomation\cypress\support\pages\multi_terminal_appt_creat.js
 const  Envimultiappt =new Multiappointmentcreationforterminals();


Given('I am logged into the {string} environment', environment => {
Envimultiappt.logineMultiInstance(environment);
});
When("I create an appointment for {string} in {string} with container number {string}", (appointmentType, environment, containerNumber) => {
    Envimultiappt.createAppointment(environment, appointmentType, containerNumber);
  });
  
  Then("I Should navigate to the Choose appointment Time Stage and confirm Appointmnt is created in every {string}", (environment) => {
    Envimultiappt.slottimeAndConfirmation(environment);
    
  });
  Then("User Should navigate to my appointment screen and validate appointments are created with same {string} for different {string}", (containerNumber, environment) => {
    const myAppointmentUrl = Cypress.env('environments')[environment].Myappointment;
    Envimultiappt.Validationforthemultienvironment(containerNumber, environment, myAppointmentUrl );
    
  });
 



