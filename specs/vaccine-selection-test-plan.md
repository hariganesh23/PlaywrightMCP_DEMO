# Select a Vaccine Test Plan

## Application Overview

The vaccine selection flow is a critical part of the CVS vaccine scheduling system. This flow allows users to select which vaccines they want to schedule appointments for after providing their personal information. The screen displays available vaccines selected in the previous step and allows users to choose specific vaccines before proceeding to appointment scheduling.

## Test Scenarios

### 1. Vaccine Selection Happy Path

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successfully select single vaccine

**File:** `tests/vaccine-selection/select-single-vaccine.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen with user profile 'John Doe' and vaccines 'Flu' and 'COVID-19' available
    - expect: Page displays 'Hi John, select vaccines for' heading
    - expect: Display shows patient name 'John D.'
    - expect: Both 'Flu' and 'COVID-19' vaccine options are visible
  2. Click on the 'Flu' vaccine option to select it
    - expect: Flu vaccine is marked as selected (checked/highlighted)
    - expect: COVID-19 vaccine remains visible and unselected
  3. Click the 'Next' button
    - expect: User advances to the next step in the vaccine scheduling flow
    - expect: Selected vaccine (Flu) is retained for the appointment

#### 1.2. Successfully select multiple vaccines

**File:** `tests/vaccine-selection/select-multiple-vaccines.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen with vaccines 'Flu' and 'COVID-19' available
    - expect: Page displays 'Hi John, select vaccines for' heading
    - expect: Both vaccine options are displayed
  2. Click on the 'Flu' vaccine to select it
    - expect: Flu vaccine is marked as selected
  3. Click on the 'COVID-19' vaccine to also select it
    - expect: Both Flu and COVID-19 vaccines are marked as selected
    - expect: Multiple selection is supported
  4. Click the 'Next' button
    - expect: User advances to the next step
    - expect: Both selected vaccines are retained

#### 1.3. Deselect a vaccine

**File:** `tests/vaccine-selection/deselect-vaccine.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen with vaccines available
    - expect: Vaccine selection screen is displayed
  2. Click on 'Flu' vaccine to select it
    - expect: Flu vaccine is selected
  3. Click on the 'COVID-19' vaccine to select it
    - expect: Both vaccines are selected
  4. Click on the 'Flu' vaccine again to deselect it
    - expect: Flu vaccine is deselected
    - expect: COVID-19 vaccine remains selected
  5. Click the 'Next' button
    - expect: User advances with only COVID-19 vaccine selected

#### 1.4. User information persists during vaccine selection

**File:** `tests/vaccine-selection/user-info-persistence.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen
    - expect: User's name 'John D.' is displayed on the page
    - expect: User information from the form is shown
  2. Select a vaccine option
    - expect: User information remains visible
    - expect: Name and patient details are still displayed
  3. Click the 'Next' button
    - expect: User information is carried forward to the next page

### 2. Vaccine Selection Error Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. Proceed without selecting any vaccine

**File:** `tests/vaccine-selection/no-vaccine-selected.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen with vaccines available
    - expect: Vaccine selection screen is fully loaded
    - expect: Vaccine options are visible
  2. Click the 'Next' button without selecting any vaccine
    - expect: An error message is displayed indicating at least one vaccine must be selected
    - expect: User remains on the vaccine selection screen
    - expect: No navigation to next step occurs

#### 2.2. Vaccine selection with network error recovery

**File:** `tests/vaccine-selection/network-error-recovery.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen
    - expect: Vaccine selection screen loads successfully
  2. Select one or more vaccines
    - expect: Vaccines are selected successfully
  3. Simulate a network interruption, then attempt to click 'Next'
    - expect: An error message is displayed about the network issue
    - expect: User has option to retry
    - expect: Selected vaccines remain selected after retry

### 3. Vaccine Selection Display and Accessibility

**Seed:** `tests/seed.spec.ts`

#### 3.1. Vaccine options are visually distinct and interactive

**File:** `tests/vaccine-selection/vaccine-options-visibility.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen
    - expect: All vaccine options are clearly visible
    - expect: Each vaccine option has distinct visual styling
    - expect: Vaccine names and descriptions are readable
  2. Hover over each vaccine option
    - expect: Hover state provides visual feedback
    - expect: Options appear interactive/clickable
  3. Verify vaccine descriptions or additional information if available
    - expect: Any additional details about vaccines are displayed clearly

#### 3.2. Heading and patient name display correctly

**File:** `tests/vaccine-selection/heading-display.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen for patient 'John Doe'
    - expect: Heading displays 'Hi John, select vaccines for'
    - expect: Patient name shows as 'John D.' or similar abbreviated format
    - expect: Text is properly formatted and legible
  2. Navigate to the screen for a different patient name
    - expect: Heading correctly displays the new patient's name
    - expect: Patient name is dynamically populated

#### 3.3. Next button is prominent and functional

**File:** `tests/vaccine-selection/next-button.spec.ts`

**Steps:**
  1. Navigate to the vaccine selection screen
    - expect: 'Next' button is visible on the page
    - expect: Button is in a logical location (bottom or right of form)
  2. Select a vaccine and hover over the 'Next' button
    - expect: Button provides visual feedback on hover
    - expect: Button appears clickable and enabled
  3. Click the 'Next' button
    - expect: Button action is responsive
    - expect: Navigation to next step occurs without delay

### 4. Vaccine Selection Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 4.1. Handle single vaccine scenario

**File:** `tests/vaccine-selection/single-vaccine-only.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen with only one vaccine available (e.g., only 'Flu')
    - expect: Page displays only the single vaccine option
    - expect: Heading and layout still display correctly
    - expect: Single vaccine can be selected
  2. Select the single available vaccine
    - expect: Vaccine is marked as selected
  3. Click 'Next'
    - expect: User can proceed with a single vaccine selected

#### 4.2. Handle three or more vaccine options

**File:** `tests/vaccine-selection/multiple-vaccine-options.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen with three or more vaccine options (e.g., Flu, COVID-19, RSV, Shingles)
    - expect: All vaccine options are displayed
    - expect: Page layout accommodates multiple options without truncation
    - expect: All options are equally accessible
  2. Select multiple vaccines from the list
    - expect: Each selected vaccine is marked appropriately
    - expect: Selections do not conflict or deselect others unintentionally
  3. Click 'Next'
    - expect: All selected vaccines are carried forward

#### 4.3. Vaccine with long names or descriptions

**File:** `tests/vaccine-selection/long-vaccine-names.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen with vaccines that have long names
    - expect: Long vaccine names are displayed completely or with appropriate truncation/wrapping
    - expect: Text remains readable
    - expect: No layout shifts or overflow issues
  2. Select vaccines with long names
    - expect: Selection works correctly regardless of name length

### 5. Vaccine Selection Form Validation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Select vaccine and return to previous step

**File:** `tests/vaccine-selection/return-to-previous.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen
    - expect: Vaccine selection screen is displayed
  2. Select one or more vaccines
    - expect: Selections are recorded
  3. Look for a 'Back' or 'Previous' button and click it if available
    - expect: User returns to the previous step
    - expect: Previously selected vaccines do not carry forward

#### 5.2. Clear all selections

**File:** `tests/vaccine-selection/clear-selections.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen
    - expect: Screen is loaded
  2. Select multiple vaccines
    - expect: All selections are visible
  3. Deselect each vaccine by clicking on them again
    - expect: All vaccines are deselected
    - expect: No vaccines remain selected
  4. Attempt to click 'Next'
    - expect: Error message appears because no vaccines are selected

### 6. Vaccine Selection UI Responsiveness

**Seed:** `tests/seed.spec.ts`

#### 6.1. Rapid vaccine selection and deselection

**File:** `tests/vaccine-selection/rapid-selection.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen
    - expect: Screen is loaded and responsive
  2. Rapidly click to select and deselect vaccines in succession
    - expect: UI responds to all clicks
    - expect: No selections are lost or duplicated
    - expect: Final state is correct
  3. Click 'Next' after rapid selections
    - expect: Only the final selected vaccines are submitted

#### 6.2. Vaccine selection with page scroll

**File:** `tests/vaccine-selection/page-scroll.spec.ts`

**Steps:**
  1. Navigate to vaccine selection screen
    - expect: Screen displays
  2. If vaccine list is long, scroll down to view all options
    - expect: All vaccines remain accessible by scrolling
    - expect: Previously visible vaccines scroll out of view appropriately
  3. Select vaccines from different positions (top and bottom after scrolling)
    - expect: Both selections are recorded correctly
  4. Click 'Next'
    - expect: All selections are submitted
