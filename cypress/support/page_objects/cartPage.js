import ConfirmationPage from "./confirmationPage"

class CartPage 
{
  checkItemSum() {
    return cy.checkSum(); // returns wrapped total - custom command from commands.js file
  }  
    navigateToConfirmation()
    {
        cy.contains('button', 'Checkout').click()
        return new ConfirmationPage()
    }
}
  
  export default CartPage;
  