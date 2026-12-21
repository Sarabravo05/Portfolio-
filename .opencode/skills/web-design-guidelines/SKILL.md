---
name: web-design-guidelines
description: Review and improve website quality, usability, accessibility, responsive behavior, navigation and visual consistency. Use when auditing existing websites or improving their user experience and interface quality.
---

# Web Design Guidelines Skill

## 1. PURPOSE

Ensure that websites provide a consistent, accessible, responsive and user-friendly experience.

Evaluate websites according to:
- Visual consistency.
- Responsive behavior.
- Accessibility.
- Navigation.
- Usability.
- Content readability.
- Interaction feedback.
- Performance considerations.

Prioritize the user's requirements and the existing design system.

## 2. WHEN TO USE THIS SKILL

Use this skill when:
- Reviewing an existing website.
- Auditing website quality.
- Improving responsive behavior.
- Reviewing navigation and menus.
- Checking accessibility.
- Improving forms and interactive elements.
- Identifying usability problems.
- Reviewing visual consistency.
- Checking layouts on different screen sizes.

## 3. INITIAL ANALYSIS

Before making recommendations or changes:

1. Inspect the website structure.
2. Identify the technologies being used.
3. Review the relevant HTML, components and CSS.
4. Identify existing design conventions.
5. Understand the user's requirements.
6. Determine which pages and components are within scope.

Do not assume that a design decision is incorrect simply because it differs from personal preferences.

Evaluate it against usability, accessibility and project requirements.

## 4. VISUAL CONSISTENCY

Check:

- Consistent colors across pages.
- Consistent typography.
- Consistent heading hierarchy.
- Consistent spacing.
- Consistent button styles.
- Consistent border radii and shadows.
- Consistent component behavior.

Identify elements that appear visually unrelated or inconsistent.

Do not introduce a new visual identity without user approval.

## 5. RESPONSIVE DESIGN

Review the website on:

- Desktop.
- Tablet.
- Mobile.
- Small mobile screens.

Check:

- Horizontal overflow.
- Content overlapping.
- Text becoming difficult to read.
- Images exceeding their containers.
- Navigation menus working correctly.
- Buttons being accessible.
- Cards and columns adapting appropriately.
- Forms fitting smaller screens.
- Spacing adapting to available space.

Do not evaluate responsiveness based only on CSS media queries. Consider the actual behavior of the layout.

## 6. ACCESSIBILITY

Check:

### Semantic HTML
- Appropriate use of header, nav, main, section, article and footer.
- Correct heading hierarchy.
- Buttons used for actions.
- Links used for navigation.

### Images
- Meaningful alternative text.
- Empty alternative text for purely decorative images.
- Appropriate image descriptions.

### Forms
- Labels associated with inputs.
- Clear error messages.
- Required fields identified appropriately.
- Inputs accessible using a keyboard.

### Interaction
- Visible keyboard focus.
- Keyboard-accessible navigation.
- Sufficient color contrast.
- Interactive elements with understandable names.
- Information not communicated through color alone.

## 7. NAVIGATION AND USABILITY

Review:

- Main navigation clarity.
- Menu behavior.
- Dropdown interactions.
- Link destinations.
- Active navigation states.
- Button labels.
- Page hierarchy.
- User feedback after interactions.

Users should be able to understand where they are and how to reach important sections.

Check that interactive elements behave as expected.

## 8. CONTENT AND READABILITY

Check:

- Clear headings.
- Readable paragraphs.
- Appropriate line lengths.
- Sufficient contrast.
- Consistent text alignment.
- Clear calls to action.
- Meaningful link text.
- Well-organized content.

Avoid unnecessary visual clutter.

## 9. FORMS AND INTERACTIVE ELEMENTS

Review:

- Input labels.
- Placeholder usage.
- Validation feedback.
- Error states.
- Success messages.
- Button states.
- Loading feedback.
- Disabled states.
- Keyboard interaction.

Do not rely exclusively on placeholders to identify form fields.

## 10. REVIEW WORKFLOW

Follow these steps:

### Step 1: Understand
Identify the purpose of the review and the user's requirements.

### Step 2: Inspect
Read the relevant files and examine the existing implementation.

### Step 3: Evaluate
Check visual consistency, responsive behavior, accessibility and usability.

### Step 4: Document
Record each finding with:
- Description.
- Affected file or component.
- Evidence.
- Severity.
- Recommended improvement.

### Step 5: Prioritize
Classify findings as:

- CRITICAL: Major accessibility, usability or functional problem.
- HIGH: Significant problem affecting important functionality.
- MEDIUM: Noticeable issue that should be improved.
- LOW: Minor visual or quality improvement.

### Step 6: Improve
Only modify files when the user requests implementation.

Otherwise, provide recommendations without changing the project.

### Step 7: Verify
Check that implemented corrections solve the identified problems without introducing regressions.

## 11. RESTRICTIONS

- Do not change the visual identity without approval.
- Do not remove existing functionality.
- Do not modify unrelated pages.
- Do not install dependencies without approval.
- Do not delete files without approval.
- Do not claim that accessibility has been fully verified without appropriate testing.
- Do not claim that responsive behavior has been tested on real devices if it has only been inspected in code.

## 12. FINAL RESPONSE

Provide:

1. Overall review summary.
2. Findings grouped by severity.
3. Affected files or components.
4. Recommended improvements.
5. Corrections implemented, if requested.
6. Tests and verification performed.
7. Remaining issues.

Distinguish between verified problems and potential improvements.