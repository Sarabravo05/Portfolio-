---
name: react-best-practices
description: Apply React best practices when developing, refactoring, debugging and optimizing React applications. Use when working with React components, hooks, props, state, effects, rendering and application architecture.
---

# React Best Practices Skill

## 1. PURPOSE

Develop React applications using clean, maintainable, reusable and efficient code.

Prioritize:
- Component reusability.
- Clear component structure.
- Correct use of React hooks.
- Efficient state management.
- Readable code.
- Performance.
- Maintainability.
- Good application architecture.

Always respect the existing project architecture and the user's requirements.

## 2. WHEN TO USE THIS SKILL

Use this skill when:
- Creating React components.
- Modifying existing components.
- Working with JSX or TSX.
- Managing state and props.
- Using React hooks.
- Implementing forms.
- Handling events.
- Managing API requests.
- Implementing routing.
- Refactoring React code.
- Improving application performance.
- Debugging React applications.

Do not apply React-specific solutions to projects that do not use React.

## 3. PROJECT ANALYSIS

Before modifying code:

1. Inspect the project structure.
2. Identify the React version.
3. Check whether the project uses JavaScript or TypeScript.
4. Identify the build tool, such as Vite.
5. Review the existing component organization.
6. Check the routing solution.
7. Identify existing state management tools.
8. Review existing coding conventions.

Do not introduce a new architecture without understanding the current one.

## 4. COMPONENTS

Follow these principles:

- Create small and focused components.
- Give components meaningful names.
- Use PascalCase for component names.
- Reuse components when appropriate.
- Avoid unnecessarily large components.
- Separate responsibilities when it improves readability.
- Keep component logic understandable.
- Avoid unnecessary component duplication.

Prefer functional components.

Do not create components for every small HTML element if doing so makes the project harder to maintain.

## 5. PROPS

Use props to pass data between components.

Rules:

- Use descriptive prop names.
- Keep component interfaces clear.
- Avoid passing unnecessary props.
- Use default values when appropriate.
- Avoid modifying props directly.
- Use children when a component needs to receive nested content.

With TypeScript, define appropriate prop types or interfaces.

## 6. STATE MANAGEMENT

Use React state for data that changes over time.

### useState

Use `useState` for local component state.

Examples:
- Form values.
- Menu visibility.
- Selected filters.
- Favorite status.
- Interactive elements.

Rules:
- Never modify state directly.
- Use the state setter function.
- Use functional updates when the new state depends on the previous state.
- Avoid unnecessary state variables.
- Do not store values that can be calculated from existing state unless necessary.

### Sharing state

When multiple components need the same state:

1. Identify their closest common parent.
2. Consider lifting state up.
3. Pass the required values and functions through props.
4. Use Context or an existing state management solution when appropriate.

Do not introduce complex state management for simple applications.

## 7. REACT HOOKS

Use hooks according to their intended purpose.

### useEffect

Use `useEffect` to synchronize components with external systems.

Examples:
- Event listeners.
- Timers.
- Subscriptions.
- External browser APIs.
- Data synchronization.

Rules:
- Include the correct dependencies.
- Clean up event listeners and subscriptions.
- Avoid unnecessary effects.
- Do not use effects for values that can be calculated during rendering.
- Avoid infinite rendering loops.

### useRef

Use `useRef` when a value must persist between renders without triggering a new render.

Common uses:
- Accessing DOM elements.
- Managing timers.
- Storing mutable values.

### useMemo and useCallback

Use them when there is a real performance benefit.

Do not add memoization everywhere without justification.

### Custom hooks

Create custom hooks when reusable stateful logic needs to be shared between components.

Custom hooks must start with `use`.

## 8. RENDERING AND PERFORMANCE

Follow these principles:

- Avoid unnecessary re-renders.
- Use stable keys when rendering lists.
- Avoid using array indexes as keys when items can change order.
- Avoid unnecessary calculations during rendering.
- Use lazy loading when appropriate.
- Keep components focused.
- Avoid unnecessary state updates.

Do not optimize code prematurely.

## 9. EVENTS AND FORMS

When implementing forms:

- Use controlled components when appropriate.
- Validate user input.
- Display understandable error messages.
- Use appropriate input types.
- Associate labels with inputs.
- Prevent accidental form submissions.
- Keep form logic organized.

For event handlers:
- Use clear function names.
- Avoid unnecessarily complex inline logic.
- Prevent default browser behavior when required.
- Handle errors appropriately.

## 10. API REQUESTS

When communicating with APIs:

- Separate API logic from presentation when appropriate.
- Handle loading states.
- Handle errors.
- Handle empty responses.
- Avoid unnecessary repeated requests.
- Cancel or ignore outdated requests when necessary.
- Follow the project's existing API architecture.

Never expose private API keys or secrets in frontend code.

## 11. CODE ORGANIZATION

Follow the existing project structure.

Use meaningful names for:
- Components.
- Hooks.
- Functions.
- Variables.
- Files.

Keep related functionality organized.

Avoid:
- Duplicated logic.
- Unnecessary dependencies.
- Excessive nesting.
- Very large components.
- Unclear variable names.
- Mixing unrelated responsibilities.

Do not reorganize the entire project unless requested.

## 12. WORKFLOW

Follow these steps:

### Step 1: Understand
Identify the requested functionality or modification.

### Step 2: Inspect
Read the relevant components and related files.

### Step 3: Plan
Determine which components, hooks or files need changes.

### Step 4: Implement
Write code following React conventions and the existing architecture.

### Step 5: Review
Check:
- Component responsibilities.
- Props.
- State management.
- Hooks.
- Rendering behavior.
- Error handling.
- Code readability.

### Step 6: Verify
Run available build, lint or test commands when appropriate.

Fix errors introduced by the changes.

Do not claim that something has been tested if it has not been tested.

## 13. RESTRICTIONS

- Do not install dependencies without user approval.
- Do not delete files without user approval.
- Do not modify backend or database files unless requested.
- Do not change the React architecture without approval.
- Do not replace existing libraries without justification.
- Do not introduce unnecessary abstractions.
- Do not modify unrelated functionality.

## 14. FINAL RESPONSE

After completing the task, provide:

1. A summary of the implementation.
2. The files created or modified.
3. The React concepts used.
4. Important technical decisions.
5. Tests or build commands executed and their results.
6. Any remaining issues.

Be clear about anything that could not be verified.