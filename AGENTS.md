# PROJECT INSTRUCTIONS

## 1. PROJECT OVERVIEW

This project is a web application.

Technologies:
- React
- Vite
- JavaScript
- HTML
- CSS

Use the technologies and dependencies already installed in the project.
Do not introduce new technologies without permission.

## 2. GENERAL DEVELOPMENT RULES

- Always inspect the existing project before making changes.
- Maintain the existing folder structure.
- Reuse existing components whenever possible.
- Keep code clean, readable and organized.
- Use clear and descriptive names.
- Avoid duplicated code.
- Do not delete existing functionality.
- Do not rewrite entire files when a small modification is sufficient.
- Do not install dependencies without permission.
- Do not change the architecture without approval.

## 3. PROJECT STRUCTURE

- components: reusable React components.
- pages: application pages.
- assets: images, icons and other resources.
- styles: CSS stylesheets.
- hooks: custom React hooks.
- services: API requests and external services.
- utils: reusable utility functions.

Follow the existing structure if the project is already organized differently.

## 4. AGENT RESPONSIBILITIES

### Frontend Agent
Responsible for:
- React components.
- JSX and JavaScript.
- CSS and responsive design.
- User interface and accessibility.
- Frontend functionality.

### Backend Agent
Responsible for:
- Server-side logic.
- API endpoints.
- Business logic.
- Data validation.
- Communication between frontend and database.

### Database Agent
Responsible for:
- Database structure.
- Tables and relationships.
- SQL queries.
- Primary and foreign keys.
- Data integrity.
- Database optimization.
- Migrations.

### Reviewer Agent
Responsible for:
- Reviewing code.
- Detecting bugs.
- Identifying security issues.
- Finding duplicated code.
- Detecting possible regressions.

The Reviewer Agent must not modify files.

## 5. WORKING PROCESS

Before implementing any important task:

1. Understand the objective.
2. Inspect the related files.
3. Identify the agents needed.
4. Analyze possible risks.
5. Create a detailed implementation plan.
6. Explain which files will be modified.
7. Wait for approval before implementation.

After approval:

1. Implement only the approved changes.
2. Review the modified files.
3. Execute available tests.
4. Check the application build.
5. Report the results.

## 6. SECURITY RULES

- Never expose passwords, API keys or credentials.
- Never store sensitive credentials in public files.
- Validate user input.
- Follow secure coding practices.
- Do not execute destructive commands without permission.
- Do not delete database tables or records without approval.
- Do not modify database structures without approval.
- Preserve existing user data.

## 7. FRONTEND QUALITY

- Use reusable React components.
- Keep JSX and CSS organized.
- Follow responsive design principles.
- Check mobile, tablet and desktop layouts.
- Use semantic HTML.
- Include descriptive alt attributes for informative images.
- Follow accessibility best practices.

## 8. BACKEND AND DATABASE QUALITY

- Validate data on the server.
- Handle errors correctly.
- Protect sensitive information.
- Use secure database queries.
- Maintain database relationships and constraints.
- Avoid unnecessary database modifications.
- Preserve existing data.

## 9. VERIFICATION

Before considering a task complete:

- Run the available build command.
- Execute available tests.
- Check browser console errors when possible.
- Test affected functionality.
- Check responsive behavior when applicable.
- Review all modified files.

Never claim that something works if it has not been tested.

## 10. FINAL REPORT

At the end of each task, report:

- What was implemented.
- Which files were modified.
- Which agents participated.
- Which tests were executed.
- Whether the tests passed.
- Any remaining problems or pending tasks.