function showTask(task) {
  const {name, keyLabels: keys} = task
  const {order, settings} = jatos.studySessionData
  if (!order?.includes(name)) {
    main.textContent = 'Please use Run on the study page to start with Assignment.'
    return
  }
  const position = order.indexOf(name) + 1
  main.innerHTML = `<article>
    <small>TASK ${position} OF 2</small><h1>${name}</h1>
    <p>${task.instruction}</p>
    <p><kbd>${keys[0]}</kbd> ${task.labels[0]} &nbsp; <kbd>${keys[1]}</kbd> ${task.labels[1]}</p>
    <div class="example"><div class="target">${task.stimulus(0, 1)}</div>
      For this example, press <kbd>${keys[0]}</kbd>.</div>
    <p>First, practice with feedback. Respond within ${settings.responseMs / 1000} seconds.</p>
    <button>Start practice</button></article>`
  main.querySelector('button').onclick = () => runTask(task, position, order, settings)
}

async function runTask(task, position, order, settings) {
  const {name} = task
  main.replaceChildren()
  const jsPsych = initJsPsych({display_element: main})
  const timeline = []
  const trials = []
  const keyboard = jsPsychHtmlKeyboardResponse

  // Each set crosses the two possible responses with matching and conflicting cues.
  function addSet(practice) {
    const pairs = [[0, 0], [1, 1], [0, 1], [1, 0]]
    for (const [target, cue] of jsPsych.randomization.shuffle(pairs)) {
      const correctKey = task.keys[target]
      timeline.push({
        type: keyboard, stimulus: '<div class="target">+</div>',
        choices: 'NO_KEYS', trial_duration: settings.fixationMs
      })
      timeline.push({
        type: keyboard, stimulus: `<div class="target">${task.stimulus(target, cue)}</div>`,
        choices: task.keys, trial_duration: settings.responseMs,
        on_finish(data) {
          const response = data.response?.toLowerCase() ?? null
          trials.push({practice, congruent: target === cue, correctKey,
            response, correct: response === correctKey, rtMs: data.rt})
        }
      })
      if (practice) timeline.push({
        type: keyboard, choices: 'NO_KEYS', trial_duration: 600,
        stimulus: () => trials.at(-1).correct ? 'Correct' : 'Press ' + correctKey.toUpperCase()
      })
    }
  }

  addSet(true)
  timeline.push({type: keyboard, choices: [' '],
    stimulus: `<h2>Practice complete</h2><p>${task.instruction}</p>
      <p>Press Space for ${4 * settings.sets} trials without feedback.</p>`})
  for (let i = 0; i < settings.sets; i++) addSet(false)
  await jsPsych.run(timeline)

  main.textContent = 'Saving…'
  const scored = trials.filter(t => !t.practice)
  const accuracy = scored.filter(t => t.correct).length / scored.length
  try {
    await jatos.submitResultData({task: name, position, order, accuracy, trials})
    if (position === 1) {
      jatos.startComponentByTitle(order[1], null, sessionError)
    } else {
      document.querySelector('[title="Stop and discard this run"]')?.remove()
      await jatos.endStudyWithoutRedirect(true)
      main.innerHTML = '<article><h1>Thank you!</h1><p>Both tasks were saved. This study compares how people perform on each task when it comes first or second.</p></article>'
      if (jatos.workerType === 'Jatos') {
        const end = document.createElement('button')
        end.textContent = 'End'
        end.onclick = () => {
          end.disabled = true
          // Let the Run menu return to the study page after all panels finish.
          if (window.self !== window.top && typeof parent.onIframeComplete === 'function') {
            parent.onIframeComplete(jatos.urlQueryParameters.frameId, jatos.studyId)
          } else {
            window.location.href = `${jatos.urlBasePath}jatos/${jatos.studyId}`
          }
        }
        main.querySelector('article').append(end)
      }
    }
  } catch {
    sessionError()
  }
}
