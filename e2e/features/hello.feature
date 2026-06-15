Feature: Hello world greeting
  As a visitor
  I want to be greeted by name
  So that the app feels personal

  Background:
    Given I open the app

  Scenario: Default greeting
    Then I see the greeting "Hello, World!"

  Scenario: Personalised greeting
    When I enter my name "Ada"
    Then I see the greeting "Hello, Ada!"

  Scenario Outline: Greeting several visitors
    When I enter my name "<name>"
    Then I see the greeting "Hello, <name>!"

    Examples:
      | name  |
      | Grace |
      | Alan  |
      | Edsger |
