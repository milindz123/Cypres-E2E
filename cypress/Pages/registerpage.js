export class registerPage {


    weblocators={
        firstName: '#input-firstname',
        lastName: '#input-lastname',
        email: '#input-email',
        telephone: '#input-telephone',
        password:'#input-password',
        passwordConfirm: '#input-confirm',
        policyCheckbox:'input[type="checkbox"]',
        continue: 'input[type="submit"]'


    }
    openURL(){
        cy.visit(Cypress.env('URL'))
    }

    enterFirstName(FName){
        cy.get(this.weblocators.firstName).type(FName)
    }
    enterlastName(LName){
        cy.get(this.weblocators.lastName).type(LName)
    }
    enterEmail(email){
        cy.get(this.weblocators.email).type(email)
    }
    entertelephone(phoneNo){
        cy.get(this.weblocators.telephone).type(phoneNo)
    }   
    enterPassword(password){
        cy.get(this.weblocators.password).type(password)
        cy.get(this.weblocators.passwordConfirm).type(password)
    }
    selectCheckbox(){
        cy.get(this.weblocators.policyCheckbox).check()

    }
    clickOnContinue(){
        cy.get(this.weblocators.continue).click()
    }
}