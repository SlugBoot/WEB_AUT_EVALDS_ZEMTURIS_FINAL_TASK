import { basePage } from "./basePage";

export class formPage extends basePage {

  static get url() {
    return "/automation-practice-form";
  }

  static get nameInput() {
    return cy.get("input#firstName");
  }

  static get lastNameInput() {
    return cy.get("input#lastName");
  }

  static get emailInput() {
    return cy.get("input#userEmail");
  }

  static get genderWrapper() {
    return cy.get("div#genterWrapper");
  }

  static get numberInput() {
    return cy.get("input#userNumber");
  }

  static get dateOfBirthWrapper() {
    return cy.get("div#dateOfBirth");
  }

  static get subjectsInput() {
    return cy.get("input#subjectsInput");
  }

  static get hobbiesWrapper() {
    return cy.get("div#hobbiesWrapper");
  }

  static get imageInput() {
    return cy.get("input#uploadPicture");
  }

  static get currentAddressInput() {
    return cy.get("textarea#currentAddress");
  }

  static get stateDropdown() {
    return cy.get("div#state");
  }

  static get cityDropDown() {
    return cy.get("div#city");
  }

  static get submitButton() {
    return cy.get("button#submit");
  }

  static get formTable() {
    return cy.get("table");
  }

  static tableData(label) {
    return this.formTable.find("tbody tr td")
      .contains(label)
      .parent()
      .find("td");
  }
}
