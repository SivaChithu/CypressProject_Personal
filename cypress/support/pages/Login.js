export class Login {
    navigate(){
        cy.visit('/');
    }

    username(username){
        cy.get('#Username').type(username);
        return this; 
    }

    password(password){
        cy.get('#Password').type(password);
        return this;
    }

    loginButton(){
        cy.get('#btnLogin').click({});
        return this;
    }

    confirmationLogin(){
        cy.get('div[ng-class="$_blockUiMessageClass"]').should('not.be.visible');
        return this;
    }

}