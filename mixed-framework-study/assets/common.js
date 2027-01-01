const words = ['river', 'chair', 'lemon', 'drum', 'cloud', 'horse', 'spoon', 'garden']
const main = document.querySelector('main')

function page(title, content) {
  main.innerHTML = `<article><small>WORD MEMORY</small><h1>${title}</h1>${content}</article>`
}

function error() {
  main.textContent = 'Could not save or continue. Please contact the researcher.'
}

async function next(result) {
  main.textContent = 'Saving…'
  try {
    await jatos.submitResultData(result)
    jatos.startNextComponent(null, error)
  } catch { error() }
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
