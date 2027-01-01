const main = document.querySelector('main')

function page(title, content) {
  main.innerHTML = `<article><small>MEMORY TRAINING</small><h1>${title}</h1>${content}</article>`
}

function error() {
  main.textContent = 'Could not save or continue. Please contact the researcher.'
}

// Each HTML file supplies its own component function.
function start(component) {
  if (!window.jatos?.onLoad) {
    main.textContent = 'This study requires JATOS 4.0 or later. Check your version and connection.'
    return
  }
  jatos.onLoad(() => {
    jatos.addAbortButton({text: 'Withdraw', tooltip: 'Stop and discard this run', confirmText: 'Stop and discard this run?'})
    component(jatos.studySessionData)
  })
}

// Save this block before jumping to the selected component.
async function goTo(title, result) {
  main.textContent = 'Saving…'
  try {
    await jatos.submitResultData(result)
    jatos.startComponentByTitle(title, null, error)
  } catch { error() }
}

// All levels use two fresh sequences and the same presentation time.
function block(title, length, instructions, done) {
  const {displayMs} = jatos.studySessionData
  const trials = []
  page(title, `<p>${instructions}</p>
    <p class="example">2 sequences · ${length} digits each · ${displayMs / 1000} seconds</p>
    <button>Start</button>`)
  main.querySelector('button').onclick = showDigits

  function showDigits() {
    const digits = Array.from({length}, () => Math.floor(Math.random() * 10)).join('')
    main.innerHTML = `<article class="target">${digits}</article>`
    setTimeout(() => ask(digits), displayMs)
  }

  function ask(digits) {
    page('Sequence ' + (trials.length + 1) + ' of 2', `
      <form><label>Enter all ${length} digits in order. Guess if unsure.<br>
      <input inputmode="numeric" pattern="[0-9]{${length}}" maxlength="${length}" autocomplete="off" required></label>
      <br><button>Check</button></form>`)
    main.querySelector('input').focus()
    main.querySelector('form').onsubmit = event => {
      event.preventDefault()
      const answer = main.querySelector('input').value
      const correct = answer === digits
      trials.push({digits, answer, correct})
      page(correct ? 'Correct' : 'Not quite', `<p>Sequence <b>${digits}</b> · Your answer <b>${answer}</b></p>
        <button>${trials.length === 1 ? 'Next sequence' : 'Continue'}</button>`)
      main.querySelector('button').onclick = () => {
        if (trials.length === 1) showDigits()
        else done({title, length, displayMs, trials, correct: trials.filter(t => t.correct).length})
      }
    }
  }
}

  async function finish(result, message) {
    main.textContent = 'Saving…'
    try {
      await jatos.submitResultData(result)
      document.querySelector('[title="Stop and discard this run"]')?.remove()
      await jatos.endStudyWithoutRedirect(true)
      page('Thank you!', message)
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
    } catch { error() }
  }
