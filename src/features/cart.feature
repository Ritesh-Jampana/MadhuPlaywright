@bdd
Feature: Shopping cart

  Scenario: Add a backpack to the cart
    Given I am logged in as a standard user
    When I add the backpack to the cart
    Then the cart badge shows "1"