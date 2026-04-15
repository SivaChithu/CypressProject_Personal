let emodalUsername ="input[placeholder='Username']"
let emodalPassword = "input[placeholder='Password']"
let emodalloginbutton = "#btnLogin"
let recaptchaCheckboxSelector="div[class='recaptcha-checkbox-border']"
let referencenumbeGNW ="input[formcontrolname='referenceNumber']"
let Truckercumpany = "#mat-select-0 > .mat-select-trigger > .mat-select-arrow-wrapper";
let truckercompanydropdown="span[class='mat-option-text']";
let CLickOnTerminaldropdop="#mat-select-2 > .mat-select-trigger > .mat-select-arrow-wrapper";
let truckercompanypov="select[ng-model='AddMovesDialog.AssociatedCompany']";
let selecttruckerPOV="select[ng-model='AddMovesDialog.AssociatedCompany'] option";
let terminalofpov="select[ng-model='AddMovesDialog.ActiveTerminal']";
let selectterminalpov="select[ng-model='AddMovesDialog.ActiveTerminal'] option";
let POVdropempty="a[href='#tabMD']";
let containernumber="textarea[ng-model='ContainerNumberMD']";
let submitbuttonpov="div[id='tabMD'] button[type='button']:nth-child(1)";
let shiplinepov="input[title='Shipping Line']";
let Archtypepov="input[title='Arch Type']";
let slotforpov="select[title='Slot']";
let Selecttruckergrouppov="select[title='Select Truck Group']";
let Selecttheterminaloption ="span[class='mat-option-text']";
let ClickOnMoveType ="div[class='row2 pl'] mat-select";
let SelectTheMoveType="span[class='option-text']";
let entercontainerid="input[formcontrolname='containerNumber']";
let EquipsizeenteryGNW="input[formcontrolname='Con_Cd']";
let dropemptyLinedropdown=".mat-select-placeholder.mat-select-min-line.ng-tns-c73-20.ng-star-inserted";
let equipsizedropdownclick=".mat-select-placeholder.mat-select-min-line.ng-tns-c73-22.ng-star-inserted";
let selectequipsize ="span[class='mat-option-text']";
let selectlinelist="span[class='mat-option-text']";
let enterquntitynum="input[type='number']";
let enterbookingnum="input[formcontrolname='bookingNumber']";
let ClickOnNextButton ="app-step1.ng-star-inserted > .footerDiv > .text-next > .mat-button-wrapper";
let verifyMoveType="#mat-select-value-7 > .mat-select-value-text > .mat-select-min-line";
let TruckPlate ="input[formcontrolname='Plate']";
let NextMoveDetails="app-step2.ng-star-inserted > .footerDivA > :nth-child(2) > .mat-button-wrapper";
let Clicktext="mat-hint[class='mat-hint ng-star-inserted']";
let clickondropfulltimeslot="mat-form-field[style='min-width: 340px;'] mat-select div span .mat-select-min-line";
let Selecttheslot="span[class='mat-option-text']";
let ClickSubmitbutton ="app-step3.ng-star-inserted > .footerDivA > .submit-full > .mat-button-wrapper";
let clicksubmitforGNW=".footerDivA > .ng-star-inserted";
let MyAppointmentscreennavigater="app-step4.ng-star-inserted > .footerDivA > .text-next > .mat-button-wrapper";
let Ticktvalueget ="div[class='container-cd']";
let Getallvalueintheconfirmationpage="div[class='data-text ng-star-inserted']"
let savedview="span[class='mat-tooltip-trigger overflowspan white-space-pre']";
let savedviewdropdown="div[class='white-space-pre']";
let searchinput="input[type='text']";
let validatetheticketid ="a[class='ticket_color']";
let droptruckerplate="input[formcontrolname='Plate']"
let Pickemptyequipsizedropdown="#mat-select-value-13 > .mat-select-value-text > .mat-select-min-line";
let selectpickemptyequipsize="span[class='mat-option-text']";
let dropfullequipsizedropdown="span[class='mat-select-placeholder mat-select-min-line ng-tns-c73-21 ng-star-inserted']";
let selectdropfullequipsize="span[class='mat-option-text']";
let enterunitnumberfordropempty="input[formcontrolname='Unit']";
//let dropfullnextbuttonclick="app-step2.ng-star-inserted > .footerDivA > :nth-child(2) > .mat-button-wrapper";
let pickemptynextbuttonclick="app-step2.ng-star-inserted > .footerDivA > :nth-child(2) > .mat-button-wrapper";

export class Multiappointmentcreationforterminals {
    logineMultiInstance(environment) {
      this.navigateEnvironment(environment);
      cy.wait(1000);
      const envConfig = Cypress.env('environments')[environment];
      this.enterUsername(envConfig.username);
      cy.wait(1000);
      this.enterPassword(envConfig.password);
      cy.wait(1000);
      //this.handleRecaptcha(environment);
      cy.wait(1000);
      this.clickLoginButton();
      cy.wait(1000);
    }
  
    navigateEnvironment(environment) {
        const envConfig = Cypress.env('environments')[environment];
        if (!envConfig || !envConfig.baseUrl) {
          throw new Error(`Environment configuration missing or invalid for: ${environment}`);
        }
        cy.clearCookies();
        cy.clearLocalStorage();
        cy.getCookies().should('be.empty');
        cy.clearCookie('token').should('be.null');
        cy.getCookie('token').should('be.null');
        cy.wait(1000);
        cy.visit(envConfig.baseUrl); // Ensure baseUrl is valid
        cy.wait(2000);
      }
  
    enterUsername(username) {
      cy.get(emodalUsername).type(username);
      cy.wait(1000);
    }
  
    enterPassword(password) {
      cy.get(emodalPassword).type(password);
      cy.wait(1000);
    }
  
    clickLoginButton() {
      cy.get(emodalloginbutton).click({ force: true });
      cy.wait(5000);
    }
    /*handleRecaptcha(environment) {
        if (environment === 'GNW') { 
          cy.get("I'm not a robot").then($body => {
            if ($body.find(recaptchaCheckboxSelector).length > 0) { 
              cy.get(recaptchaCheckboxSelector).click({ force: true });
              cy.wait(1000);
            }
          });
        }
      }*/
    createAppointment(environment, appointmentType, containerNumber) {
    const envConfig = Cypress.env('environments')[environment]; // Fetch environment-specific config
    cy.visit(envConfig.appointmentUrl); // Navigate to the environment-specific appointment page
    cy.wait(2000);
    cy.reload(true);
    cy.wait(25000);
          
    // Select Trucker Company
    cy.get(Truckercumpany).click({ force: true });
    cy.wait(2000);
    cy.get(truckercompanydropdown).contains(envConfig.truckerCompany).click();
    cy.wait(2000);

    // Select Terminal
    cy.get(CLickOnTerminaldropdop).click({ force: true });
    cy.wait(2000);
    cy.get(Selecttheterminaloption).contains(envConfig.terminalName).click();
    cy.wait(4000);

    // Select Move Type
    cy.get(ClickOnMoveType).click({ force: true });
    cy.wait(2000);
    cy.get(SelectTheMoveType).contains(appointmentType).click();
    cy.wait(2000);

    // Enter Container Number
    /*cy.get(entercontainerid).type(containerNumber); 
    cy.wait(2000);*/
    if (environment === "GNW") {
      cy.get(referencenumbeGNW).type(containerNumber).type("{enter}"); // G&W uses a reference number
      cy.wait(3000);
      cy.get(entercontainerid).type(containerNumber);
  } else {
      cy.get(entercontainerid).type(containerNumber); // Other environments use container number
  }
  if(environment === "POV"){
    cy.get(Truckercumpany).click({ force: true });
    cy.wait(2000);
    cy.get(truckercompanydropdown).contains(envConfig.truckerCompany).click();
    cy.wait(2000);

    // Select Terminal
    cy.get(CLickOnTerminaldropdop).click({ force: true });
    cy.wait(2000);
    cy.get(Selecttheterminaloption).contains(envConfig.terminalName).click();
    cy.wait(4000);
  }
  cy.wait(2000);

    // Click Create Appointment Button
    cy.get(ClickOnNextButton).click({ force: true });
    cy.wait(7000);
      }
 slottimeAndConfirmation(environment){
  const envConfig = Cypress.env('environments')[environment];
  if(environment === "GNW"){
    cy.get(EquipsizeenteryGNW).type("20S1");
    cy.wait(2000);
    cy.get(TruckPlate).type("UK10T34")
    cy.get(NextMoveDetails).click({ force: true });
        cy.wait(8000); 
        cy.get(clickondropfulltimeslot).click({force: true});
        cy.wait(2000);//clickondropfulltimeslot
        cy.get(Selecttheslot).eq(0).click();
        cy.wait(3000);
        cy.get(clicksubmitforGNW).click({force: true});
        cy.wait(14000);
  }else{
        cy.wait(2000);
        cy.get(NextMoveDetails).click({ force: true });
        cy.wait(8000); 
        cy.get(clickondropfulltimeslot).click({force: true});
        cy.wait(2000);//clickondropfulltimeslot
        cy.get(Selecttheslot).eq(0).click();
        cy.wait(3000);
        cy.get(ClickSubmitbutton).click({force: true});
        cy.wait(14000);
  }
        
 }
 Validationforthemultienvironment(containerNumber, environment) {
  const envConfig = Cypress.env('environments')[environment];
  const values = []; 
  cy.get(Getallvalueintheconfirmationpage)
    .each(($el) => {
      const textValue = $el.text().trim();
      cy.log(`Value: ${textValue}`);
      values.push(textValue);
    })
    .then(() => {
      cy.log('All values:', values);
    });
  // Capture and store ticket value for validation
  cy.get(Ticktvalueget).then(($el) => {
    const ticketValue = $el.text().trim();
    cy.log(`Captured Ticket Value: ${ticketValue}`);
    cy.wrap(ticketValue).as('ticketValue');
    cy.wait(4000);
  });
  // Navigate to My Appointments page dynamically
  //cy.visit(envConfig.Myappointment);
  cy.get(MyAppointmentscreennavigater).click({ force: true });
  cy.wait(8000);
  cy.url().should('eq', envConfig.Myappointment);
  cy.wait(7000);
  //Interact with dropdowns & search input
  cy.get(savedview).click({ force: true });
  cy.wait(8000);
  cy.get(savedviewdropdown).contains('Default View').click({ force: true });
  cy.wait(7000);
  cy.get(searchinput).type(containerNumber);
  cy.wait(8000);
  //Validate ticket ID across validation 
  cy.get('@ticketValue').then((storedTicketValue) => {
    cy.get(validatetheticketid).then(($el) => {
      const retrievedTicketValue = $el.text().trim();
      cy.log(`Retrieved Ticket Value: ${retrievedTicketValue}`);
      // Ensure values match
      expect(retrievedTicketValue).to.eq(storedTicketValue, 'The ticket values should match.');
    });
  });
}

 
  }
  

  