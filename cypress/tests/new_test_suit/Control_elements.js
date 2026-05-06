/// <reference types= 'cypress'/>
import 'cypress-iframe'

describe('suit', ()=>{
    it('case', ()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        
        //checkboxes

        //single
        //cy.get('#checkBoxOption1').check({scrollBehavior:false}).should('be.checked').and('have.value', 'option1')
        //cy.get('#checkBoxOption1').uncheck({scrollBehavior:false}).should('not.be.checked')
        
        //multiple
        //cy.get('[type="checkbox"]').check(['option2','option3'],{scrollBehavior:false}).should('be.checked')


        //drop-downs

        //static
       // cy.get('#dropdown-class-example').as('static').select('Option1').should('have.value', 'option1')
        //cy.get('@static').select('option3').should('not.have.value', 'option1')
       
        //dynamic
       // cy.get('#autocomplete').type('Uru') //find the field and enter the value
       // cy.get('li.ui-menu-item > div').each(($el) => { //find the location of elements
       //     if($el.text()==='Uruguay'){ //set the condition if text equal the value then ->
       //         cy.wrap($el).click() // we need to click if value is matching previous step
       //     }
       // })
       // cy.get('#autocomplete').should('have.value', 'Uruguay') //assertion to check if we select the value for the field


        //Handle hide/visible elements

       // cy.get('#displayed-text').as('vBox').should('be.visible') //check the visible state
       // cy.get('#hide-textbox').click().get('@vBox').should('be.not.visible') //make not visible element and check not visible state
       // cy.get('#show-textbox').click().get('@vBox').should('be.visible') //revert and check visible state


        //radio buttons
       // cy.get('[value="radio1"]').check().should('be.checked').and('have.value', 'radio1') //check the radio button 1
       // cy.get('[value="radio2"]').check().should('be.checked').and('have.value', 'radio2') //check the radio button 2
       // cy.get('[value="radio1"]').should('not.be.checked') //ensure that we select radio 2 and not radio 1


        //alert and confirm pop-ups

        //alert
       // cy.get('#alertbtn').click()
       // cy.on('window:alert',(str)=>{
       //     expect(str).to.equal('Hello , share this practice page and share your knowledge')
       // })

        //confirm
       // cy.get('#confirmbtn').click()
       // cy.on('window:confirm',(str)=>{
       //     expect(str).to.equal('Hello , Are you sure you want to confirm?')
       // })


             //operate with new origin on the same tab

            //remove the target=blank from the HTML
       // cy.get("#opentab").invoke('removeAttr','target').click()

             //define the new origin for the operation
       // cy.origin('https://www.qaclickacademy.com',()=>{
       //     cy.get('#navbarSupportedContent a[href*="about"]').click()
       //     cy.get('.section-title > h2').contains('Welcome to QAClick Academy ')
        //})


        // webtables

       // cy.get(':nth-child(5) > .left-align > fieldset').as('webTable').find('tr td:nth-child(2)').each(($el, $index) => {
       //     const text = $el.text()
       //    if(text.includes('Python')) {
       //         cy.get('@webTable').find('tr td:nth-child(2)').eq($index).next().then(function(price){
       //             const priceText = price.text()
       //             expect(priceText).to.equal('25')
       //         })
       //     }
       // })


        //Handle howers

        //cy.get('.mouse-hover-content').invoke('show')
       // cy.contains('Top').click()
       // cy.url().should('include', 'top')

        //Child windows

        //cy.get('#opentab').then(function(el){
          //  const url = el.prop('href')
          //  cy.visit(url)
          //  cy.origin(url, function(){
           //     cy.get('div.navbar-collapse a[href*="blog"]').click()  
          //  })
            
       // })

       //handle iframes
       cy.frameLoaded('#courses-iframe')
       cy.iframe().find('a[href="mentorship"]').eq(0).click()
       cy.wait(2000)
       cy.iframe().find('h1[class*="pricing-title"]').should('have.length', 2)
    })
})