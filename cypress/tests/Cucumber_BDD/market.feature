Feature: E2E ecomerce validation

@Smoke
Scenario: ecomerce product delivery
Given Navigate to login page
When Login, redirect and verify home page
And On the home page
And Check the item count in the line, and add items to cart
And Validate the total sum
Then Select the country, submit and verify

@Regression
Scenario Outline: ecomerce product delivery with visible login data
Given Navigate to login page
When Login with data, redirect and verify home page
|       username     | password |
| rahulshettyacademy | learning |
And On the home page
And Check the item count in the line, and add items to cart
And Validate the total sum
Then Select the country, submit and verify