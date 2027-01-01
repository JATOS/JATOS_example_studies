# JATOS example studies

Each study should work on its own. Download the `.jzip`, import it into JATOS and click **Run** for an individual task. For group studies, use the dropdown next to **Run**.
Open **Description** in JATOS for instructions, settings and scoring. Edit the study and export it from JATOS.

Give each study its own top-level folder, like [stroop/](stroop/). Keep the archive,
study metadata, screenshot and catalog YAML at the top level. Place the editable source and runtime files in `assets/`. The guide travels with the archive in the study description.

Include each study’s libraries, assets and license files in both its folder and its `.jzip`,
using the same paths relative to the asset directory.

New studies default to `<script src="jatos.slim.min.js"></script>`, served by JATOS 4.0 or later.
The group studies and research workflows use this version. The original eight individual studies use `jatos.js` for JATOS 3.11.3 compatibility.
Only the catalog YAML declares `minJatosVersion`. Studies requiring 4.0 state the requirement in their descriptions and show a compatibility message if the slim script is unavailable.

Use the built-in `jatos.addAbortButton()` in every study. Label it **Withdraw** and ask “Stop and discard this run?” before aborting.
Show **End** on the completion screen for JATOS test runs only. It returns to the study page once all panels have finished.

For single-component jsPsych examples, follow [Stroop’s single-file approach](stroop/assets/index.html) by default.
Scientists should be able to understand and edit the whole experiment in `index.html`. Keep jsPsych and its plugins separate.
For multi-component studies, give each component its own HTML file.

## Preparing v0.3

All 37 local catalog entries use `v0.3` for their archives, screenshots and source links. Individual study versions remain at 0.1. The ten workflows are new. The published catalog still uses the earlier tags below. After release, verify all 111 links and update the catalog.

## Published individual studies

The eight individual studies are published in the [JATOS Study Catalog](https://jatos.org/Study-Catalog?examples=1).
Their source files, screenshots and archive downloads use the [v0.1 tag](https://github.com/JATOS/JATOS_example_studies/tree/v0.1).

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

## Published group studies

All 19 group studies are published in the [JATOS Study Catalog](https://jatos.org/Study-Catalog?examples=1).
Their archive downloads, source directories and screenshots use the [v0.2.1 tag](https://github.com/JATOS/JATOS_example_studies/tree/v0.2.1).
All 57 links were verified. Each study retains its own study version of 0.1.

The JATOS 4.0.0 regression checks use the Run dropdown with the example Study JSON Input from each description. They cover group formation, synthetic decisions and saved results. The six open groups also have a host recovery check with a missing board. Human–AI Team Collaboration requires a configured AI proxy and model.

- [Referential Communication](referential-communication/Referential-Communication.jzip) pairs a director and a matcher. The director sees a target and describes it so the matcher can identify it among similar choices. Participants swap roles halfway through. Tested in two tabs on JATOS 4.0.0.
- [Hidden Profile](hidden-profile/Hidden-Profile.jzip) gives three participants different clues about a shared decision. They make an initial choice privately, discuss their clues, then record their final choices. Tested in three tabs on JATOS 4.0.0.
- [Ultimatum Game](ultimatum-game/Ultimatum-Game.jzip) pairs a proposer and responder. Play once or switch roles after each round. Tested in two tabs on JATOS 4.0.0.
- [Public Goods Game](public-goods-game/Public-Goods-Game.jzip) lets four participants contribute to a common pool and share its returns equally. Tested in four tabs on JATOS 4.0.0.
- [Trust Game](trust-game/Trust-Game.jzip) pairs an investor and a trustee. The trustee decides how much of a multiplied transfer to return. Tested in two tabs on JATOS 4.0.0.
- [Beauty Contest Game](beauty-contest-game/Beauty-Contest-Game.jzip) asks four players to guess two thirds of the group average. Tested in four tabs on JATOS 4.0.0.
- [Wisdom of Crowds](wisdom-of-crowds/Wisdom-of-Crowds.jzip) compares four participants’ dot estimates before and after revision with different levels of peer feedback. Tested in four tabs on JATOS 4.0.0.
- [Collective Risk (Climate Game)](collective-risk/Collective-Risk.jzip) gives four participants a shared funding target and a risk of losing their remaining points if they fall short. Tested in four tabs on JATOS 4.0.0.
- [Misinformation and Social Networks](misinformation/Misinformation.jzip) lets four readers share fictional headlines with optional fact-checks and share counts. Tested in four tabs on JATOS 4.0.0.
- [Human–AI Team Collaboration](human-ai-team/Human-AI-Team.jzip) adds one shared AI recommendation to the Hidden Profile discussion. Tested in three tabs on JATOS 4.0.0 with local Ollama through the OpenAI-compatible proxy.
- [Real-Time Coordination and Collective Intelligence](real-time-coordination/Real-Time-Coordination.jzip) gives each player one direction to navigate a shared maze. Tested in four tabs on JATOS 4.0.0.
- [Repeated Prisoner’s Dilemma](repeated-prisoners-dilemma/Repeated-Prisoners-Dilemma.jzip) pairs two players for simultaneous decisions to cooperate or defect. Tested in two tabs on JATOS 4.0.0.
- [Multiplayer Snake](multiplayer-snake/Multiplayer-Snake.jzip) lets up to four players join during play, compete for stars or work toward a shared target. Tested in four tabs on JATOS 4.0.0, including host withdrawal and replacement.
- [Resource Harvesting](resource-harvesting/Resource-Harvesting.jzip) lets up to four players fish in a shared lake. Tested in four tabs on JATOS 4.0.0, including regrowth, depletion, host withdrawal and replacement.
- [Firefighters](firefighters/Firefighters.jzip) lets up to four players coordinate to contain a forest fire and protect four houses. Tested in four tabs on JATOS 4.0.0, including refills, host withdrawal and replacement.
- [Human Flocking](human-flocking/Human-Flocking.jzip) lets selected players guide the flock to targets through movement alone. Tested in four tabs on JATOS 4.0.0, including guide reassignment, host withdrawal and replacement.
- [Emergency Evacuation](emergency-evacuation/Emergency-Evacuation.jzip) lets up to four people choose routes when one exit is blocked and others have queues. Tested in four tabs on JATOS 4.0.0, including rerouting, host withdrawal and replacement.
- [Collective Foraging](collective-foraging/Collective-Foraging.jzip) compares searches for hidden berries with and without visible teammates. Tested in four tabs on JATOS 4.0.0, including host withdrawal and replacement.
- [Space Crew](space-crew/Space-Crew.jzip) gives four fixed crew members different controls and a shared text chat. Tested in four tabs on JATOS 4.0.0, including survival, ship loss and withdrawal.

Give each study a waiting room, a short demo, and instructions for trying it in one browser tab. Recommend **Run 2x1** for two participants, **Run 3x1** for three or **Run 2x2** for four. Ask testers to join in each panel. Explain what happens if a participant leaves and save results that can be joined by group and round.

## Experimental designs and research workflows

[Framing Effect](framing-effect/Framing-Effect.jzip) is ready for review. Each pair of starts in a batch receives one gain frame and one loss frame in random order. Tested on JATOS 4.0.0 with simultaneous starts, independent participants and withdrawal.

[Task Order Effects](task-order-effects/Task-Order-Effects.jzip) is ready for review. Three components use the Batch Session to counterbalance Stroop and Flanker and the Study Session to carry each participant’s order. Tested on JATOS 4.0.0 with six completed runs, three in each order.

[The Forgetting Curve](forgetting-curve/Forgetting-Curve.jzip) is ready for review. Each participant reuses a Personal Multiple link for immediate recall and two delayed tests. The Batch Session tracks visit progress and timing. Participants can retry a failed upload in the same tab before progress advances. Tested on JATOS 4.0.0 with two participants across three visits each, including early return, withdrawal and a simulated upload failure followed by a successful retry.

[Chinese Whispers](chinese-whispers/Chinese-Whispers.jzip) is ready for review. Each participant redraws the previous picture from memory. The Batch Session passes the latest drawing between separate runs. Tested on JATOS 4.0.0 across four generations, including overlapping runs and withdrawal.

[Drawing from Memory](drawing-from-memory/Drawing-from-Memory.jzip) is ready for review. Participants reproduce a geometric figure on a canvas. Each run uploads a PNG and records drawing time and stroke count. Verified two downloaded PNGs against the original canvases on JATOS 4.0.0.

[Picture Naming](picture-naming/Picture-Naming.jzip) is ready for review. Participants name three pictures aloud, review the recordings and upload one audio file per picture. Tested on JATOS 4.0.0 with simulated microphones in Chromium and Firefox. All twelve downloaded WebM clips matched the browser recordings.

[Mixed Framework Study](mixed-framework-study/Mixed-Framework-Study.jzip) is ready for review. The Study Session connects word learning in lab.js, recognition in jsPsych 8 and a confidence question in plain HTML. Verified two completed runs and withdrawal on JATOS 4.0.0.

[Complete Online Experiment](complete-online-experiment/Complete-Online-Experiment.jzip) is ready for review. Each component has its own HTML file. Participants consent, recall randomly grouped or continuous digits, report their strategy and receive a debriefing. Verified two completed runs covering both conditions, declined consent and withdrawal on JATOS 4.0.0.

[Mouse Tracking](mouse-tracking/Mouse-Tracking.jzip) is ready for review. Each attempt appends a timestamped cursor path. Resizing, hiding the tab or exceeding 30 seconds flags the attempt and repeats the trial. Verified incremental saves during 8- and 16-trial runs, all three interruption paths and withdrawal on JATOS 4.0.0.

[Adaptive Memory Training](adaptive-memory-training/Adaptive-Memory-Training.jzip) is ready for review. Baseline recall selects Guided Practice or Challenge. Both routes return to the original sequence length for the Final Test. Verified both routes, saved scores and withdrawal on JATOS 4.0.0.
