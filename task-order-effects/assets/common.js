const main = document.querySelector('main')
const sessionError = () => main.textContent = 'Could not confirm the save or transition. Please contact the researcher.'

function start(component) {
  if (!window.jatos?.onLoad) {
    main.textContent = 'Could not load jatos.slim.min.js. This study requires JATOS 4.0 or later. Check your version and connection.'
  } else jatos.onLoad(() => {
    jatos.addAbortButton({text: 'Withdraw', tooltip: 'Stop and discard this run', confirmText: 'Stop and discard this run?', style: 'color:#172e4b;font-size:16px'})
    component()
  })
}
