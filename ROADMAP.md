# JATOS example studies

Each study should work on its own. Download the `.jzip`, import it into JATOS and click **Run**.
Open **Description** in JATOS for instructions, settings and scoring. Edit the study and export it from JATOS.

Give each study its own top-level folder, like [stroop/](stroop/). Keep the archive,
study metadata, screenshot and catalog YAML at the top level. Place the editable source and runtime files in `assets/`. The guide travels with the archive in the study description.

Include each study’s libraries, assets and license files in both its folder and its `.jzip`,
using the same paths relative to the asset directory. JATOS supplies `jatos.js`.

Use the built-in `jatos.addAbortButton()` in every study. Label it **Withdraw** and ask “Stop and discard this run?” before aborting.

For all jsPsych examples, follow [Stroop’s single-file approach](stroop/assets/index.html) by default.
Scientists should be able to understand and edit the whole experiment in `index.html`. Keep jsPsych and its plugins separate.

## Current focus

[Stroop](stroop/Stroop.jzip) is the jsPsych reference. [Eriksen Flanker](flanker/Flanker.jzip) is the first lab.js example. Its demo has 8 practice trials and 32 main trials. Open [Flanker.study.json](flanker/assets/Flanker.study.json) in lab.js Builder to edit it.

[Go/No-Go](go-no-go/Go-No-Go.jzip) uses jsPsych 8. The demo has 8 practice trials and 40 main trials at a fixed pace.

[N-Back](n-back/N-Back.jzip) uses jsPsych 8. The [single HTML file](n-back/assets/index.html) defaults to 2-back with 8 practice and 32 main comparisons. Each block starts with two unscored letters.

[Visual Search](visual-search/Visual-Search.jzip) uses OSWeb. Open the [editable project](visual-search/assets/Visual-Search.osexp) in OpenSesame and run it in a browser with OSWeb. The demo has 12 practice and 24 main trials.

[Digit Span](digit-span/Digit-Span.jzip) uses lab.js. The demo has one practice list and six main lists per direction. Edit [Digit-Span.study.json](digit-span/assets/Digit-Span.study.json) in lab.js Builder.

[Self-Paced Reading](self-paced-reading/Self-Paced-Reading.jzip) uses jsPsych 8. The [single HTML file](self-paced-reading/assets/index.html) includes one practice sentence and six main sentences with comprehension questions.

[Balloon Analogue Risk Task](bart/BART.jzip) uses jsPsych 8. The [single HTML file](bart/assets/index.html) includes one practice balloon and eight scored balloons.

[Quick start](README.md) · All eight studies were tested on JATOS 3.11.3 and 4.0.0.

## Study order

| Study | Task | Framework |
|---|---|---|
| Stroop | Identify the ink color while ignoring the word | jsPsych 8 |
| Eriksen Flanker | Respond to the central arrow | lab.js |
| Go/No-Go | Respond to one stimulus and withhold for another | jsPsych 8 |
| N-Back | Identify matches with an earlier item | jsPsych 8 |
| Visual Search | Find a target among distractors | OpenSesame + OSWeb |
| Digit Span | Recall digits in forward or reverse order | lab.js |
| Self-Paced Reading | Advance through text and answer questions | jsPsych 8 |
| Balloon Analogue Risk Task | Choose whether to pump or bank virtual points | jsPsych 8 |

All eight examples are ready for review.
The catalog entries use the planned `v0.1` tag for source files, screenshots and direct archive downloads. Verify the public links before submission.
