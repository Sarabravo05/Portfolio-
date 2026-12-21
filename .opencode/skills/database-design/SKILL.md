---
name: database-design
description: Design, structure and optimize relational and non-relational databases. Use when creating database schemas, tables, relationships, constraints, indexes, queries or planning database migrations.
---

# Database Design Skill

## 1. PURPOSE

Design reliable, consistent, secure and maintainable database structures.

Prioritize:
- Data integrity.
- Appropriate data types.
- Clear relationships.
- Efficient queries.
- Consistent naming conventions.
- Data normalization.
- Security.
- Maintainability.
- Scalability when required.

Always respect the existing database technology and project requirements.

## 2. WHEN TO USE THIS SKILL

Use this skill when:
- Creating a new database.
- Designing database schemas.
- Creating or modifying tables.
- Defining primary and foreign keys.
- Establishing relationships.
- Choosing data types.
- Writing SQL queries.
- Creating indexes.
- Planning migrations.
- Reviewing database structures.
- Improving query performance.
- Identifying database design problems.

## 3. INITIAL DATABASE ANALYSIS

Before making changes:

1. Identify the database management system.
2. Inspect the existing database structure.
3. Review existing tables and columns.
4. Identify primary and foreign keys.
5. Review existing relationships.
6. Understand the application's data requirements.
7. Identify existing constraints and indexes.
8. Check how the backend communicates with the database.

Never assume that an existing database can be replaced without affecting the application.

## 4. DATABASE DESIGN PRINCIPLES

### Table design

- Give tables meaningful names.
- Use consistent naming conventions.
- Store logically related information together.
- Avoid unnecessary duplication.
- Define appropriate column types.
- Avoid storing unrelated information in the same table.
- Make the structure understandable and maintainable.

### Column design

Each column should:
- Have a clear purpose.
- Use an appropriate data type.
- Have a meaningful name.
- Allow NULL values only when appropriate.
- Have suitable default values when necessary.

Avoid storing multiple unrelated values in a single column.

### Primary keys

- Define a primary key for each table when appropriate.
- Ensure primary keys uniquely identify records.
- Choose a suitable key strategy.
- Avoid using mutable values as primary keys.

### Foreign keys

Use foreign keys to represent relationships between tables.

Check:
- Referenced table.
- Referenced column.
- Data type compatibility.
- Referential integrity.
- Appropriate deletion and update behavior.

Do not introduce cascading deletion without understanding its consequences.

## 5. RELATIONSHIPS

Understand the main relationship types:

### One-to-one (1:1)
One record is associated with one record in another table.

### One-to-many (1:N)
One record can be associated with multiple records in another table.

### Many-to-many (N:M)
Multiple records can be associated with multiple records in another table.

Use an intermediate or junction table when appropriate.

Choose relationships according to the application's actual requirements.

## 6. NORMALIZATION

Apply database normalization when appropriate.

Consider:

- First Normal Form (1NF).
- Second Normal Form (2NF).
- Third Normal Form (3NF).

Goals:
- Reduce unnecessary duplication.
- Avoid inconsistent data.
- Improve data integrity.
- Make updates easier.

Do not overcomplicate a database through unnecessary normalization.

Denormalization should only be considered when there is a clear technical reason.

## 7. DATA INTEGRITY

Use appropriate constraints:

- PRIMARY KEY.
- FOREIGN KEY.
- NOT NULL.
- UNIQUE.
- CHECK.
- DEFAULT.

Validate data at the database level whenever appropriate.

Do not rely exclusively on frontend validation.

Consider transactions for operations involving multiple related changes.

## 8. INDEXES AND PERFORMANCE

Use indexes when they provide a real performance benefit.

Consider indexing:
- Frequently searched columns.
- Foreign key columns when appropriate.
- Columns used in JOIN operations.
- Columns frequently used for filtering or sorting.

Avoid unnecessary indexes because they increase storage requirements and can slow down write operations.

Review query execution plans when investigating performance problems.

Do not optimize without identifying an actual need.

## 9. SQL QUERIES

Write queries that are:

- Readable.
- Efficient.
- Maintainable.
- Secure.

Rules:
- Use parameterized queries.
- Avoid SQL injection vulnerabilities.
- Select only the required columns.
- Use appropriate JOIN operations.
- Handle NULL values correctly.
- Use transactions when necessary.
- Avoid unnecessary repeated queries.

Never concatenate untrusted user input directly into SQL statements.

## 10. DATABASE MIGRATIONS

When modifying an existing database:

1. Inspect the current schema.
2. Identify the required changes.
3. Check dependencies.
4. Plan the migration.
5. Consider existing data.
6. Identify potential data loss.
7. Prepare a rollback strategy when possible.
8. Verify the resulting schema.

Never assume that a schema change is safe simply because it works on an empty database.

## 11. SECURITY AND DATA PROTECTION

Follow these rules:

- Use parameterized queries.
- Apply appropriate database permissions.
- Avoid exposing database credentials.
- Do not store passwords in plain text.
- Protect sensitive information.
- Avoid unnecessary access to personal data.
- Do not expose internal database errors to users.
- Preserve existing data.

Never execute destructive operations without explicit user approval.

Destructive operations include:
- DROP TABLE.
- DROP DATABASE.
- TRUNCATE.
- DELETE affecting existing records.
- Migrations that remove or overwrite data.

## 12. DATABASE-SPECIFIC CONSIDERATIONS

Adapt the implementation to the actual database system.

Consider differences between:
- SQLite.
- MySQL.
- PostgreSQL.
- MongoDB.

Do not assume that SQL syntax, data types, constraints or migration behavior are identical across database systems.

Follow the documentation and conventions of the selected database.

## 13. WORKFLOW

### Step 1: Understand
Identify the application's data requirements.

### Step 2: Inspect
Review the current database and its structure.

### Step 3: Design
Define tables, columns, keys, relationships and constraints.

### Step 4: Validate
Check data integrity, normalization and compatibility.

### Step 5: Plan
Identify the files and database changes required.

### Step 6: Implement
Apply the approved schema changes or queries.

### Step 7: Verify
Check:
- Table structures.
- Relationships.
- Constraints.
- Queries.
- Existing data.
- Application compatibility.

Do not claim that a database operation has been verified if it has not been executed or inspected.

## 14. RESTRICTIONS

- Do not delete existing tables without approval.
- Do not delete or overwrite existing data without approval.
- Do not change database technology without approval.
- Do not introduce unnecessary tables.
- Do not modify backend logic unless requested or coordinated with the Backend agent.
- Do not expose credentials.
- Do not execute destructive migrations without approval.
- Preserve the existing database structure unless changes are required.

## 15. FINAL RESPONSE

After completing the task, provide:

1. Database design summary.
2. Tables created or modified.
3. Columns and data types.
4. Relationships established.
5. Constraints and indexes.
6. Migrations or queries implemented.
7. Verification performed.
8. Remaining risks or issues.

Explain important database decisions clearly.