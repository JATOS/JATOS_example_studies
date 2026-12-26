// Define study
const study = lab.util.fromObject({
  "title": "root",
  "type": "lab.flow.Sequence",
  "parameters": {},
  "metadata": {
    "title": "Digit Span",
    "description": "",
    "repository": "",
    "contributors": ""
  },
  "messageHandlers": {
    "before:prepare": function anonymous(
) {
// Change these defaults here or override them in JATOS Study JSON Input.
const defaults = {minLength: 3, maxLength: 5, repetitions: 2, digitMs: 750, gapMs: 250}
const config = {...defaults, ...window.spanInput}
const check = (key, min, max) => {
  if (!Number.isInteger(config[key]) || config[key] < min || config[key] > max) {
    throw Error(key + ' must be a whole number from ' + min + ' to ' + max)
  }
}
check('minLength', 2, 9)
check('maxLength', config.minLength, 9)
check('repetitions', 1, 5)
check('digitMs', 100, 3000)
check('gapMs', 50, 2000)
window.spanTask = {config, trials: [], interruptions: []}
}
  },
  "files": {},
  "responses": {},
  "content": [
    {
      "title": "Instructions",
      "type": "lab.html.Screen",
      "files": {},
      "parameters": {},
      "messageHandlers": {},
      "responses": {
        "click button": "continue"
      },
      "content": "\u003Carticle\u003E\n\u003Csmall\u003ESHORT-TERM MEMORY\u003C\u002Fsmall\u003E\n\u003Ch1\u003EDigit Span\u003C\u002Fh1\u003E\n\u003Cp\u003EWatch the digits appear one at a time. When the box appears, type them from memory and press \u003Ckbd\u003EEnter\u003C\u002Fkbd\u003E.\u003C\u002Fp\u003E\n\u003Cp\u003EFor example, if you see \u003Cstrong\u003E4, 7, 2\u003C\u002Fstrong\u003E in that order\u003C\u002Fp\u003E\n\u003Cdiv class=\"examples\"\u003E\u003Cdiv\u003EForward · same order\u003Cspan\u003E472\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv\u003EBackward · reverse order\u003Cspan\u003E274\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\n\u003Cp\u003EStart with forward recall. You’ll get a practice round before each direction. Please don’t write the digits down.\u003C\u002Fp\u003E\n\u003Cbutton\u003EStart forward practice\u003C\u002Fbutton\u003E\u003C\u002Farticle\u003E"
    },
    {
      "title": "Forward and backward lists",
      "type": "lab.flow.Loop",
      "files": {},
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
const {minLength, maxLength, repetitions} = spanTask.config
const lists = []
for (const {direction} of this.options.templateParameters) {
  // Sample without replacement so each digit appears at most once per list.
  const addList = (phase, length, first) => {
    const digits = this.random.shuffle('123456789'.split('')).slice(0, length).join('')
    lists.push({direction, phase, digits, first, trialIndex: lists.length})
  }
  addList('practice', minLength, true)
  for (let length = minLength; length <= maxLength; length++) {
    for (let i = 0; i < repetitions; i++) {
      addList('main', length, length === minLength && i === 0)
    }
  }
}
this.options.templateParameters = lists
}
      },
      "responses": {},
      "sample": {
        "mode": "sequential"
      },
      "templateParameters": [
        {
          "direction": "Forward"
        },
        {
          "direction": "Backward"
        }
      ],
      "shuffleGroups": [],
      "template": {
        "title": "One trial",
        "type": "lab.flow.Sequence",
        "files": {},
        "parameters": {},
        "messageHandlers": {},
        "responses": {},
        "content": [
          {
            "title": "Explain the next block",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.skip = !this.parameters.first || this.parameters.trialIndex === 0
}
            },
            "responses": {
              "click button": "continue"
            },
            "content": "\u003Carticle\u003E\u003Ch1\u003E${this.parameters.direction} recall\u003C\u002Fh1\u003E\u003Cp\u003E${this.parameters.phase === \"practice\" ? \"Now reverse the order. For 4, 7, 2 type 274. Try one practice list.\" : \"Practice complete. The lists may get longer. There is no more feedback in this block.\"}\u003C\u002Fp\u003E\u003Cp\u003EType the digits in ${this.parameters.direction === \"Forward\" ? \"the same\" : \"reverse\"} order.\u003C\u002Fp\u003E\u003Cbutton\u003EStart ${this.parameters.phase === \"practice\" ? \"practice\" : \"block\"}\u003C\u002Fbutton\u003E\u003C\u002Farticle\u003E"
          },
          {
            "title": "Direction cue",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "run": function anonymous(
) {
spanTask.current = this.parameters.trialIndex
spanTask.interrupted = document.hidden || !document.hasFocus()
}
            },
            "responses": {},
            "content": "\u003Ch1 class=\"center\"\u003E${this.parameters.direction}\u003C\u002Fh1\u003E",
            "timeout": 900
          },
          {
            "title": "Present one digit at a time",
            "type": "lab.flow.Loop",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.templateParameters = this.parameters.digits.split('').map(digit => ({digit}))
}
            },
            "responses": {},
            "sample": {
              "mode": "sequential"
            },
            "templateParameters": [
              {
                "digit": "1"
              }
            ],
            "shuffleGroups": [],
            "template": {
              "title": "Digit and gap",
              "type": "lab.flow.Sequence",
              "files": {},
              "parameters": {},
              "messageHandlers": {},
              "responses": {},
              "content": [
                {
                  "title": "Digit",
                  "type": "lab.html.Screen",
                  "files": {},
                  "parameters": {},
                  "messageHandlers": {
                    "before:prepare": function anonymous(
) {
this.options.timeout = spanTask.config.digitMs
}
                  },
                  "responses": {},
                  "content": "\u003Cdiv class=\"digit\"\u003E${this.parameters.digit}\u003C\u002Fdiv\u003E"
                },
                {
                  "title": "Blank interval",
                  "type": "lab.html.Screen",
                  "files": {},
                  "parameters": {},
                  "messageHandlers": {
                    "before:prepare": function anonymous(
) {
this.options.timeout = spanTask.config.gapMs
}
                  },
                  "responses": {},
                  "content": "\u003Cdiv\u003E\u003C\u002Fdiv\u003E"
                }
              ]
            }
          },
          {
            "title": "Type the sequence",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "run": function anonymous(
) {
const input = document.querySelector('input[aria-label="Your answer"]')
spanTask.answer = ''
input.oninput = () => {
  input.value = input.value.replace(/[^0-9]/g, '')
  spanTask.answer = input.value
}
input.onkeydown = event => {
  if (event.key === 'Enter' && !event.repeat) input.nextElementSibling.click()
}
input.focus()
},
              "end": function anonymous(
) {
const {phase, direction, digits, trialIndex} = this.parameters
const expected = direction === 'Forward' ? digits : digits.split('').reverse().join('')
spanTask.trials.push({
  phase, direction, trialIndex, length: digits.length, digits, expected,
  response: spanTask.answer, correct: spanTask.answer === expected,
  recallMs: this.data.duration, interrupted: spanTask.interrupted
})
spanTask.current = null
}
            },
            "responses": {
              "click button": "continue"
            },
            "content": "\u003Csection class=\"center\"\u003E\u003Ch1\u003E${this.parameters.direction} recall\u003C\u002Fh1\u003E\u003Cp\u003EType the digits in ${this.parameters.direction === \"Forward\" ? \"the same\" : \"reverse\"} order.\u003C\u002Fp\u003E\u003Cinput aria-label=\"Your answer\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"${this.parameters.digits.length}\"\u003E\u003Cbutton\u003ESubmit answer\u003C\u002Fbutton\u003E\u003Cp class=\"note\"\u003EPress Enter to submit. Leave blank to skip.\u003C\u002Fp\u003E\u003C\u002Fsection\u003E"
          },
          {
            "title": "Practice feedback",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.skip = this.parameters.phase !== 'practice'
},
              "before:run": function anonymous(
) {
const last = spanTask.trials.at(-1)
const title = last.correct ? 'Correct' : 'Expected answer: ' + last.expected
this.options.content = '<section class="center"><h1>' + title + '</h1><p>Your answer: ' + (last.response || 'Skipped') + '</p><button>Continue</button></section>'
}
            },
            "responses": {
              "click button": "continue"
            },
            "content": "\u003Cdiv\u003E\u003C\u002Fdiv\u003E"
          }
        ]
      }
    }
  ]
})

