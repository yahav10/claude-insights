---
name: build-failures
description: |
  Prevents builds failed due to missing imports.
  Use when encountering build failures, especially when adding new modules.
  Do NOT use for adding a single well-known dependency to one file.
allowed-tools: ["Read", "Glob", "Grep", "Bash"]
context: fork
argument-hint: "<module-or-package-path>"
---

## When to Use This Skill

- When a task involves build failures.
- When when adding new modules.
- Do NOT use for adding a single well-known dependency to one file.

## Example Usage

> **Request**: "Fix the when adding new modules"
>
> **Steps taken**:
> 1. Check import conventions in 3-5 sibling files in the same directory
> 2. Verify the target module exists and its export signatures match
> 3. Fix the import to follow the project conventions found in step 1
> 4. Run the build to confirm no compilation errors
>
> **Result**: Build passes with correct import, following project conventions

## Steps

1. **Check sibling conventions**: Read import statements in 3-5 sibling files to identify the project's import conventions.
2. **Verify module resolution**: Confirm the target module exists and its export signatures match the intended usage.
3. **Apply import change**: Modify imports following the conventions found in step 1.
4. **Build check**: Run the build process to verify no compilation or bundling errors.
5. **Verify runtime**: Confirm the imported functionality works correctly at runtime.

## Rules

- Always inspect and reference existing build, failures patterns before proposing a solution
- Do NOT apply broad or global changes — use the narrowest possible scope
- After implementing, verify the fix doesn't regress related components or sibling functionality
- Before applying changes, list affected components and get confirmation

## What Goes Wrong

Review these failure patterns before implementing. Your fix must not repeat them:

- When adding new modules, import paths were not updated

## Verification Checklist

- [ ] Fix addresses the specific issue the user reported
- [ ] Change follows existing codebase patterns found during diagnosis
- [ ] Change is narrowly scoped — minimal blast radius
- [ ] Related/sibling components verified — no regressions
- [ ] Verified against: "When adding new modules, import paths were not updated"
- [ ] Approach was proposed and confirmed before implementation

## Why This Skill Exists

Builds failed due to missing imports.
