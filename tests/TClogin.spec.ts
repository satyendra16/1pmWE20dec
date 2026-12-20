import { POManager } from '../pageObject/POManager'
import { customtest as test,expect  } from '../fixtures/testfixture'
 test('registration',async({page,testdataForregistration})=>
{
       const pomanger=new POManager(page)
      const homepage= pomanger.getHomePage()
      await   homepage.goTo()
      
       const loginpage=pomanger.getLoginPage()
        await loginpage.loginToApplication(testdataForregistration.username,testdataForregistration.password)
  

      //  await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})