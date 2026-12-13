/// <reference types="cypress" />

describe('Header check', () => {
  beforeEach(() => {
    cy.visit('https://qauto.forstudy.space', {
      auth: {
        username: 'guest',
        password: 'welcome2qauto',
      },
    })
  })
  it('displays Home button', () => {
    cy.get('.-active')
      .should('be.visible')
      .and('contain.text', 'Home');
  });

  it('displays About button', () => {
    cy.get('[appscrollto="aboutSection"]')
      .should('be.visible')
      .and('contain.text', 'About');

  });

  it('displays Contacts button', () => {
    cy.get('[appscrollto="contactsSection"]')
      .should('be.visible')
      .and('contain.text', 'Contacts');
  });

  it('displays Guest log in button', () => {
    cy.get('.header_right > .header-link')
      .should('be.visible')
      .and('contain.text', 'Guest log in');
  });

  it('displays Sign In button', () => {
    cy.get('.header_right > .btn')
      .should('be.visible')
      .and('contain.text', 'Sign In');
  });

})

describe('Footer check', () => {
  beforeEach(() => {
    cy.visit('https://qauto.forstudy.space', {
      auth: {
        username: 'guest',
        password: 'welcome2qauto',
      },
    })
  });
  it('displays facebook button', () => {
    cy.get('[href="https://www.facebook.com/Hillel.IT.School"] > .socials_icon')
    .should("be.visible");
  });

   it('displays telegram button', () => {
    cy.get('[href="https://t.me/ithillel_kyiv"] > .socials_icon')
    .should("be.visible");
   });

   it('displays youtube button', () => {
    cy.get('[href="https://www.youtube.com/user/HillelITSchool?sub_confirmation=1"] > .socials_icon')
    .should("be.visible");
  });

   it('displays instagram button', () => {
    cy.get('[href="https://www.instagram.com/hillel_itschool/"] > .socials_icon')
    .should("be.visible");
  });

   it('displays linkedin button', () => {
    cy.get('[href="https://www.linkedin.com/school/ithillel/"] > .socials_icon')
    .should("be.visible");
  });

  it('displays main link button', () => {
    cy.get('.display-4').should("be.visible")
    .should('contain.text', 'ithillel.ua');
  });

  it('displays support button', () => {
    cy.get('.h4').should("be.visible")
    .should('contain.text', 'support@ithillel.ua');
  });

})