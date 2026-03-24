import { formPage } from "../pageObjects/formPage"

describe('Final Task spec', () => {
  context('Final Task tests', () => {
    beforeEach(() => {
      formPage.visit();
    })

    it('Fill Form and validate', () => {

      const testData = {
        first_name: "Roberts",
        last_name: "Briesma",
        email: "email@epasts.lv",
        gender: "Male",
        mobile_no: "1234567890",
        dobDay: "28",
        dobMonth: "February",
        dobYear: "1930",
        subjects: "Economics",
        hobbies: "Music",
        image: "finger-guns.gif",
        address: "Talsu iela 240, Ventspils",
        state: "NCR",
        city: "Delhi"
      }

      const hobbyIndex = {
        Sports: 1,
        Reading: 2,
        Music: 3
      }
      // input First Name and Last Name
      formPage.nameInput.type(testData.first_name);
      formPage.lastNameInput.type(testData.last_name);

      // input email
      formPage.emailInput.type(testData.email);

      // Select gender
      formPage.genderWrapper
        .find("input[value='" + testData.gender + "']")
        .click();

      // input phone number
      formPage.numberInput.type(testData.mobile_no);

      // Select 28 February 1930 with calendar widget
      formPage.dateOfBirthWrapper.click();
      formPage.dateOfBirthWrapper
        .find("select.react-datepicker__year-select")
        .select(testData.dobYear);
      formPage.dateOfBirthWrapper
        .find("select.react-datepicker__month-select")
        .select(testData.dobMonth);
      formPage.dateOfBirthWrapper
        .find("div[aria-label~='" + testData.dobMonth + "']")
        .contains(testData.dobDay)
        .click();
      // Set Subjects to Economics
      formPage.subjectsInput.type(testData.subjects);
      formPage.subjectsInput.type("{downarrow}").type("{enter}");

      // Set Hobbies to Music

      formPage.hobbiesWrapper
        .find("input#hobbies-checkbox-" + hobbyIndex[testData.hobbies])
        .click();

      // Upload Image
      formPage.imageInput.selectFile("cypress/files/" + testData.image);

      // Input Current Address
      formPage.currentAddressInput.type(testData.address);

      // Select State NCR
      formPage.stateDropdown.click();
      formPage.stateDropdown.find("div")
        .contains(testData.state)
        .click();

      // Set City Delhi
      formPage.cityDropDown.find("input").should("not.be.disabled");
      formPage.cityDropDown.click();
      formPage.cityDropDown.find("div")
        .contains(testData.city)
        .click();

      // Click submit button
      formPage.submitButton.click();

      // Validate data
      formPage.tableData("Student Name")
        .should("contain.text", testData.first_name + " " + testData.last_name);

      formPage.tableData("Student Email")
        .should("contain.text", testData.email);

      formPage.tableData("Gender")
        .should("contain.text", testData.gender);

      formPage.tableData("Mobile")
        .should("contain.text", testData.mobile_no);

      formPage.tableData("Date of Birth")
        .should("contain.text", testData.dobDay + " " + testData.dobMonth + "," + testData.dobYear);

      formPage.tableData("Subjects")
        .should("contain.text", testData.subjects);

      formPage.tableData("Hobbies")
        .should("contain.text", testData.hobbies);

      formPage.tableData("Picture")
        .should("contain.text", testData.image);

      formPage.tableData("Address")
        .should("contain.text", testData.address);

      formPage.tableData("State and City")
        .should("contain.text", testData.state + " " + testData.city);
    })
  })
})
