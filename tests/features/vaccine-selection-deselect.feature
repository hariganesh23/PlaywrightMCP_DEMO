Feature: Vaccine Selection - Deselect a Vaccine
  As a patient
  I want to be able to deselect vaccines I previously selected
  So that I can modify my vaccine preferences before booking an appointment

  Scenario: Successfully deselect a vaccine from the selection
    Given I navigate to CVS.com vaccine scheduling
    And I fill in patient information with first name "john" and last name "doe"
    And I complete the patient form with email "johndoe@cvs.com" and mobile "(479) 585-8566"
    And I enter date of birth as 07/25/2000
    When I click Continue as a guest button
    And I click Add vaccines button
    And I select the "Flu" vaccine checkbox
    And I select the "COVID-19" vaccine checkbox
    And I click Add vaccines to proceed to vaccine selection screen
    Then I should see the vaccine selection screen with heading "Hi John, select vaccines for"
    And I should see patient name "John D." displayed
    When I click Edit vaccines button
    And I deselect the "Flu" vaccine from the dialog
    Then the "Flu" vaccine should be unchecked in the dialog
    And the "COVID-19" vaccine should remain checked in the dialog
    When I click Save button
    And I close the vaccine selection dialog if visible
    Then I should see "COVID-19" vaccine displayed in the vaccine selection area
    And I should not see "Flu" vaccine displayed in the vaccine selection area
    And the vaccine deselection should be successfully saved
    And patient information "John D." should persist
    And the Edit vaccines button should be available
