# JATOS example studies

Make each example easy for a scientist to **download, import, run and edit**.
Read [ROADMAP.md](ROADMAP.md) and check `git status` before starting. Preserve unrelated work.

## Keep each study simple

- Use one top-level folder per study, like `stroop/`. Keep `study.jas`, the `.jzip`, screenshot and catalog YAML at the top level. Put the study source, libraries and licenses in `assets/` for local folder import.
- Make the `.jzip` self-contained. Export changes from JATOS and keep the source and metadata in sync with the archive.
- For single-component jsPsych studies, default to one editable `index.html`. Keep settings, instructions, styles, trial logic, scoring and JATOS calls together. Put common settings near the top and use short comments to guide readers.
- For multi-component studies, give each component its own HTML file. Share common styles and helper functions where useful.
- Keep jsPsych and its plugins in separate local files. For graphical tools, include the original builder project.
- Include all libraries, assets and license files in both the study folder and the `.jzip`. Match files and paths relative to each asset directory.
- For new studies, load `<script src="jatos.slim.min.js"></script>` from JATOS and set `minJatosVersion: "4.0.0"` in the catalog YAML. Use the full `jatos.js` if a study needs `jatos.jQuery` or supports older JATOS versions. Let the server supply either script.
- Keep `minJatosVersion` in the catalog YAML only. State the requirement in the description and show a useful message if the server script fails to load.
- Avoid build systems, package managers, packaging scripts and local server installations in this repository.
- Give participants clear instructions and practice where useful. Start with a short demo.
- For group demos, recommend the dropdown next to the study’s **Run** button. Use **Run 2x1**, **Run 3x1** or **Run 2x2** for two, three or four participants in one browser tab. Refer to each run as a panel. Reserve **General Multiple** links for separate participants.
- Use `jatos.addAbortButton()` for withdrawal. Set `text` to “Withdraw” and `confirmText` to “Stop and discard this run?”. Remove Withdraw when the run can no longer be discarded. Check that cancelling resumes the task and confirming aborts it without submitting a completed result.
- After JATOS confirms completion, show **End** only when `jatos.workerType === "Jatos"`. Return to the study page. In the Run menu’s multi-panel demos, mark the panel finished and let JATOS return after all panels finish.
- Put the guide in the JATOS study description. Include how to run and edit the task, a copyable Study JSON Input example, a reference and licensing. Avoid repository-relative links, separate study READMEs and config folders.
- Save interpretable results and show completion only after JATOS confirms success. Describe scoring and limitations briefly.

## Check before sharing

Import the archive into a local test JATOS, check the description, try its example settings and inspect the exported results.
Use synthetic responses only. Report what you tested and anything you could not verify.
Keep temporary test tools outside the repository.

Work in this repository only. Treat related repositories as read-only references.
Ask before pushing, publishing or submitting a Study Catalog entry.
