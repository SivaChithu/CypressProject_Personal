let emodalUsername ="input[placeholder='Username']"
let emodalPassword = "input[placeholder='Password']"
let emodalloginbutton = "#btnLogin"
let validateuserprofile = "#moduleTitle"
let validateimage = ".app-company-img.header-logo"
let Menuclick = "md-icon[class='material-icons ng-scope']"
let emobalcommunityportalmodule = ":nth-child(1) > .closeAppToggle > .ng-binding"
let clickonAddappointment ="#side-menu-eModalCommunityPortal > :nth-child(11) > .md-button"
let validateAddVisit =".title";
let validateTheAddRequiedDataTab = ".mat-horizontal-stepper-header-container.ng-tns-c49-7";
let Truckercumpany = ".mat-select-value-text > .mat-select-min-line";
let truckercompanydropdown="span[class='mat-option-text']";
let CLickOnTerminaldropdop="#mat-select-value-3 > .mat-select-placeholder";
let Selecttheterminaloption ="span[class='mat-option-text']";
let ClickOnMoveType ="div[class='row2 pl'] mat-select";
let SelectTheMoveType="span[class='option-text']";
let entercontainerid="input[formcontrolname='containerNumber']";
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
let dropemptynextbuttonclick="app-step2.ng-star-inserted > .footerDivA > :nth-child(2) > .mat-button-wrapper";
let verifydropfullmove=".mat-select-min-line ng-tns-c73-27 ng-star-inserted";
let verifypickemptyMoveType =".mat-select-min-line.ng-tns-c73-58.ng-star-inserted";
let verifydropemptyMoveType =".mat-select-min-line.ng-tns-c73-74.ng-star-inserted";


let Rulesmessageforpinbumber="div[class='parentMessage'] span";
let closepopupofpinnumber="div[class='matStepHeader'] mat-icon[role='img']";
let pinNumberField ="input[formcontrolname='Pin']";
let filtericonclick ="mat-icon[aria-label='filter options']";
let filteroptionview ="#mat-tab-label-0-0";
let datepickericonfromdate =":nth-child(1) > .mat-form-field > .mat-form-field-wrapper > .mat-form-field-flex > .mat-form-field-suffix > .mat-datepicker-toggle > .mat-focus-indicator";
let monthvalidation =".mat-calendar-period-button > .mat-button-wrapper";
let activedate = ".mat-calendar-body-active";
let datavalidation ="#mat-input-1";
let terminalclick=".mat-select-value-text > .ng-tns-c145-20";
let selectterminal ="span[class='mat-option-text']";
let datepuckertodate ="div[class='mat-form-field-suffix ng-tns-c89-22 ng-star-inserted'] mat-datepicker-toggle[class='mat-datepicker-toggle ng-tns-c89-22'] button span[class='mat-button-wrapper'] svg";
let selectmonthvalidation = "button[aria-label='Choose month and year'] span[class='mat-button-wrapper']"
let rowwisedata ="table[role='presentation' ] tr[role='row']";
let todateselect = ".mat-overlay-transparent-backdrop";
let Errorindicationmessageduplicatecontainer="span[class='ng-tns-c66-16']";
let Erroriconclick="div[style='display: flex; flex-direction: column; align-items: center;'] img[class='ng-star-inserted']";
let getrelatederrormessage ="div[class='parentMessage'] span";
let closethepopupwindow="div[class='cdk-overlay-container emodal'] mat-icon[class='mat-icon notranslate material-icons mat-ligature-font mat-icon-no-color']";

export class Trapacterminalmovesscripts{
    
    logineModal() {
      this.navigateemodal()
      cy.wait(1000);
      this.enterUsername(Cypress.env('username'))
      cy.wait(1000);
      this.enterPassword(Cypress.env('password'))
      cy.wait(1000);
      this.clickLoginButton()
      cy.wait(1000);
      //this.loginButton('My Appointments')
  }


    navigateemodal() {
      cy.clearCookies();
      cy.clearLocalStorage();
      //cy.clearAllSessionStorage
      cy.getCookies().should('be.empty')
      cy.clearCookie('token').should('be.null')
      cy.getCookie('token').should('be.null')
      cy.wait(1000);
      cy.visit(Cypress.env('baseUrl'))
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
      cy.get(emodalloginbutton).click({force: true});
      cy.wait(1000);
    }
    verifyHomePage() {
      cy.url().should('eq',Cypress.env('userprofileurl'));
      cy.wait(2000);
      cy.get(validateuserprofile).should('be.visible');
      cy.wait(2000);
      cy.get(validateimage).should('be.visible');
      cy.wait(2000);
      cy.get(Menuclick).click({force: true});
      cy.wait(2000);
      cy.get(emobalcommunityportalmodule).click({force: true});
      cy.wait(2000);
      cy.get(clickonAddappointment).click({force: true});
     // cy.get(emobalcommunityportalmodule).click();
    }
    navigateToAddAppointment() {
      cy.wait(2000);
      cy.url().should('eq',Cypress.env('addapointmenturl'));
      cy.wait(2000);
      cy.get(validateAddVisit).should('be.visible');
      cy.wait(2000);
      cy.get(validateTheAddRequiedDataTab).should('be.visible');
    }
    AddToRequiredDataforTRAPAC(MoveTypes,ContainerNumber) {
      // Select trucker company
      cy.get(Truckercumpany).click({ force: true });
      cy.wait(4000);
      cy.get(truckercompanydropdown).contains('legacyemodal').click();
      cy.wait(2000);
      cy.get(CLickOnTerminaldropdop).click({ force: true });
      cy.wait(2000);
      cy.get(Selecttheterminaloption).contains('TraPac LLC-Los Angeles').click(); 
      cy.wait(8000);
      cy.get(ClickOnMoveType).click({ force: true });
      cy.wait(2000);
      cy.get(SelectTheMoveType).contains(MoveTypes).click(); 
      cy.wait(2000);

      ///pick full appointment 
      if(MoveTypes === 'PICK FULL'){
        cy.get(entercontainerid).type(ContainerNumber); 
        cy.wait(2000);
        

      //DropFull Appointment
      }
      else if(MoveTypes === 'DROP FULL'){
        cy.get(enterbookingnum).type(ContainerNumber); 
        cy.get(Clicktext).click();
        cy.wait(2000);
        cy.get(dropfullequipsizedropdown).click({ force: true });
        cy.wait(2000);
        cy.get(selectdropfullequipsize).eq(0).click();
        cy.wait(3000)
        cy.wait(2000);
        cy.get(enterquntitynum).type('1');
      }
      else if(MoveTypes === 'PICK EMPTY'){
        cy.get(enterbookingnum).type(ContainerNumber);
        cy.get(Clicktext).click(); 
        cy.wait(4000);
        cy.get("div[class='equpSzieQuantityDiv'] mat-select div div .mat-select-arrow").click({ force: true });
        cy.wait(4000);
        cy.get(selectpickemptyequipsize).contains('40DH (3)').click();
        cy.wait(2000);
        cy.get(enterquntitynum).type('1');
      }
      else if(MoveTypes === 'DROP EMPTY'){
        cy.get(dropemptyLinedropdown).click({ force: true });
        cy.wait(2000);
        cy.get(selectlinelist).contains('ONEY').click();
        cy.wait(2000);
        cy.get(equipsizedropdownclick).click({ force: true });
        cy.wait(2000);
        cy.get(selectequipsize).contains('20GP').click();
        cy.wait(2000);
        cy.get(enterquntitynum).type('1');
      }
      else {
        // Optional: Handle unexpected MoveTypes
        cy.log('Invalid Move Type: ' + MoveTypes);
      }
      cy.get(ClickOnNextButton).click({ force: true });
      cy.wait(5000);
    }
    TrapacAddMoveDetails(MoveTypes,ContainerNumber) {
      if (MoveTypes === 'PICK FULL') {
        cy.get(verifyMoveType).should('contain', 'PICK FULL');
        cy.wait(2000);
       
        cy.get(TruckPlate).type(Cypress.env('Truckerplatnumber')); 
        cy.get(NextMoveDetails).click({ force: true });
        cy.wait(5000); 
      
      } else if (MoveTypes === 'DROP FULL') {
        //cy.get(verifydropfullmove).should('contain', 'DROP FULL');
        cy.wait(2000);
        cy.get("div[role='tabpanel'] .footerDivA span").contains('Next').click({ force: true });
        cy.wait(5000); 
      }else if (MoveTypes === 'PICK EMPTY') {
        //cy.get(verifypickemptyMoveType).should('contain', 'PICK EMPTY');
        cy.wait(2000);
        cy.get(pickemptynextbuttonclick).click({ force: true });
        cy.wait(5000); 
      }else if (MoveTypes === 'DROP EMPTY') {
        //cy.get(verifydropemptyMoveType).should('contain', 'DROP EMPTY');
        cy.wait(5000);
        cy.get(enterunitnumberfordropempty).type(ContainerNumber);
        cy.get(droptruckerplate).click();
        cy.wait(5000);
        cy.get(dropemptynextbuttonclick).click({ force: true });
        cy.wait(5000); 

      }
      
    
         
      }
      
  
    TrapacChoseAppointmentTime() {
      cy.wait(8000);
      //cy.get(ClickOnTimeSlot).click({force: true});
      cy.get(clickondropfulltimeslot).click({force: true});
      cy.wait(2000);//clickondropfulltimeslot
      cy.get(Selecttheslot).eq(2).click();
      cy.wait(3000);
      cy.get(ClickSubmitbutton).click({force: true});
      cy.wait(15000);
    }

    Trapacconfirmationpagevalidation() {
      const values = []; // Array to store all values

  // Replace 'yourSelector' with the actual selector for the elements
  cy.get(Getallvalueintheconfirmationpage).each(($el) => {
    const textValue = $el.text().trim(); // Extract and trim the text
    cy.log(`Value: ${textValue}`); // Log each value
    values.push(textValue); // Add value to the array
  }).then(() => {
    // Log all collected values
    cy.log('All values:', values);
    cy.wait(3000);
    // Do something with the array (e.g., validate, export, etc.)
  });
      cy.get(Ticktvalueget).then(($el) => {
        const ticketValue= $el.text().trim(); // Extract the text
        cy.log(`The text value is: ${ticketValue}`); // Print to Cypress log
        cy.wrap(ticketValue).as('ticketValue');
        cy.wait(5000);
      
      });
    }
    TrapacValidatingPIckAppointmentinMyAppointmentpage(ContainerNumber){
      cy.visit(Cypress.env('myappointmentURL'));
      cy.wait(8000);
      cy.url().should('eq',Cypress.env('myappointmentURL'));
      cy.wait(5000);
      cy.get(savedview).click({force: true});
      cy.wait(10000);
      cy.get(savedviewdropdown).contains('de df').click({force: true});
      cy.wait(8000);
      cy.get(searchinput).type(ContainerNumber);
      cy.wait(10000);
      // Access the ticket value alias and validate
      cy.get('@ticketValue').then((storedTicketValue) => {
        cy.get(validatetheticketid).then(($el) => {
          const textValue = $el.text().trim(); // Extract and trim the text
          cy.log(`Retrieved ticket value: ${textValue}`); // Log the value
    
          // Validate that the ticket values match
          expect(textValue).to.eq(storedTicketValue, 'The ticket values should match.');
          cy.wait(5000);
        });
      });

    }

    


  }
