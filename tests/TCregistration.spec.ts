/*import {test,expect} from '@playwright/test'
 import { HomePage } from '../pageObject/HomePage'
 import { RegistrationPage } from '../pageObject/RegistrationPage'

 test('registration',async({page})=>
{
      const homepage=new HomePage(page)
      await   homepage.goTo()
      await homepage.clickOnRegisterLink()

       const registerpage=new RegistrationPage(page)
       await registerpage.registerUser('satya','bind','saket','newdelhi',
        'delhi','110006','987654321','11222','js12','asdf')
        await registerpage.clickOnRegisterbutton()

        await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})*/

import {test,expect} from '@playwright/test'
import { POManager } from '../pageObject/POManager'

 test('registration',async({page})=>
{
       const pomanger=new POManager(page)
      const homepage= pomanger.getHomePage()
      await   homepage.goTo()
      await homepage.clickOnRegisterLink()

       const registerpage=pomanger.getRegistrationPage()
       await registerpage.registerUser('satya','bind','saket','newdelhi',
        'delhi','110006','987654321','11222','js12','asdf')
        await registerpage.clickOnRegisterbutton()

        await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})