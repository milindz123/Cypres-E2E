
import { registerPage } from "../../Pages/Registerpage"

const registerObj = new registerPage()
import registerData from '../../fixtures/registerData.json'

describe('test automation',()=>{

    it('register flow',()=>{

        registerObj.openURL()
        registerObj.enterFirstName(registerData.firstName)
        registerObj.enterlastName(registerData.lastName)
        registerObj.enterEmail(registerData.email)
        registerObj.entertelephone(registerData.telephone)
        registerObj.enterPassword(registerData.password)
        registerObj.selectCheckbox()
        registerObj.clickOnContinue()
    })
})