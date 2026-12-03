# Step 4 Project Settings

> Corresponds to Harness Node `dev_settings` (skill: wf-dev-setting).

**Objective**: Confirm integration. When selecting code integration, confirm the project directory, use Git decision tree to prepare the branch, identify the project environment.
**Signing completed**: Output project environmental reports and recording of project catalogues... or client selection of "jump application integration".

## Step 1: Integration

Description of the purpose of this step: Preparation for integrated development in WorldFirst API. Question:

1. **Please help me with the code writing.**: Analyse your project and directly generate the integration code.
2. **Skip application integration**: Not write code here (for example, integrated code already exists, or developed by other teams), go directly to integration testing.

- Option 1: Step 2.
- Choose 2  Ben Step `DONE`, `integration.mode="skip"`, system design and encoding as `SKIPPED`, next step is planned for integration. After the client changes his mind to write the code, he can re-select this step.

Except here, Ben Step doesn't provide "jump application integration."

## Step 2: Confirmation of the Project Directory

By default, use the current root directory of the workspace to confirm to the client whether "incorporated in this `<Current-Directory>` project." The client can also give an absolute path to other projects. Write down this absolute path, and all subsequent file reading and writing and Git operations are based on it (with `git -C "<project-directory>" ...` or entering the directory first), and do not operate in other directories.

The project directory differs from the current workspace, moves the whole `.worldfirst/` to the project directory (which is also included in the project `.git/info/exclude`) and reminds the client to open the AI session later in the project directory in order to continue.

## Step 3: Git Test (to be done before getting the directory)

When you get the project directory, **First.** use Bash to actually perform the following tests and confirm to the client by using the decision tree, the client makes a choice to perform the corresponding Git operation (or choose not to use Git) before entering step 4. Do not get the directory or read the project directly, and make an environmental report.

```bash
git --version                                         # 1 Whether Git is installed
git -C "<project-directory>" rev-parse --is-inside-work-tree   # 2 Whether Git Repository
git -C "<project-directory>" rev-parse --abbrev-ref HEAD       # 3 Current Branch
git -C "<project-directory>" status --porcelain                # 3 No changes submitted
```

**Iron Rule.**: This step only allows `git --version`, `rev-parse`, `status` such reading operations, and, with the consent of the client, `git init`, `git checkout -b`, `git checkout <Branch>`. **Never.** `commit`, `push`, `stash`, `reset`, `clean`, and does not discard the customer code in any way.

### A. Whether Git was installed

- Installed
- Not installed: detection platform and package manager (`uname -s`. `command -v brew` / `apt-get` / `dnf` / `yum`. Windows `winget --version`) and then ask:
  1. Allow me to install Git.
  2. I'll try again when I install it myself.
  3. Do not use Git, directly generate code (not able to use branch separation and change tracking)
  - Option 1: Execute the corresponding installation order (e.g. `brew install git`, `sudo apt-get install -y git`, `sudo dnf install -y git`, `winget install --id Git.Git -e`), if the output is returned, then enter B. after `git --version` review requires an interactive input code that cannot be completed, or if there is no available package manager, **You can't lie about success.**, explain the reasons and recommend that the customer install it itself.
  - Option 2: Retest the client when it's loaded.
  - Option 3: Skip all Git operations, go to step 4, with "not used" in the report.

### B. Whether or not to be a Git warehouse

- Not Git Repository, Ask:
  1. Initialize Git for me and create a new integrated branch (to `worldfirst-integration` branch after `git init`)
  2. Re-select Project Directory
  3. Do not use Git, directly generate code
  - Option 1: Execute `git -C "<project-directory>" init` and `git -C "<project-directory>" checkout -b worldfirst-integration`, write `.worldfirst/` to `.git/info/exclude` in the new warehouse, and return results into step 4.
  - Option 2: Go back to step 2, recheck A after getting a new directory.
  - Option 3: Go to Step 4, with "Unused Git" indicated in the report.
- It's the Git warehouse.

### C. Branch and non-submission of changes

If the current branch and the `status --porcelain` change list are displayed. Note: Ben skill's own `.worldfirst/` is written in `.git/info/exclude` and will not appear in the change list. If it appears, specify that the exclude is not in force, then check it out.

- **The workspace is clean.** Ask:
  1. New Integrated Branch `worldfirst-integration` (Recommended, without prejudice to current branch)
  2. Use current branch
  - Option 1: Execute `git -C "<project-directory>" checkout -b worldfirst-integration` (changed to `git -C "<project-directory>" checkout worldfirst-integration` when the same branch exists), and return to step 4.
  - Option 2: No branch, into step 4.
- **There are other unsubmitted codes** (The client must decide for himself not to stash, committee or discard), asking:
  1. I'll handle the changes myself, re-test them later.
  2. Bring unsubmitted changes to the new integrated branch (`checkout -b`, with changes to the workspace)
  3. Continue with current branch (integral code with existing branch)
  - Option 1: Without any Git writing, the client is requested to submit or roll back to tell you that it has been disposed of. Further `status --porcelain`, the remaining changes indicate that there are still a few things left to wait, and after clean implementation `checkout -b worldfirst-integration` enter step 4.
  - Option 2: Execute `git -C "<project-directory>" checkout -b worldfirst-integration`, return into step 4.
  - Option 3: No branch, into step 4.

## Step 4: Project environmental reporting

Pre-entry self-check: 123 tests performed. Confirmation of Git decision-making and performance of corresponding operations (or customer 's explicit choice not to use Git). Return to step 3 for any non-satisfaction.

View the source code of the target module, build the list and configuration (e.g. `pom.xml`, `build.gradle`, `package.json`, `go.mod`, `requirements.txt`/`pyproject.toml`, `composer.json`). Give priority to the language specified by the client, or follow the language of the module actually responsible for external calls. When multiple modules are equally appropriate or cannot be judged from engineering, ask the client to select the target module or language.

Output Markdown Environmental Report, Recording Development Language and Versions, Build Tools, Frames, Key Dependences, Package Structure or Directory Structures, Configuration and Git Usage.

Report the output of this step `DONE`: write to `integration.mode="code"`, `projectDir`, `git`, `environment`, informs that "the next step will be entered and then the code step will complete the integration" and asks if it will continue.
