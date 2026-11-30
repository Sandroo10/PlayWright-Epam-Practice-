Feature: Shopping at the Toolshop

  @automated
  Scenario: Find a product by its exact name
    Given the Toolshop catalog contains "Combination Pliers"
    When a shopper searches for "Combination Pliers"
    Then the results include "Combination Pliers"
    And no other products appear in the results

  @automated
  Scenario: View product details
    Given "Combination Pliers" is listed in the catalog
    When a shopper opens the product details for "Combination Pliers"
    Then the details identify the product as "Combination Pliers"
    And the details show its price and description

  @automated
  Scenario: Add one product to an empty basket
    Given a shopper has an empty basket
    And "Combination Pliers" is available to add to the basket
    When the shopper adds one "Combination Pliers" to the basket
    Then the basket indicator shows one item
    And the basket lists "Combination Pliers" with a quantity of one

  @automated
  Scenario: Reject sign-in with an incorrect password
    Given a registered customer is signed out
    When the customer attempts to sign in with their registered email and an incorrect password
    Then the shop reports that the email or password is invalid
    And the customer remains on the sign-in page

  Scenario: View the account profile
    Given a registered customer has a first name and last name saved in their profile
    And the customer is signed in
    When the customer opens their profile
    Then the profile shows their saved first name
    And it shows their saved last name

  Scenario: Save a product as a favorite
    Given a signed-in customer has not saved "Combination Pliers" as a favorite
    When the customer adds "Combination Pliers" to their favorites
    Then the shop confirms the product was added
    And the customer's favorites list includes "Combination Pliers"

  Scenario: Browse the Hand Tools category
    Given the catalog includes a Hand Tools category
    And "Combination Pliers" belongs to Hand Tools
    When a shopper browses the Hand Tools category
    Then the shop identifies the current category as Hand Tools
    And the catalog listing includes "Combination Pliers"

  Scenario: Sort the catalog by name ascending
    Given the catalog contains products with different names
    And the shopper is viewing the catalog with no active sorting
    When a shopper sorts by name from A to Z
    Then the visible products are ordered alphabetically by name
