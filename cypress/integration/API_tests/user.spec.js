/// <reference types="cypress" />
var token = ""
describe('Given the User API', () => {
    context('When I Login with valid username password', () => {
      it('Then it should send valid token', () => {
        cy.login("/v2/user/auth/login", "admin", "f0gh0rn")
          .should((response) => {
            //cy.task('log', JSON.stringify(response.body.token))
            token = response.body.token;
            expect(response.status).to.eq(200)
          });
      });
    });

    context('When request data using valid token', () => {
      it('Then it should return data', () => {
        cy.sendGetRequest("v2/edges?limit=1", token)
          .should((response) => {
            cy.task('log', JSON.stringify(response.status))
            //cy.task('log', JSON.stringify(response.body.token))
            token = response.body.token;
            expect(response.status).to.eq(200)
          });
      });
    });

  // context('When I send GET /users/2', () => {
  //   it('Then it should return a user details', () => {
  //     cy.sendGetRequest("/users/2")
  //       .should((response) => {
  //         expect(response.status).to.eq(200)
  //       });
  //   });
  // });

  // context('When I send POST /users', () => {
  //   it('Then it should create a pet', () => {
  //     var userData = {
  //       "name": "morpheus",
  //       "job": "leader"
  //   }

  //     cy.sendPostRequest("/users", userData)
  //       .should((response) => {
  //         expect(response.status).to.eq(201)
  //       });
  //   });
  // });

  // context('When I send PUT /users/2', () => {
  //   it('Then it should update a pet details', () => {
  //     var userData = {
  //       "name": "morpheus_new",
  //       "job": "zion resident"
  //   }

  //     cy.sendPutRequest("/users/2", userData)
  //       .should((response) => {
  //         expect(response.status).to.eq(200)
  //       });
  //   });
  // });

  // context('When I send PATCH /users/2', () => {
  //   it('Then it should update a pet details', () => {
  //     var userData = {
  //       "name": "morpheus_new",
  //       "job": "zion resident"
  //   }

  //     cy.sendPatchRequest("/users/2", userData)
  //       .should((response) => {
  //         expect(response.status).to.eq(200)
  //       });
  //   });
  // });

  // context('When I send DELETE /users/id', () => {
  //   it('Then it should delete a pet', () => {
  //     cy.sendDeleteRequest("/users/2")
  //       .should((response) => {
  //         expect(response.status).to.eq(204)
  //       });
  //   });
  // });
});