// Define study
const study = lab.util.fromObject({
  "title": "root",
  "type": "lab.flow.Sequence",
  "parameters": {},
  "metadata": {
    "title": "Eriksen Flanker",
    "description": "",
    "repository": "",
    "contributors": ""
  },
  "messageHandlers": {
    "before:prepare": function anonymous(
) {
// The same defaults run in Builder preview and JATOS.
const input = window.flankerInput === undefined ? {} : window.flankerInput
const defaults = {
  profile: 'demo', practiceTrials: 8, experimentalTrials: 32, blocks: 1,
  fixationDuration: 350, responseTimeout: 1500, interTrialInterval: 300,
  practiceFeedbackDuration: 600, leftKey: 'ArrowLeft', rightKey: 'ArrowRight'
}
if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Use a JSON object.')
for (const name of Object.keys(input)) {
  if (!Object.hasOwn(defaults, name)) throw Error('Unknown setting: ' + name)
}
const research = input.profile === 'research' ? {experimentalTrials: 128, blocks: 4} : {}
const config = {...defaults, ...research, ...input}
if (!['demo','research'].includes(config.profile)) throw Error('Choose demo or research.')
function integer(name, min, max) {
  const value = config[name]
  if (!Number.isInteger(value) || value < min || value > max) {
    throw Error(name + ' must be a whole number from ' + min + ' to ' + max + '.')
  }
}
integer('practiceTrials', 4, 80)
integer('experimentalTrials', 4, 400)
integer('blocks', 1, 10)
for (const name of ['fixationDuration','responseTimeout','interTrialInterval','practiceFeedbackDuration']) {
  integer(name, 1, 10000)
}
if (config.practiceTrials % 4 || config.experimentalTrials % (4 * config.blocks)) {
  throw Error('Use a multiple of four trials for practice and for each main block.')
}
for (const key of [config.leftKey, config.rightKey]) {
  if (typeof key !== 'string' || !/^(ArrowLeft|ArrowRight|[a-z])$/.test(key)) {
    throw Error('Choose ArrowLeft, ArrowRight or a lowercase letter.')
  }
}
if (config.leftKey === config.rightKey) throw Error('Choose two different keys.')
window.flanker = {config, trials: [], interruptions: []}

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
      "content": "\u003Carticle\u003E\n\u003Csmall\u003ESELECTIVE ATTENTION\u003C\u002Fsmall\u003E\n\u003Ch1\u003EEriksen Flanker Task\u003C\u002Fh1\u003E\n\u003Cp\u003ELook at the \u003Cstrong\u003Emiddle arrow\u003C\u002Fstrong\u003E in each row of five. Press the key for its direction. Ignore the four surrounding arrows.\u003C\u002Fp\u003E\n\u003Cdiv class=\"examples\"\u003E\n\u003Cdiv\u003E\u003Cspan\u003E→→\u003Cb\u003E→\u003C\u002Fb\u003E→→\u003C\u002Fspan\u003EPress \u003Ckbd\u003E${flanker.config.rightKey}\u003C\u002Fkbd\u003E\u003C\u002Fdiv\u003E\n\u003Cdiv\u003E\u003Cspan\u003E→→\u003Cb\u003E←\u003C\u002Fb\u003E→→\u003C\u002Fspan\u003EPress \u003Ckbd\u003E${flanker.config.leftKey}\u003C\u002Fkbd\u003E\u003C\u002Fdiv\u003E\n\u003C\u002Fdiv\u003E\n\u003Cp\u003EAfter each +, respond as quickly and accurately as you can. The middle arrow will no longer be highlighted. Release the key between trials.\u003C\u002Fp\u003E\n\u003Cp\u003EYou have ${flanker.config.responseTimeout \u002F 1000} seconds per row.\u003C\u002Fp\u003E\n\u003Cp class=\"note\"\u003E${flanker.config.practiceTrials} practice trials with feedback · ${flanker.config.experimentalTrials} main trials without feedback\u003C\u002Fp\u003E\n\u003Cbutton\u003EStart practice\u003C\u002Fbutton\u003E\u003C\u002Farticle\u003E"
    },
    {
      "title": "Balanced arrow combinations",
      "type": "lab.flow.Loop",
      "files": {},
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
// Repeat all four combinations equally and shuffle each block independently.
const config = flanker.config
const combinations = this.options.templateParameters
const order = []
const addBlock = (phase, blockIndex, count) => {
  const rows = []
  for (let i = 0; i < count; i++) rows.push(combinations[i % 4])
  for (const [position, row] of this.random.shuffle(rows).entries()) {
    order.push({...row, phase, blockIndex, position, trialIndex: order.length})
  }
}
addBlock('practice', 0, config.practiceTrials)
for (let block = 0; block < config.blocks; block++) {
  addBlock('main', block, config.experimentalTrials / config.blocks)
}
this.options.templateParameters = order

}
      },
      "responses": {},
      "sample": {
        "mode": "sequential"
      },
      "templateParameters": [
        {
          "arrows": "←←←←←",
          "target": "left",
          "condition": "congruent"
        },
        {
          "arrows": "→→→→→",
          "target": "right",
          "condition": "congruent"
        },
        {
          "arrows": "→→←→→",
          "target": "left",
          "condition": "incongruent"
        },
        {
          "arrows": "←←→←←",
          "target": "right",
          "condition": "incongruent"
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
            "title": "Start a main block",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.skip = this.parameters.phase !== 'main' || this.parameters.position !== 0
}
            },
            "responses": {
              "click button": "continue"
            },
            "content": "\u003Carticle\u003E\u003Ch1\u003E${this.parameters.blockIndex === 0 ? 'Practice complete' : 'Take a break'}\u003C\u002Fh1\u003E\n\u003Cp\u003EBlock ${this.parameters.blockIndex + 1} of ${flanker.config.blocks}. Respond to the middle arrow. There is no feedback in this block.\u003C\u002Fp\u003E\n\u003Cp\u003ELeft target \u003Ckbd\u003E${flanker.config.leftKey}\u003C\u002Fkbd\u003E &nbsp; Right target \u003Ckbd\u003E${flanker.config.rightKey}\u003C\u002Fkbd\u003E\u003C\u002Fp\u003E\u003Cbutton\u003EStart block\u003C\u002Fbutton\u003E\u003C\u002Farticle\u003E"
          },
          {
            "title": "Fixation",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.timeout = flanker.config.fixationDuration
},
              "run": function anonymous(
) {
flanker.current = this.parameters.trialIndex
flanker.interrupted = document.hidden || !document.hasFocus()
}
            },
            "responses": {},
            "content": "\u003Cdiv class=\"fixation\"\u003E+\u003C\u002Fdiv\u003E"
          },
          {
            "title": "Respond to the middle arrow",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
const config = flanker.config
this.options.timeout = config.responseTimeout
this.options.responses = {
  ['keydown(' + config.leftKey + ')']: config.leftKey,
  ['keydown(' + config.rightKey + ')']: config.rightKey
}
},
              "end": function anonymous(
) {
const row = this.parameters
const expected = row.target === 'left' ? flanker.config.leftKey : flanker.config.rightKey
const response = this.data.response ?? null
flanker.trials.push({
  phase: row.phase, trialIndex: row.trialIndex, blockIndex: row.blockIndex,
  condition: row.condition, arrows: row.arrows, target: row.target,
  expectedResponse: expected, response, correct: response === expected,
  timedOut: response === null, rtMs: response === null ? null : this.data.duration,
  interrupted: flanker.interrupted
})
flanker.current = null
}
            },
            "responses": {},
            "content": "\u003Cdiv class=\"arrows\"\u003E${this.parameters.arrows}\u003C\u002Fdiv\u003E"
          },
          {
            "title": "Practice feedback",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.timeout = flanker.config.practiceFeedbackDuration
this.options.skip = this.parameters.phase !== 'practice'
},
              "before:run": function anonymous(
) {
const trial = flanker.trials.at(-1)
const error = trial.timedOut ? 'Too slow' : 'Incorrect'
this.options.content = trial.correct ? 'Correct' : error + ' · Correct key: ' + trial.expectedResponse
}
            },
            "responses": {},
            "content": "Feedback"
          },
          {
            "title": "Blank interval",
            "type": "lab.html.Screen",
            "files": {},
            "parameters": {},
            "messageHandlers": {
              "before:prepare": function anonymous(
) {
this.options.timeout = flanker.config.interTrialInterval
}
            },
            "responses": {},
            "content": "\u003Cdiv\u003E\u003C\u002Fdiv\u003E"
          }
        ]
      }
    }
  ]
})

