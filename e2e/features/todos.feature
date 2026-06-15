Feature: Todo list
  As a busy person
  I want to manage a todo list
  So that nothing falls through the cracks

  Background:
    Given I open the app
    And the todo list has loaded

  Scenario: Seeded todos are displayed
    Then I see 3 todos
    And the remaining count reads "2 items left"

  Scenario: Adding a todo
    When I add a todo called "Buy oat milk"
    Then I see the todo "Buy oat milk"
    And the remaining count reads "3 items left"

  Scenario: Completing a todo
    When I complete the todo "Wire up RTK Query"
    Then the todo "Wire up RTK Query" is completed
    And the remaining count reads "1 item left"

  Scenario: Deleting a todo
    When I delete the todo "Write tests that actually catch bugs"
    Then I do not see the todo "Write tests that actually catch bugs"

  Scenario: Filtering by completed
    When I filter by "Completed"
    Then I see the todo "Say hello to the world"
    And I do not see the todo "Wire up RTK Query"

  Scenario: Submitting an empty todo shows validation
    When I add a todo called ""
    Then I see the validation message "Please enter a title."
