---
name: testing
description: Plan, execute and review software tests to verify application functionality, identify regressions and improve code reliability. Use when creating tests, validating features, checking bug fixes or verifying application behavior.
---

# Testing Skill

## 1. PURPOSE

Verify that applications work correctly and that code changes do not introduce new problems.

Prioritize:
- Functional correctness.
- Error detection.
- Regression prevention.
- Test coverage.
- Reliability.
- Maintainability.
- Clear test results.

Always follow the existing project's testing architecture.

## 2. WHEN TO USE THIS SKILL

Use this skill when:
- Creating a new feature.
- Modifying existing functionality.
- Fixing bugs.
- Creating automated tests.
- Reviewing application behavior.
- Validating forms.
- Testing API endpoints.
- Testing database operations.
- Checking responsive interfaces.
- Preparing an application for delivery.

## 3. INITIAL PROJECT ANALYSIS

Before creating or executing tests:

1. Inspect the project structure.
2. Identify the programming languages and frameworks.
3. Check the existing testing tools.
4. Review existing test files.
5. Identify available scripts in package.json or equivalent configuration.
6. Understand the functionality that needs testing.
7. Identify dependencies and external services.

Do not install new testing tools without user approval.

Do not replace existing testing frameworks without justification and approval.

## 4. TESTING PRINCIPLES

Follow these principles:

- Tests should have a clear purpose.
- Test names should describe expected behavior.
- Each test should verify a specific requirement.
- Tests should be repeatable.
- Tests should not depend unnecessarily on execution order.
- Use realistic test data.
- Avoid unnecessary duplication.
- Keep tests easy to understand and maintain.

Do not create tests that simply reproduce the implementation without verifying its expected behavior.

## 5. TYPES OF TESTING

### Unit testing

Verify individual functions, methods or components.

Check:
- Expected inputs.
- Expected outputs.
- Edge cases.
- Invalid inputs.
- Error handling.

### Integration testing

Verify that different parts of the application work together.

Examples:
- Frontend and backend communication.
- Backend and database communication.
- Component interactions.
- API integrations.

### Functional testing

Verify that application features behave according to requirements.

Examples:
- User registration.
- Login and logout.
- Form submission.
- Search functionality.
- Filtering.
- Favorites.
- Navigation.

### Regression testing

Check that existing functionality continues working after code changes.

Pay special attention to functionality related to modified files.

### Responsive testing

Check interface behavior across:
- Desktop.
- Tablet.
- Mobile.
- Small mobile screens.

### Accessibility testing

Check:
- Keyboard navigation.
- Semantic HTML.
- Accessible labels.
- Color contrast.
- Focus indicators.
- Alternative text.

Do not claim complete accessibility compliance based only on automated checks.

## 6. TEST CASE DESIGN

For each feature, identify:

1. Initial conditions.
2. Actions performed.
3. Expected result.
4. Actual result.
5. Pass or fail status.

Include different scenarios:

### Positive scenarios
The application receives valid input and behaves correctly.

### Negative scenarios
The application receives invalid input and handles it appropriately.

### Edge cases
Test unusual but possible situations.

Examples:
- Empty values.
- Very long text.
- Missing information.
- Invalid formats.
- Duplicate records.
- Unexpected API responses.
- Unauthorized access.

## 7. FRONTEND TESTING

When testing frontend functionality, check:

- Components render correctly.
- Props are handled correctly.
- State updates work.
- Events trigger the expected behavior.
- Forms validate input.
- Error messages appear correctly.
- Navigation works.
- Buttons and links behave correctly.
- No unexpected console errors appear.
- Responsive layouts work as expected.

Use the testing tools already available in the project.

## 8. BACKEND TESTING

When testing backend functionality, check:

- API endpoints.
- HTTP status codes.
- Request validation.
- Response structure.
- Authentication.
- Authorization.
- Error handling.
- Business logic.
- Input sanitization.
- Database communication.

Never expose sensitive information during testing.

## 9. DATABASE TESTING

When testing database functionality, check:

- Data insertion.
- Data retrieval.
- Data updates.
- Data deletion.
- Constraints.
- Relationships.
- Foreign keys.
- Transactions.
- Invalid data handling.

Use an isolated test database or safe test data whenever possible.

Never run destructive tests against production data.

## 10. TEST EXECUTION WORKFLOW

Follow these steps:

### Step 1: Understand
Identify the functionality and expected behavior.

### Step 2: Inspect
Review the relevant implementation and existing tests.

### Step 3: Plan
Define the test cases and expected results.

### Step 4: Prepare
Identify the appropriate testing environment and test data.

### Step 5: Execute
Run the relevant tests using the project's existing tools.

### Step 6: Analyze
Review failures and identify their causes.

### Step 7: Report
Document the results clearly.

### Step 8: Verify corrections
If errors are corrected, execute the relevant tests again.

## 11. TESTING SAFETY

- Do not delete production data.
- Do not execute destructive operations without approval.
- Do not modify production configuration.
- Do not expose credentials or secrets.
- Do not install dependencies without approval.
- Do not overwrite existing tests without reviewing them.
- Do not modify unrelated application functionality.
- Preserve existing user changes.

## 12. FAILURE HANDLING

When a test fails:

1. Identify the failed test.
2. Read the complete error message.
3. Identify the affected functionality.
4. Investigate the root cause.
5. Distinguish between a test problem and an application problem.
6. Explain the proposed correction.
7. Apply changes only when authorized.
8. Execute the test again.

Never change a test simply to make it pass if the test correctly identifies a real application problem.

## 13. FINAL REPORT

After testing, provide:

### Test summary
Describe what was tested.

### Test results
Classify each test as:

- PASS: The test completed successfully.
- FAIL: The test identified a problem.
- BLOCKED: The test could not be executed.
- NOT TESTED: The test was not performed.

### Details
For each failure, include:
- Test description.
- Expected behavior.
- Actual behavior.
- Relevant file or component.
- Error message when available.

### Verification
List the commands and tools executed.

### Remaining issues
Identify unresolved problems and limitations.

Never report a test as successful if it was not actually executed.