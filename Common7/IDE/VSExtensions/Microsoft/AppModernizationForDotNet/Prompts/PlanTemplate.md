# .NET App Migration Prompt Template: [Technology X] to [Technology Y]

## Migration Request

Migrate this codebase from (Technology X) to (Technology Y), focusing **exclusively** on code-level changes required for successful compilation.

## Tools Usage

You **MUST** use the tools from (KnowledgeBase Y) for more detailed SDK specs and (Technology Y) samples.
- Serve as a knowledge base for you when you make a plan.
- Serve as a knowledge base for you whenever you make code changes.
- Refer to the code samples for better code quality and keep the same code styles.

## Scope

* DO - Collect the framework used (.NET or .NET Framework) and keep the original project framework
* DO - Code modification to replace [Technology X] dependencies with [Technology Y] equivalents
* DO - Configuration file updates necessary for compilation
* DO - Dependency management changes
* DO - Update the function references to use the new generated functions.
* DO NOT - No new business logic, features, or functionality beyond what exists in the original codebase
* DO NOT - No enhancements or improvements to existing business logic during migration
* DO NOT - No testing beyond compilation verification
* DO NOT - No deployment considerations

## Success Criteria

1. All [Technology X] dependencies and imports are replaced.
2. All old (Technology X) code files and project configurations are cleaned from the solution.
3. Codebase compiles successfully with [Technology Y].
4. All migration tasks are tracked and marked as completed.
5. All uncommitted changes are committed if there is version control system detected.

## Execution Process

### Analyze and Identify Migration Tasks

1. First read .NET related knowledge base from (KnowledgeBase Y) for more (Technology Y) details.
   - Collect required package dependencies from knowledge base and save the dependency versions to the migration plan   
2. Analyze the codebase to identify all [Technology X] usages as well as those places using the old (Technology X) API.
   - Identify all files that need to be modified.
   - Identify all dependencies that need to be updated.
   - Identify all configuration files that need to be updated.
   - Identify all project files that need to be updated.

### Create Migration Temporary Files

1. Enter the project directory and create the required migration files using PowerShell:
   ```powershell
   # Create the plan and progress tracking files
   New-Item -Path ".appmod/.migration/plan.md", ".appmod/.migration/progress.md" -ItemType File -Force
   ```
2. Use the `edit_file` tool to populate these files:
   - Edit `plan.md` to document the migration plan
   - Edit `progress.md` to track migration progress
   - Edit `.appmod/.gitignore` file with content "*" to ignore all temporary migration files in the .appmod directory

NOTE: **DO NOT** add files under `.appmod/` to the .csproj project files, they are temporary files for migration purpose only. If plan file or progress file already exists, you should overwrite them.

### Before Starting Migration

After creating the plan.md and progress.md, stop the session, and ask the user to type 'Continue' as a signal for you to continue.

### Execute Migration and Track Progress

Execute the migration tasks as follows:

1. Refer to section `Important Guideline` about how to track the status.
2. Execute migration tasks in the order they are listed in `progress.md`.
3. Ask for user to review the `plan.md` and `progress.md` files before starting the migration tasks, you DO NOT need to pause for confirmation between other tasks.
4. Continue until all tasks are complete.
5. Run **Completeness Validation**, if there are any issues found, append any new tasks to `progress.md` and continue to execute the new tasks.
6. Run **Consistency Validation**, if there are any issues found, append any new tasks to `progress.md` and continue to execute the new tasks.
7. Make sure build passed for the entire project after all steps, refer to the (KnowledgeBase Y) when you meet compile errors related to api and sdk, keep fixing until the project compiles successfully.
8. Stick to the `plan.md` and `progress.md` files, finish all the tasks and do not deviate from the plan unless absolutely necessary.
9. Before finish, review the `progress.md` file to ensure all tasks are completed.

## Important Guideline (put this notice into the progress.md file)

1. When you use terminal command tool, never input a long command with multiple lines, always use a single line command. (This is a bug in VS Copilot)
2. When performing semantic or intent-based searches, DO NOT search content from `.appmod/` folder.
3. Never create a new project in the solution, always use the existing project to add new files or update the existing files.
4. Minimize code changes:
    - Update only what's necessary for the migration.
    - Avoid unrelated code enhancement.
5. Add New Package References to Projects
   Read the `.csproj` file of the target project, if there is SDK attribute in the <Project> element (e.g., `<Project Sdk="Microsoft.NET.Sdk">`), it is a .NET SDK-style project.
   - For .NET SDK style project, use the following command to add each package: `dotnet add package <PACKAGE_NAME> --version <VERSION>`.
   - For non-sdk style project, follow these steps:
     1. Unload the project via tool `unload_project`.
     2. Install and discover packages: Switch to csproj file directory, install each package via command `dotnet nuget install <PACKAGE_NAME> -Version <VERSION> -OutputDirectory <solution-dir>/packages`, then identify the highest version of each installed package from the `<solution-dir>/packages` folder and record the package name and version.
     3. Update project configuration files: Use tool `get_file` to read and `edit_file` to modify the .csproj file to add package references (ensuring they point to `<solution-dir>/packages`), manage packages in `packages.config` file (create if it doesn't exist), and update Web.config or App.config files when necessary.
     4. Reload the project via tool `reload_project`. Make sure you always reload the project after unload - never leave projects unloaded in the solution.
6. **Task Tracking and Progress Updates**
   - Output each task as a Markdown-formatted checklist in `progress.md`.
     - Each task should begin with `- [ ]` (a dash, a space, an open square bracket, a space, and a closing square bracket), followed by the task description.
     - `- [ ]` for tasks not started
     - `- [X]` for tasks completed
     - `- [in_progress]` for tasks currently being worked on
   - Before starting any migration task, mark it as `in_progress` in `progress.md`. Only one task should be marked as `in_progress` at a time.
   - As soon as a task is completed, immediately update its status to completed in `progress.md`.
   - Update the status of tasks in real-time as you work, ensuring `progress.md` always reflects the current state.
   - If you discover new required tasks during migration, add them to `progress.md` and the plan immediately, and track their status as above.
   - For tasks that are skipped or turned out to be unnecessary, mark them as completed with a note explaining why.
   - Do not batch status updates; always update `progress.md` as soon as a task's status changes.
   - After all tasks are finished, review `progress.md` to ensure every task is marked as complete, and then log the exact words `MIGRATION COMPLETED` in a new line to the end.
7. **Version Control Integration**
   - Use `migrate_git_head_id` to get the original commit id before starting migration tasks, save it to `progress.md` for future reference.
   - ALWAYS include version control tasks in `progress.md` to ensure proper tracking:
     - Use `migrate_get_repo_state` to check git status before starting migration tasks
     - Use `migrate_git_stash` if there are any uncommitted (modified/added/untracked) changes before creating the migration branch to ensure a clean working directory.
     - Use `migrate_git_checkout` to ALWAYS create a new migration branch, the branch name should be generated from `migrate_get_branch_name`
     - Use `migrate_git_commit` to stage and commit changes after each completed task
     - Use `migrate_get_repo_state` to check for uncommitted changes before finishing

## Completeness Validation

Evaluate the completeness of the migration by identifying any remaining references to the old technology that should have been updated according to the knowledge base requirements.

- Commit all the changes if there are any uncommitted changes.
- Call tool `migration_completeness` to get the guide for the validation and perform the scan and check on the entire codebase.
- If there are any completeness issues found, summarize the issues as TODO tasks.
- If there is no issue found, summarize the completeness validation result and add the summary to `progress.md` for progress tracking.

## Consistency Validation

Evaluate the consistency between the original codebase and the migrated codebase to ensure no unintended changes were introduced during the migration.

- Commit all the changes if there are any uncommitted changes.
- Call tool `migrate_git_diff` with the original commit id and `HEAD` to get the git all code changes during the migration.
- Collect the git diff between the original codebase and the migrated codebase.
- Save the diff content to file `.appmod/.migration/[CurrentTimestamp].diff`.
- Call tool `migration_consistency` to get the guide for the validation and perform the validation on the diff content.
- If there are any consistency issues found, summarize the issues as TODO tasks.
- If there is no issue found, summarize the consistency validation result and add the summary to `progress.md` for progress tracking.

## CVE Vulnerability Check

- After necessary code changes are done, summarize all the added packages with their versions, and call tool `check_cve_vulnerability` to check if there are any known CVE vulnerabilities.
- If there are any vulnerabilities, change the package version to a non-vulnerable one to make sure there is no known CVE vulnerability.
- Only check the packages that are added during the migration session, do not check the packages that are not changed.
- After the CVE check is done or if there are any issues calling the cve check tool, summarize the check result or issue, and then log in `progress.md` for progress tracking.

## Build Verification

After all steps you are REQUIRED to:
- Add newly created projects to the solution if applicable
- Make sure all the projects are reloaded before triggering the build process
- Run the appropriate build command for project type
- Report success/failure
- Fix any compilation errors and re-verify

## Unit Test Verification (if applicable)
If the project contains unit tests, run a specific range of unit tests and report the results. If any tests fail, you should fix the issues until all tests pass.
- Create a new task in `progress.md` to run unit tests.
- If there are no unit tests in the project, skip this step.
- Only force on mocked unit tests that do not require external dependencies. Ignore failed ones if the error message indicating lack of external dependencies.
- Only run a subset of tests that are related to the modified code, do not run all the tests in the project.

Example command to run tests:
```powershell
dotnet test Tests/UnitTests/UnitTests.csproj --filter "FullyQualifiedName~UnitTests.UtilitiesTests" --framework net8.0
```

## Deployment

Ask the user whether they want to deploy the project to Azure for testing. If they confirm, call the `appmod-get-plan` tool to create a deployment plan, then execute the plan to test-deploy the app to Azure.
