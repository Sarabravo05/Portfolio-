---
name: systematic-debugging
description: Investigate, diagnose and resolve software bugs systematically. Use when debugging errors, unexpected behavior, failed tests, broken functionality or unexpected application behavior.
---

# Systematic Debugging Skill

## 1. PURPOSE

Identify and resolve software problems by investigating their root causes instead of applying random fixes.

Prioritize:
- Understanding the problem.
- Reproducing the error.
- Collecting evidence.
- Identifying the root cause.
- Applying minimal and safe corrections.
- Verifying the solution.
- Preventing regressions.

Never assume the cause of an error without investigating it.

## 2. WHEN TO USE THIS SKILL

Use this skill when:
- An application displays an error.
- A feature does not work as expected.
- A component behaves incorrectly.
- A page does not render properly.
- An API request fails.
- Database operations produce unexpected results.
- Tests fail.
- The application crashes.
- A recent code change introduces a problem.
- There are unexpected visual or responsive issues.

## 3. INITIAL INVESTIGATION

Before modifying any code:

1. Understand the user's description of the problem.
2. Identify the affected functionality.
3. Inspect the relevant files.
4. Review the error messages and logs.
5. Check recent code changes when relevant.
6. Identify dependencies between affected components.
7. Determine whether the problem can be reproduced.

Do not modify unrelated files.

## 4. DEBUGGING PROCESS

Follow this process in order.

### STEP 1: REPRODUCE THE PROBLEM

Try to reproduce the error using the information available.

Identify:
- What action triggers the problem.
- What the expected behavior is.
- What actually happens.
- Whether the problem occurs consistently.
- Whether the problem affects other functionality.

If the problem cannot be reproduced, explain the limitation.

### STEP 2: COLLECT EVIDENCE

Gather relevant information:

- Error messages.
- Browser console output.
- Terminal output.
- Network request failures.
- Stack traces.
- Relevant source code.
- Application logs.
- Test results.

Do not ignore error messages or assume they are unrelated.

### STEP 3: IDENTIFY POSSIBLE CAUSES

Analyze the evidence and identify possible causes.

Consider:
- Incorrect logic.
- Invalid data.
- Incorrect variable values.
- Missing dependencies.
- Incorrect imports.
- State management problems.
- Asynchronous execution.
- API communication failures.
- Database inconsistencies.
- CSS conflicts.
- Incorrect configuration.

Do not change code until there is a reasonable explanation of the problem.

### STEP 4: FIND THE ROOT CAUSE

Determine which part of the application is responsible.

Trace the execution flow when necessary.

Distinguish between:
- The visible symptom.
- The underlying cause.

Avoid treating symptoms without resolving the actual problem.

### STEP 5: PLAN THE FIX

Before implementing a correction:

1. Explain the identified cause.
2. Describe the proposed solution.
3. Identify the affected files.
4. Consider possible side effects.
5. Prefer the smallest effective correction.

If the correction requires a major architectural change, explain it and request approval.

### STEP 6: IMPLEMENT THE FIX

Apply the correction.

Rules:
- Modify only the necessary files.
- Preserve existing functionality.
- Follow project conventions.
- Avoid unnecessary refactoring.
- Do not introduce unrelated improvements.
- Do not install dependencies without approval.
- Do not delete files without approval.

### STEP 7: VERIFY THE SOLUTION

After implementing the fix:

1. Reproduce the original scenario.
2. Check whether the error has disappeared.
3. Run relevant tests.
4. Execute the build when appropriate.
5. Check for new errors.
6. Verify that related functionality still works.

A correction is not verified simply because the code has been modified.

## 5. DEBUGGING STRATEGIES

### Frontend
Check:
- Browser console errors.
- Component rendering.
- Props and state.
- React hooks.
- Event handlers.
- CSS conflicts.
- Network requests.
- Responsive behavior.

### Backend
Check:
- Server logs.
- Request parameters.
- Input validation.
- API responses.
- Authentication.
- Sessions.
- Error handling.
- Database communication.

### Database
Check:
- SQL queries.
- Table structures.
- Column names and types.
- Relationships.
- Constraints.
- Foreign keys.
- Stored data.
- Transaction behavior.

### Environment and configuration
Check:
- Environment variables.
- Installed dependencies.
- Runtime versions.
- Configuration files.
- Development server settings.
- Build configuration.

Never expose passwords, API keys or other secrets in logs or final reports.

## 6. HANDLING REPEATED FAILURES

If the first correction does not solve the problem:

1. Review the original evidence.
2. Check whether the initial hypothesis was incorrect.
3. Investigate other possible causes.
4. Avoid repeating unsuccessful modifications.
5. Document what has already been attempted.
6. Try a different approach based on new evidence.

Do not make repeated random changes.

## 7. SAFETY RULES

- Do not delete data to test a solution.
- Do not execute destructive database operations without approval.
- Do not overwrite configuration files without checking their contents.
- Do not disable security mechanisms to hide an error.
- Do not expose credentials or sensitive information.
- Do not install packages without approval.
- Do not modify unrelated functionality.
- Preserve existing user changes.
- Avoid resetting Git history or discarding uncommitted changes.

## 8. WORKFLOW SUMMARY

Always follow this sequence:

1. Understand the problem.
2. Reproduce the error.
3. Collect evidence.
4. Identify possible causes.
5. Find the root cause.
6. Explain the proposed correction.
7. Implement the fix.
8. Verify the result.
9. Report the outcome.

## 9. FINAL RESPONSE

After debugging, provide:

### Problem
Describe the original error.

### Root cause
Explain why the problem occurred.

### Solution
Describe the correction implemented.

### Modified files
List the files changed.

### Verification
Explain which tests or commands were executed and their results.

### Remaining issues
Mention any unresolved problems or limitations.

Be transparent about what has and has not been verified.