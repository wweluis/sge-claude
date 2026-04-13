Review the file or module specified in $ARGUMENTS following the project conventions defined in CLAUDE.md.

Analyze the code and report findings grouped in these sections:

**Architecture**
- Verify the Controller → Service → Repository layer separation is respected
- Flag any business logic inside controllers or direct Prisma calls outside repositories

**Security**
- Check that role/permission validation goes through `role.middleware.ts`, not inline
- Identify any input that bypasses Zod schema validation before reaching the service
- Look for audit-worthy actions (role changes, deletions, auth events) missing audit logging

**API Contract**
- Confirm responses follow `{ success, data, message }` / `{ success, error, code }` structure
- Verify errors are thrown as typed classes from `shared/errors/` and not caught locally
- Check that the global error middleware is the only place writing error responses

**Database**
- Confirm soft delete pattern is used (`deleted_at`) instead of hard deletes
- Verify UUIDs are used as PKs and timestamps (`created_at`, `updated_at`) are present
- Check indexes exist on columns used in filters (`status`, `email`, `deleted_at`)

**TypeScript**
- Flag any use of `any` or missing types
- Check that `@/` path aliases are used instead of deep relative imports

For each finding include: file path and line number, what the issue is, and a suggested fix.
If no issues are found in a section, write "OK" and move on.
