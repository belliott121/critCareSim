# Case Schema

A case is versioned, serializable data with this shape:

```js
{
  id: "massive-pe-rv-failure",
  version: 1,
  title: "Massive Pulmonary Embolism",
  summary: "...",
  historyAndPhysical: {
    chiefComplaint, historyOfPresentIllness, pastMedicalHistory: [],
    medications: [], allergies, socialHistory,
    physicalExamination: [{ system, findings }]
  },
  initialState: { demographics: {}, hemodynamics: {}, respiratory: {}, therapies: [] },
  actions: [{
    id, name, category, timeCostMinutes, effects: [],
    result: { title, text, src?, imageAlt?, imageLabel? }
  }],
  rules: [{ id, conditions: { all: [] }, effects: [], events: [], teachingTrigger, scoreChanges: [] }],
  timeRules: [{ id, triggerAtMinute, conditions, effects, events }],
  teachingTopics: [{ id, title, discussionPrompt, explanation, physiology, evidence: [] }]
}
```

Every action, rule, and teaching topic ID is unique. Rule effect paths must already exist in `initialState` unless an author deliberately targets extensible collections such as `therapies`. Completed sessions must retain both case ID and exact version.

`result.text` is the authored report and is always displayed immediately when no media is supplied. An optional `result.src` may point to local or remote study media. When media is present, the image is shown first and the learner explicitly reveals the report. Authors should also provide meaningful `imageAlt`; `imageLabel` is optional.
