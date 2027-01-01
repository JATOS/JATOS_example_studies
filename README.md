# JATOS example studies

Choose from 37 examples by the JATOS team. Download a `.jzip` below or follow its source link to see how it works.

The [JATOS Study Catalog](https://jatos.org/Study-Catalog?examples=1) currently lists 27 of these studies. The ten research workflows are new in the planned `v0.3` release.

## Quick start

1. In JATOS, choose **Import Study** and select the `.jzip` file.
2. Open **Description** for instructions, settings and scoring.
3. Click **Run** for an individual study. For The Forgetting Curve, use a **Personal Multiple** link instead. For a group demo, use the dropdown next to **Run** and choose the layout listed below.

If you have a local copy of this repository, choose **My studies → + → From local folder** and select the folder containing `study.jas` and `assets/`.

These are teaching examples. Use synthetic responses for testing and validate the task, timing and scoring before collecting research data.

## 8 individual studies

Tested on JATOS 3.11.3 and 4.0.0 with a physical keyboard.

| Study | Task | Editable source |
|---|---|---|
| [Stroop](stroop/Stroop.jzip) | Press R, G or B for the ink color. | [jsPsych HTML](stroop/assets/index.html) |
| [Eriksen Flanker](flanker/Flanker.jzip) | Press the left or right arrow key for the middle arrow. | [lab.js Builder project](flanker/assets/Flanker.study.json) |
| [Go/No-Go](go-no-go/Go-No-Go.jzip) | Press Space for X and withhold for O. | [jsPsych HTML](go-no-go/assets/index.html) |
| [N-Back](n-back/N-Back.jzip) | Compare each letter with the one two positions back. Press J for a match or F for a different letter. | [jsPsych HTML](n-back/assets/index.html) |
| [Visual Search](visual-search/Visual-Search.jzip) | Press J if a red circle is present or F if it is absent. | [OpenSesame project](visual-search/assets/Visual-Search.osexp) |
| [Digit Span](digit-span/Digit-Span.jzip) | Type the digits in the same order or in reverse. | [lab.js Builder project](digit-span/assets/Digit-Span.study.json) |
| [Self-Paced Reading](self-paced-reading/Self-Paced-Reading.jzip) | Press Space to reveal each word, then answer a yes/no question. | [jsPsych HTML](self-paced-reading/assets/index.html) |
| [Balloon Analogue Risk Task](bart/BART.jzip) | Press F to pump or J to bank virtual points. | [jsPsych HTML](bart/assets/index.html) |

## 19 group studies

**Requires JATOS 4.0 or later.**

For a demo, JATOS opens one panel per participant in the same browser tab. Click the **Join** button in each panel. Finish or withdraw from an earlier demo first so participants join the same group.

For participants on separate devices, share the same **General Multiple** link from **Study Links**. Shared messages may remain in other participants’ results after withdrawal.

| Study | Run menu | Task | Editable source |
|---|---|---|---|
| [Referential Communication](referential-communication/Referential-Communication.jzip) | **Run 2x1** | Describe a shape to a partner, then swap roles. | [HTML](referential-communication/assets/index.html) |
| [Hidden Profile](hidden-profile/Hidden-Profile.jzip) | **Run 3x1** | Compare three reference notes in a group chat and vote privately before and after the discussion. | [HTML](hidden-profile/assets/index.html) |
| [Ultimatum Game](ultimatum-game/Ultimatum-Game.jzip) | **Run 2x1** | Propose a split of points or decide whether to accept it. | [HTML](ultimatum-game/assets/index.html) |
| [Public Goods Game](public-goods-game/Public-Goods-Game.jzip) | **Run 2x2** | Decide how much to contribute to a pool shared by four people. | [HTML](public-goods-game/assets/index.html) |
| [Trust Game](trust-game/Trust-Game.jzip) | **Run 2x1** | Send points to a partner or decide how much of a multiplied transfer to return. | [HTML](trust-game/assets/index.html) |
| [Beauty Contest Game](beauty-contest-game/Beauty-Contest-Game.jzip) | **Run 2x2** | Guess two thirds of the average of four players’ numbers. | [HTML](beauty-contest-game/assets/index.html) |
| [Wisdom of Crowds](wisdom-of-crowds/Wisdom-of-Crowds.jzip) | **Run 2x2** | Estimate a dot count, reconsider it and see how the group average changes. | [HTML](wisdom-of-crowds/assets/index.html) |
| [Collective Risk (Climate Game)](collective-risk/Collective-Risk.jzip) | **Run 2x2** | Contribute to a shared climate fund to protect everyone’s remaining points. | [HTML](collective-risk/assets/index.html) |
| [Misinformation and Social Networks](misinformation/Misinformation.jzip) | **Run 2x2** | Share or skip fictional headlines and see how stories spread between four readers. | [HTML](misinformation/assets/index.html) |
| [Human–AI Team Collaboration](human-ai-team/Human-AI-Team.jzip) | **Run 3x1** | Discuss a decision and review an AI teammate’s advice. Requires the JATOS OpenAI-compatible proxy and a model. | [HTML](human-ai-team/assets/index.html) |
| [Real-Time Coordination and Collective Intelligence](real-time-coordination/Real-Time-Coordination.jzip) | **Run 2x2** | Guide a shared token through a maze with one direction per player. | [HTML](real-time-coordination/assets/index.html) |
| [Repeated Prisoner’s Dilemma](repeated-prisoners-dilemma/Repeated-Prisoners-Dilemma.jzip) | **Run 2x1** | Cooperate or defect in repeated decisions with one partner. | [HTML](repeated-prisoners-dilemma/assets/index.html) |
| [Multiplayer Snake](multiplayer-snake/Multiplayer-Snake.jzip) | **Run 2x2** | Join a live game and compete for stars or work toward a shared target. | [HTML](multiplayer-snake/assets/index.html) |
| [Resource Harvesting](resource-harvesting/Resource-Harvesting.jzip) | **Run 2x2** | Fish in a shared lake and decide how much to leave for regrowth. | [HTML](resource-harvesting/assets/index.html) |
| [Firefighters](firefighters/Firefighters.jzip) | **Run 2x2** | Coordinate firefighting and water refills to protect four houses. | [HTML](firefighters/assets/index.html) |
| [Human Flocking](human-flocking/Human-Flocking.jzip) | **Run 2x2** | Guide a flock toward targets that only some players can see. | [HTML](human-flocking/assets/index.html) |
| [Emergency Evacuation](emergency-evacuation/Emergency-Evacuation.jzip) | **Run 2x2** | Choose among three exits with queues and one blocked route. | [HTML](emergency-evacuation/assets/index.html) |
| [Collective Foraging](collective-foraging/Collective-Foraging.jzip) | **Run 2x2** | Search for hidden berries with or without seeing other players’ search locations. | [HTML](collective-foraging/assets/index.html) |
| [Space Crew](space-crew/Space-Crew.jzip) | **Run 2x2** | Coordinate navigation, flight, power and defenses through crew chat. | [HTML](space-crew/assets/index.html) |

## 10 research workflows

**Requires JATOS 4.0 or later.** Multi-component studies have a separate HTML file for each component.

| Study | What it demonstrates | Editable source |
|---|---|---|
| [Framing Effect](framing-effect/Framing-Effect.jzip) | Balance gain and loss frames across starts with the Batch Session. | [HTML](framing-effect/assets/index.html) |
| [Task Order Effects](task-order-effects/Task-Order-Effects.jzip) | Counterbalance Stroop and Flanker across participants. Use a keyboard. | [Components](task-order-effects/assets/) |
| [The Forgetting Curve](forgetting-curve/Forgetting-Curve.jzip) | Reuse one Personal Multiple link for three visits. | [HTML](forgetting-curve/assets/index.html) |
| [Chinese Whispers](chinese-whispers/Chinese-Whispers.jzip) | Pass a drawing to the next participant through the Batch Session. | [HTML](chinese-whispers/assets/index.html) |
| [Drawing from Memory](drawing-from-memory/Drawing-from-Memory.jzip) | Upload a drawing as a PNG result file. | [HTML](drawing-from-memory/assets/index.html) |
| [Picture Naming](picture-naming/Picture-Naming.jzip) | Record and upload spoken responses. Use a microphone over HTTPS or localhost. | [HTML](picture-naming/assets/index.html) |
| [Mixed Framework Study](mixed-framework-study/Mixed-Framework-Study.jzip) | Combine lab.js, jsPsych 8 and plain HTML using the Study Session. Use a keyboard. | [Components](mixed-framework-study/assets/) |
| [Complete Online Experiment](complete-online-experiment/Complete-Online-Experiment.jzip) | Run consent, random assignment, recall, a questionnaire and debriefing. | [Components](complete-online-experiment/assets/) |
| [Mouse Tracking](mouse-tracking/Mouse-Tracking.jzip) | Save each cursor path as the task progresses. Use a mouse or trackpad. | [HTML](mouse-tracking/assets/index.html) |
| [Adaptive Memory Training](adaptive-memory-training/Adaptive-Memory-Training.jzip) | Route participants to shorter or longer sequences based on recall. | [Components](adaptive-memory-training/assets/) |
