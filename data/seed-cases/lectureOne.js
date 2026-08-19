const effect = (path, operation, value) => ({ path, operation, value });
const condition = (path, operator, value) => ({ path, operator, value });

// Lecture 1 — Acute Respiratory Failure, ARDS & Mechanical Ventilation
// Evidence reviewed through 2026-08-19.
//
// Design notes:
// - Built to mirror the same action/rule/teachingTopic schema as the supplied example case.
// - The case deliberately contains many neutral, low-value, and harmful actions.
// - Most bad choices produce physiologic consequences rather than explicit "wrong answer" messages.
// - Time-dependent rules create deterioration if learners delay definitive management.
// - Some actions are intentionally useful in one phase and harmful or low-value in another.
// - The case can end in death after major delays or compounded physiologic errors; there is no ACLS branch.
// - Static image paths below are placeholders for assets your app can render. Replace them with your final files.

export const acuteRespiratoryFailureArdsCase = {
  id: "acute-respiratory-failure-ards-mechanical-ventilation",
  version: 1,
  title: "The Pneumonia Patient Who Keeps Getting Worse",
  subtitle: "Acute hypoxemic respiratory failure → ARDS → ventilator complications → liberation",
  difficulty: "Resident Core + Fellow-Level Bonus",
  estimatedMinutes: 45,
  summary:
    "A 66-year-old woman with severe community-acquired pneumonia progresses from acute hypoxemic respiratory failure to severe ARDS, develops a ventilator emergency, and ultimately reaches an extubation decision.",

  historyAndPhysical: {
    chiefComplaint: "Progressive shortness of breath, fever, and productive cough.",
    historyOfPresentIllness:
      "Maria R. is a 66-year-old woman with obesity, hypertension, and type 2 diabetes who presents after three days of fever, productive cough, myalgias, and progressive dyspnea. During the last 12 hours she has become markedly more short of breath. EMS found her hypoxemic and placed her on a nonrebreather. Ceftriaxone and azithromycin were administered shortly before the simulation begins. She has no known COPD, systolic heart failure, or home oxygen requirement.",
    pastMedicalHistory: ["Hypertension", "Type 2 diabetes mellitus", "Obesity"],
    medications: ["Losartan", "Metformin"],
    allergies: "No known drug allergies.",
    socialHistory:
      "Lives independently with her spouse. Former light smoker who quit more than 20 years ago. No illicit drug use. Independent in all activities of daily living at baseline.",
    physicalExamination: [
      {
        system: "General",
        findings:
          "Acutely ill, anxious, diaphoretic, and speaking only two to three words at a time. Marked accessory-muscle use.",
      },
      {
        system: "Cardiovascular",
        findings:
          "Tachycardic and regular. No obvious murmur. Extremities are warm; capillary refill is approximately 3 seconds. No jugular venous distention.",
      },
      {
        system: "Pulmonary",
        findings:
          "Severe tachypnea. Diffuse coarse crackles with bronchial breath sounds at the right base. No prominent wheezing.",
      },
      {
        system: "Extremities",
        findings: "No asymmetric edema or calf tenderness.",
      },
      {
        system: "Neurologic",
        findings: "Alert and oriented but anxious and increasingly fatigued. No focal deficit.",
      },
    ],
  },

  initialState: {
    demographics: {
      name: "Maria R.",
      age: 66,
      sex: "female",
      heightCm: 165,
      weightKg: 105,
      predictedBodyWeightKg: 57,
    },
    neurologic: { mentalStatus: "anxious, alert", gcs: 15 },
    hemodynamics: {
      hr: 118,
      sbp: 94,
      dbp: 58,
      map: 70,
      cvp: 7,
      preload: "borderline",
      svr: "low_normal",
      lvFunction: "normal",
      rvFunction: "normal",
      pvr: "mildly_elevated",
    },
    respiratory: {
      rr: 38,
      spo2: 82,
      oxygenDevice: "nonrebreather",
      fio2: 0.8,
      intubated: false,
      compliance: 32,
      resistance: 10,
      autoPeep: 0,
      workOfBreathing: "severe",
    },
    ventilator: {
      active: false,
      mode: null,
      tidalVolume: null,
      respiratoryRate: null,
      fio2: null,
      peep: null,
      inspiratoryFlow: null,
      peakPressure: null,
      plateauPressure: null,
      drivingPressure: null,
      autoPeep: null,
      minuteVentilation: null,
    },
    renal: { urineOutputMlHr: 30, creatinine: 1.1 },
    metabolic: {
      lactate: 3.2,
      ph: 7.44,
      paco2: 30,
      pao2: 52,
      bicarbonate: 20,
    },
    diseaseStates: ["severe_cap", "acute_hypoxemic_respiratory_failure"],
    therapies: ["ceftriaxone", "azithromycin"],
    findings: [],
    clinical: {
      phase: "initial_support",
      cumulativeFluidMl: 0,
      cumulativeBalanceMl: 0,
      onVasopressors: false,
      preoxygenationOptimized: false,
      hfncUsed: false,
      nivUsed: false,
      respiratorySupportFailureRecognized: false,
      intubationCollapse: false,
      ventilatorConfirmed: false,
      vtGraded: false,
      modeGraded: false,
      rrGraded: false,
      peepGraded: false,
      fio2Graded: false,
      pfAnswer: null,
      pfAnswered: false,
      pfRatio: null,
      ardsRecognized: false,
      ardsSeverity: "none",
      proned: false,
      steroidsGiven: false,
      nmbaGiven: false,
      conservativeFluidStrategy: false,
      ecmoConsulted: false,
      mucusPlug: false,
      mucusPlugResolved: false,
      iatrogenicPneumothorax: false,
      flowStarvation: false,
      flowStarvationResolved: false,
      sbtPassed: false,
      sbtMethod: null,
      airwayReadinessAssessed: false,
      extubationReady: false,
      extubated: false,
      extubationFailureRisk: false,
      reintubated: false,
      postExtubationSupport: null,
      deathCause: null,
    },
    elapsedMinutes: 0,
    status: "critical",
  },

  actions: [
    // -------------------------------------------------------------------------
    // PHASE 1 — INITIAL EVALUATION / DIAGNOSTIC OPTIONS
    // -------------------------------------------------------------------------
    {
      id: "abg",
      name: "Arterial blood gas",
      shortName: "ABG",
      category: "tests",
      timeCostMinutes: 3,
      eventMessage: "An arterial blood gas is obtained.",
      effects: [effect("findings", "append", "abg_obtained")],
      result: {
        title: "Arterial blood gas",
        text: "Current gas values are displayed in the patient state. Interpret the PaCO₂ in the context of respiratory effort and trajectory, not in isolation.",
      },
    },
    {
      id: "portable_cxr",
      name: "Portable chest radiograph",
      shortName: "Portable CXR",
      category: "tests",
      timeCostMinutes: 5,
      eventMessage: "Portable chest radiograph obtained at the bedside.",
      effects: [effect("findings", "append", "bilateral_multifocal_opacities")],
      result: {
        title: "Chest radiograph",
        text: "Multifocal bilateral patchy and confluent airspace opacities, greatest in the right lower lobe. No large pleural effusion or pneumothorax.",
        src: "https://prod-images-static.radiopaedia.org/images/4195/214f010339ab97f06078f427597ef3a6734efc01b098d12d07fe2c1a62a041b0_big_gallery.jpeg",
        imageAlt: "Portable chest radiograph showing bilateral multifocal airspace opacities",
        imageLabel: "PORTABLE AP CHEST",
      },
    },
    {
      id: "lung_cardiac_pocus",
      name: "Focused lung + cardiac POCUS",
      shortName: "Lung + cardiac POCUS",
      category: "pocus",
      timeCostMinutes: 3,
      eventMessage: "Bedside ultrasound shows bilateral loss of aeration without a primary cardiogenic pattern.",
      effects: [
        effect("findings", "append", "pocus_bilateral_blines_consolidation"),
        effect("findings", "append", "pocus_normal_lv"),
      ],
      scoreChanges: [{ value: 3, reason: "Used bedside ultrasound to characterize acute hypoxemic respiratory failure" }],
      result: {
        title: "Lung + cardiac POCUS",
        text: "Lungs: bilateral patchy B-lines with posterior consolidations and preserved lung sliding. Heart: grossly normal LV systolic function, no major RV dilation, no large pericardial effusion. IVC is not plethoric.",
        src: "/pocus/pneumonia-ards-lung-ultrasound.svg",
        imageAlt: "Lung ultrasound with B-lines and posterior consolidation",
        imageLabel: "LUNG ULTRASOUND · POSTEROLATERAL",
      },
    },
    {
      id: "cbc_cmp",
      name: "CBC + CMP",
      category: "tests",
      timeCostMinutes: 4,
      eventMessage: "Basic laboratory testing returns.",
      effects: [effect("findings", "append", "basic_labs_obtained")],
      result: {
        title: "CBC + CMP",
        text: "WBC 18.9 K/µL with neutrophilic predominance; hemoglobin 12.7 g/dL; platelets 244 K/µL; sodium 135 mmol/L; potassium 4.4 mmol/L; bicarbonate 20 mmol/L; creatinine 1.1 mg/dL.",
      },
    },
    {
      id: "lactate",
      name: "Serum lactate",
      category: "tests",
      timeCostMinutes: 2,
      eventMessage: "Lactate returns at 3.2 mmol/L.",
      effects: [effect("findings", "append", "lactate_3_2")],
      result: { title: "Lactate", text: "3.2 mmol/L." },
    },
    {
      id: "cultures",
      name: "Blood + respiratory cultures",
      category: "tests",
      timeCostMinutes: 4,
      eventMessage: "Blood and respiratory cultures are collected without delaying ongoing respiratory support.",
      effects: [effect("findings", "append", "cultures_collected")],
      result: { title: "Cultures", text: "Cultures are pending." },
    },
    {
      id: "viral_panel",
      name: "Influenza/COVID respiratory PCR",
      category: "tests",
      timeCostMinutes: 3,
      eventMessage: "Respiratory viral PCR is sent.",
      effects: [effect("findings", "append", "viral_panel_sent")],
      result: { title: "Respiratory PCR", text: "Influenza A/B and SARS-CoV-2 are negative." },
    },
    {
      id: "troponin",
      name: "High-sensitivity troponin",
      category: "tests",
      timeCostMinutes: 3,
      eventMessage: "Troponin is mildly elevated in the setting of critical illness.",
      effects: [effect("findings", "append", "mild_troponin_elevation")],
      result: { title: "Troponin", text: "High-sensitivity troponin 41 ng/L without ischemic ECG changes." },
    },
    {
      id: "bnp",
      name: "BNP",
      category: "tests",
      timeCostMinutes: 3,
      eventMessage: "BNP returns mildly elevated and does not establish the cause of pulmonary opacities.",
      effects: [effect("findings", "append", "bnP_mildly_elevated")],
      result: { title: "BNP", text: "BNP 186 pg/mL." },
    },
    {
      id: "procalcitonin",
      name: "Procalcitonin",
      category: "tests",
      timeCostMinutes: 4,
      eventMessage: "Procalcitonin is elevated.",
      effects: [effect("findings", "append", "procalcitonin_elevated")],
      result: { title: "Procalcitonin", text: "Procalcitonin 3.1 ng/mL." },
    },
    {
      id: "d_dimer",
      name: "D-dimer",
      category: "tests",
      timeCostMinutes: 3,
      eventMessage: "D-dimer is elevated, as is common in severe infection and critical illness.",
      effects: [effect("findings", "append", "d_dimer_elevated")],
      result: { title: "D-dimer", text: "D-dimer 2.9 µg/mL FEU." },
    },
    {
      id: "formal_echo",
      name: "Order formal transthoracic echocardiogram",
      shortName: "Formal echo",
      category: "tests",
      timeCostMinutes: 10,
      eventMessage: "A formal echocardiogram is requested; bedside management continues while it is pending.",
      effects: [effect("findings", "append", "formal_echo_ordered")],
      result: {
        title: "Formal echocardiogram",
        text: "Later study: LVEF 60–65%, no major valvular lesion, no significant RV dysfunction, no pericardial effusion.",
      },
    },
    {
      id: "cta_chest",
      name: "Transport for CT pulmonary angiography",
      shortName: "CTA chest",
      category: "tests",
      timeCostMinutes: 25,
      eventMessage: "The patient is transported for CTA while still requiring very high oxygen support.",
      effects: [effect("findings", "append", "cta_delay")],
      scoreChanges: [{ value: -6, reason: "Transported an unstable patient for low-priority CT imaging during progressive respiratory failure" }],
      result: {
        title: "CTA chest",
        text: "No pulmonary embolus. Dense multifocal bilateral pneumonia with diffuse dependent and nondependent ground-glass and consolidative opacities.",
      },
    },

    // -------------------------------------------------------------------------
    // PHASE 1 — RESPIRATORY SUPPORT OPTIONS
    // -------------------------------------------------------------------------
    {
      id: "continue_nrb",
      name: "Continue nonrebreather and reassess",
      shortName: "Continue NRB",
      category: "respiratory",
      timeCostMinutes: 5,
      eventMessage: "The nonrebreather is continued; work of breathing remains severe.",
      effects: [
        effect("respiratory.spo2", "add", 1),
        effect("respiratory.rr", "add", 1),
      ],
    },
    {
      id: "hfnc_40_60",
      name: "Start HFNC 40 L/min at FiO₂ 0.60",
      shortName: "HFNC 40 L / 60%",
      category: "respiratory",
      timeCostMinutes: 2,
      eventMessage: "HFNC is started, but the initial flow and FiO₂ are inadequate for the severity of hypoxemia.",
      effects: [
        effect("respiratory.oxygenDevice", "set", "high-flow nasal cannula"),
        effect("respiratory.fio2", "set", 0.6),
        effect("respiratory.spo2", "set", 87),
        effect("respiratory.rr", "set", 37),
        effect("clinical.hfncUsed", "set", true),
        effect("therapies", "append", "hfnc"),
      ],
      scoreChanges: [{ value: 2, reason: "Selected HFNC but under-supported the initial severe hypoxemia" }],
    },
    {
      id: "hfnc_60_100",
      name: "Start HFNC 60 L/min at FiO₂ 1.0",
      shortName: "HFNC 60 L / 100%",
      category: "respiratory",
      timeCostMinutes: 2,
      eventMessage: "HFNC improves oxygen saturation, but substantial tachypnea and work of breathing persist.",
      effects: [
        effect("respiratory.oxygenDevice", "set", "high-flow nasal cannula"),
        effect("respiratory.fio2", "set", 1),
        effect("respiratory.spo2", "set", 92),
        effect("respiratory.rr", "set", 34),
        effect("respiratory.workOfBreathing", "set", "severe"),
        effect("metabolic.ph", "set", 7.45),
        effect("metabolic.paco2", "set", 31),
        effect("metabolic.pao2", "set", 64),
        effect("metabolic.bicarbonate", "set", 21),
        effect("clinical.hfncUsed", "set", true),
        effect("therapies", "append", "hfnc"),
      ],
      scoreChanges: [{ value: 8, reason: "Appropriate first-line noninvasive support for severe acute hypoxemic respiratory failure" }],
    },
    {
      id: "cpap",
      name: "Start CPAP 10 cm H₂O",
      shortName: "CPAP",
      category: "respiratory",
      timeCostMinutes: 2,
      eventMessage: "CPAP improves oxygenation, but the patient remains markedly tachypneic with sustained respiratory effort.",
      effects: [
        effect("respiratory.oxygenDevice", "set", "CPAP"),
        effect("respiratory.fio2", "set", 0.9),
        effect("respiratory.spo2", "set", 93),
        effect("respiratory.rr", "set", 36),
        effect("clinical.nivUsed", "set", true),
        effect("therapies", "append", "cpap"),
      ],
      scoreChanges: [{ value: 2, reason: "Reasonable noninvasive trial but requires very close reassessment in de novo hypoxemic respiratory failure" }],
    },
    {
      id: "bipap",
      name: "Start BiPAP 14/8 cm H₂O",
      shortName: "BiPAP",
      category: "respiratory",
      timeCostMinutes: 2,
      eventMessage: "BiPAP improves SpO₂, but the patient remains very tachypneic with large spontaneous tidal volumes.",
      effects: [
        effect("respiratory.oxygenDevice", "set", "BiPAP"),
        effect("respiratory.fio2", "set", 0.9),
        effect("respiratory.spo2", "set", 94),
        effect("respiratory.rr", "set", 36),
        effect("clinical.nivUsed", "set", true),
        effect("therapies", "append", "bipap"),
        effect("findings", "append", "niv_large_tidal_volumes"),
      ],
      scoreChanges: [{ value: 2, reason: "Defensible NIV trial, but de novo hypoxemic failure still requires close monitoring for failure" }],
      result: {
        title: "NIV observation",
        text: "SpO₂ 94%; RR 36/min. Exhaled tidal volumes frequently measure 750–900 mL, and accessory-muscle use remains prominent.",
      },
    },
    {
      id: "awake_prone",
      name: "Trial awake prone positioning",
      shortName: "Awake prone",
      category: "respiratory",
      timeCostMinutes: 3,
      eventMessage: "Awake proning transiently improves oxygenation but does not resolve severe respiratory distress.",
      effects: [effect("respiratory.spo2", "add", 2)],
      scoreChanges: [{ value: 1, reason: "Reasonable adjunct but not a substitute for recognizing failing respiratory support" }],
    },
    {
      id: "intubate",
      name: "Perform RSI and intubate",
      shortName: "Intubate",
      category: "respiratory",
      timeCostMinutes: 4,
      eventMessage: "The trachea is intubated and positive-pressure ventilation begins.",
      effects: [
        effect("respiratory.intubated", "set", true),
        effect("respiratory.oxygenDevice", "set", "endotracheal tube"),
        effect("respiratory.spo2", "set", 94),
        effect("respiratory.rr", "set", 20),
        effect("respiratory.workOfBreathing", "set", "controlled"),
        effect("ventilator.active", "set", true),
        effect("ventilator.mode", "set", "AC/VC"),
        effect("ventilator.tidalVolume", "set", 450),
        effect("ventilator.respiratoryRate", "set", 20),
        effect("ventilator.fio2", "set", 1),
        effect("ventilator.peep", "set", 5),
        effect("ventilator.inspiratoryFlow", "set", 60),
        effect("ventilator.peakPressure", "set", 34),
        effect("ventilator.plateauPressure", "set", 30),
        effect("ventilator.drivingPressure", "set", 25),
        effect("ventilator.minuteVentilation", "set", 9),
        effect("clinical.phase", "set", "post_intubation"),
        effect("findings", "append", "intubated"),
      ],
      scoreChanges: [{ value: 5, reason: "Established definitive ventilatory support" }],
    },

    // -------------------------------------------------------------------------
    // PHASE 2 — PREOXYGENATION / HEMODYNAMIC PREPARATION
    // -------------------------------------------------------------------------
    {
      id: "niv_preoxygenation",
      name: "Use NIV for preoxygenation before intubation",
      shortName: "NIV preoxygenation",
      category: "respiratory",
      timeCostMinutes: 2,
      eventMessage: "NIV is applied for preoxygenation while the airway team prepares.",
      effects: [
        effect("clinical.preoxygenationOptimized", "set", true),
        effect("respiratory.spo2", "add", 4),
        effect("therapies", "append", "niv_preoxygenation"),
      ],
      scoreChanges: [{ value: 5, reason: "Used evidence-based advanced preoxygenation before ICU intubation" }],
    },
    {
      id: "hfnc_preoxygenation",
      name: "Continue HFNC during intubation preparation",
      shortName: "HFNC preoxygenation",
      category: "respiratory",
      timeCostMinutes: 1,
      eventMessage: "HFNC is maintained during airway preparation.",
      effects: [
        effect("clinical.preoxygenationOptimized", "set", true),
        effect("therapies", "append", "hfnc_preoxygenation"),
      ],
      scoreChanges: [{ value: 4, reason: "Maintained effective noninvasive oxygen support during intubation preparation" }],
    },
    {
      id: "norepinephrine",
      name: "Start norepinephrine",
      shortName: "Norepinephrine",
      category: "hemodynamics",
      timeCostMinutes: 2,
      eventMessage: "Norepinephrine is started; perfusion pressure improves.",
      effects: [
        effect("therapies", "append", "norepinephrine"),
        effect("clinical.onVasopressors", "set", true),
        effect("hemodynamics.sbp", "add", 16),
        effect("hemodynamics.dbp", "add", 8),
        effect("hemodynamics.map", "add", 10),
        effect("hemodynamics.hr", "subtract", 4),
      ],
      scoreChanges: [{ value: 8, reason: "Supported a tenuous circulation before/around intubation" }],
    },
    {
      id: "stop_norepinephrine",
      name: "Wean off norepinephrine once shock resolves",
      shortName: "Stop norepinephrine",
      category: "hemodynamics",
      timeCostMinutes: 1,
      eventMessage: "Norepinephrine is weaned off after hemodynamics stabilize.",
      effects: [
        effect("clinical.onVasopressors", "set", false),
        effect("hemodynamics.sbp", "set", 112),
        effect("hemodynamics.dbp", "set", 64),
        effect("hemodynamics.map", "set", 80),
      ],
    },
    {
      id: "phenylephrine_push",
      name: "Give a phenylephrine push-dose bolus",
      shortName: "Push-dose phenylephrine",
      category: "hemodynamics",
      timeCostMinutes: 1,
      eventMessage: "Blood pressure rises transiently after a phenylephrine bolus.",
      effects: [
        effect("hemodynamics.sbp", "add", 12),
        effect("hemodynamics.dbp", "add", 7),
        effect("hemodynamics.map", "add", 8),
      ],
      scoreChanges: [{ value: 1, reason: "Temporary hemodynamic bridge rather than sustained shock management" }],
    },
    {
      id: "fluid_500",
      name: "Give 500 mL balanced crystalloid",
      shortName: "500 mL crystalloid",
      category: "hemodynamics",
      timeCostMinutes: 4,
      eventMessage: "A 500 mL crystalloid bolus is infused; blood pressure improves slightly.",
      effects: [
        effect("clinical.cumulativeFluidMl", "add", 500),
        effect("clinical.cumulativeBalanceMl", "add", 500),
        effect("hemodynamics.sbp", "add", 4),
        effect("hemodynamics.dbp", "add", 2),
        effect("hemodynamics.map", "add", 3),
      ],
    },
    {
      id: "fluid_1000",
      name: "Give 1 L balanced crystalloid",
      shortName: "1 L crystalloid",
      category: "hemodynamics",
      timeCostMinutes: 6,
      eventMessage: "One liter of crystalloid is infused. Blood pressure changes only modestly.",
      effects: [
        effect("clinical.cumulativeFluidMl", "add", 1000),
        effect("clinical.cumulativeBalanceMl", "add", 1000),
        effect("hemodynamics.sbp", "add", 4),
        effect("hemodynamics.dbp", "add", 2),
        effect("hemodynamics.map", "add", 3),
      ],
    },
    {
      id: "fluid_2000",
      name: "Give 2 L balanced crystalloid",
      shortName: "2 L crystalloid",
      category: "hemodynamics",
      timeCostMinutes: 10,
      eventMessage: "Two liters of crystalloid are infused. Perfusion pressure improves only slightly while lung water increases.",
      effects: [
        effect("clinical.cumulativeFluidMl", "add", 2000),
        effect("clinical.cumulativeBalanceMl", "add", 2000),
        effect("hemodynamics.sbp", "add", 5),
        effect("hemodynamics.dbp", "add", 2),
        effect("hemodynamics.map", "add", 3),
        effect("respiratory.spo2", "subtract", 2),
        effect("respiratory.compliance", "subtract", 3),
      ],
      scoreChanges: [{ value: -5, reason: "Large empiric fluid load despite severe pulmonary edema physiology and limited pressure response" }],
    },
    {
      id: "arterial_line",
      name: "Place arterial line before intubation",
      shortName: "Arterial line",
      category: "hemodynamics",
      timeCostMinutes: 6,
      eventMessage: "An arterial line is placed while the patient remains critically hypoxemic.",
      effects: [effect("findings", "append", "arterial_line")],
      scoreChanges: [{ value: -1, reason: "Useful monitor, but should not materially delay definitive airway management" }],
    },

    // -------------------------------------------------------------------------
    // PHASE 3 — VENTILATOR MODE / SETTINGS
    // -------------------------------------------------------------------------
    {
      id: "vent_mode_vc",
      name: "Set mode: Volume assist-control",
      shortName: "VC-AC",
      category: "ventilator",
      timeCostMinutes: 1,
      eventMessage: "Ventilator mode set to volume assist-control.",
      effects: [effect("ventilator.mode", "set", "AC/VC")],
    },
    {
        id: "vent_mode_pc",
        name: "Set mode: Pressure assist-control",
        shortName: "PC-AC",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "Ventilator mode set to pressure assist-control. Delivered tidal volume will depend on mechanics and patient effort.",
        effects: [effect("ventilator.mode", "set", "AC/PC")],
      },
      {
        id: "vent_mode_prvc",
        name: "Set mode: PRVC / adaptive pressure-targeted mode",
        shortName: "PRVC",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "An adaptive pressure-targeted mode is selected.",
        effects: [effect("ventilator.mode", "set", "PRVC")],
      },
      {
        id: "vent_mode_simv",
        name: "Set mode: SIMV volume control",
        shortName: "SIMV-VC",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "SIMV volume control is selected.",
        effects: [effect("ventilator.mode", "set", "SIMV/VC")],
      },
      {
        id: "vent_mode_psv",
        name: "Set mode: Pressure support only",
        shortName: "PSV",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "Pressure support is selected in a newly intubated patient with severe respiratory failure.",
        effects: [effect("ventilator.mode", "set", "PSV")],
      },
  
      { id: "vt_300", name: "Set tidal volume: 300 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 300 mL.", effects: [effect("ventilator.tidalVolume", "set", 300)] },
      { id: "vt_340", name: "Set tidal volume: 340 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 340 mL.", effects: [effect("ventilator.tidalVolume", "set", 340)] },
      { id: "vt_400", name: "Set tidal volume: 400 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 400 mL.", effects: [effect("ventilator.tidalVolume", "set", 400)] },
      { id: "vt_450", name: "Set tidal volume: 450 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 450 mL.", effects: [effect("ventilator.tidalVolume", "set", 450)] },
      { id: "vt_550", name: "Set tidal volume: 550 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 550 mL.", effects: [effect("ventilator.tidalVolume", "set", 550)] },
      { id: "vt_650", name: "Set tidal volume: 650 mL", category: "ventilator", timeCostMinutes: 1, eventMessage: "VT set to 650 mL.", effects: [effect("ventilator.tidalVolume", "set", 650)] },
  
      { id: "rr_12", name: "Set ventilator rate: 12/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Set rate 12/min.", effects: [effect("ventilator.respiratoryRate", "set", 12)] },
      { id: "rr_16", name: "Set ventilator rate: 16/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Set rate 16/min.", effects: [effect("ventilator.respiratoryRate", "set", 16)] },
      { id: "rr_20", name: "Set ventilator rate: 20/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Set rate 20/min.", effects: [effect("ventilator.respiratoryRate", "set", 20)] },
      { id: "rr_24", name: "Set ventilator rate: 24/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Set rate 24/min.", effects: [effect("ventilator.respiratoryRate", "set", 24)] },
      { id: "rr_30", name: "Set ventilator rate: 30/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Set rate 30/min.", effects: [effect("ventilator.respiratoryRate", "set", 30)] },
  
      { id: "fio2_100", name: "Set FiO₂: 1.0", category: "ventilator", timeCostMinutes: 1, eventMessage: "FiO₂ set to 1.0.", effects: [effect("ventilator.fio2", "set", 1)] },
      { id: "fio2_80", name: "Set FiO₂: 0.80", category: "ventilator", timeCostMinutes: 1, eventMessage: "FiO₂ set to 0.80.", effects: [effect("ventilator.fio2", "set", 0.8)] },
      { id: "fio2_60", name: "Set FiO₂: 0.60", category: "ventilator", timeCostMinutes: 1, eventMessage: "FiO₂ set to 0.60.", effects: [effect("ventilator.fio2", "set", 0.6)] },
      { id: "fio2_40", name: "Set FiO₂: 0.40", category: "ventilator", timeCostMinutes: 1, eventMessage: "FiO₂ set to 0.40.", effects: [effect("ventilator.fio2", "set", 0.4)] },
  
      { id: "peep_0", name: "Set PEEP: 0 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 0 cm H₂O.", effects: [effect("ventilator.peep", "set", 0)] },
      { id: "peep_5", name: "Set PEEP: 5 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 5 cm H₂O.", effects: [effect("ventilator.peep", "set", 5)] },
      { id: "peep_8", name: "Set PEEP: 8 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 8 cm H₂O.", effects: [effect("ventilator.peep", "set", 8)] },
      { id: "peep_10", name: "Set PEEP: 10 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 10 cm H₂O.", effects: [effect("ventilator.peep", "set", 10)] },
      { id: "peep_12", name: "Set PEEP: 12 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 12 cm H₂O.", effects: [effect("ventilator.peep", "set", 12)] },
      { id: "peep_16", name: "Set PEEP: 16 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 16 cm H₂O.", effects: [effect("ventilator.peep", "set", 16)] },
      { id: "peep_20", name: "Set PEEP: 20 cm H₂O", category: "ventilator", timeCostMinutes: 1, eventMessage: "PEEP set to 20 cm H₂O.", effects: [effect("ventilator.peep", "set", 20)] },
  
      { id: "flow_45", name: "Set inspiratory flow: 45 L/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Inspiratory flow set to 45 L/min.", effects: [effect("ventilator.inspiratoryFlow", "set", 45)] },
      { id: "flow_60", name: "Set inspiratory flow: 60 L/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Inspiratory flow set to 60 L/min.", effects: [effect("ventilator.inspiratoryFlow", "set", 60)] },
      { id: "flow_75", name: "Set inspiratory flow: 75 L/min", category: "ventilator", timeCostMinutes: 1, eventMessage: "Inspiratory flow set to 75 L/min.", effects: [effect("ventilator.inspiratoryFlow", "set", 75)] },
  
      {
        id: "confirm_ventilator",
        name: "Confirm initial ventilator strategy and reassess",
        shortName: "Confirm vent settings",
        category: "ventilator",
        timeCostMinutes: 3,
        eventMessage: "The selected ventilator strategy is applied and respiratory mechanics are reassessed.",
        effects: [
          effect("clinical.ventilatorConfirmed", "set", true),
          effect("findings", "append", "ventilator_confirmed"),
        ],
      },
      {
        id: "inspiratory_hold",
        name: "Perform inspiratory hold / measure plateau pressure",
        shortName: "Inspiratory hold",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "An inspiratory hold is performed to assess plateau pressure.",
        effects: [effect("findings", "append", "inspiratory_hold_performed")],
        result: {
          title: "Inspiratory hold",
          text: "Plateau pressure is shown in the current ventilator state. Interpret the peak-to-plateau relationship in context.",
        },
      },
      {
        id: "expiratory_hold",
        name: "Perform expiratory hold / assess auto-PEEP",
        shortName: "Expiratory hold",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "An expiratory hold is performed.",
        effects: [effect("findings", "append", "expiratory_hold_performed")],
        result: { title: "Expiratory hold", text: "Measured intrinsic PEEP is approximately 0–1 cm H₂O at this point." },
      },
  
      // -------------------------------------------------------------------------
      // ARDS DIAGNOSIS / CALCULATION
      // -------------------------------------------------------------------------
      {
        id: "abg_post_intubation",
        name: "Obtain ABG after initial stabilization",
        shortName: "Post-intubation ABG",
        category: "tests",
        timeCostMinutes: 3,
        eventMessage: "After stabilization, FiO₂ is titrated to 0.80 and an ABG is obtained.",
        effects: [
          effect("ventilator.fio2", "set", 0.8),
          effect("metabolic.ph", "set", 7.36),
          effect("metabolic.paco2", "set", 41),
          effect("metabolic.pao2", "set", 92),
          effect("metabolic.bicarbonate", "set", 23),
          effect("findings", "append", "post_intubation_abg")
        ],
        result: { title: "ABG", text: "pH 7.36 / PaCO₂ 41 / PaO₂ 92 / HCO₃ 23 on FiO₂ 0.80." },
      },
      {
        id: "pf_85",
        name: "Calculated P/F ratio: 85",
        shortName: "P/F = 85",
        category: "calculations",
        timeCostMinutes: 1,
        eventMessage: "P/F ratio answer submitted: 85.",
        effects: [effect("clinical.pfAnswer", "set", 85)],
      },
      {
        id: "pf_115",
        name: "Calculated P/F ratio: 115",
        shortName: "P/F = 115",
        category: "calculations",
        timeCostMinutes: 1,
        eventMessage: "P/F ratio answer submitted: 115.",
        effects: [effect("clinical.pfAnswer", "set", 115)],
      },
      {
        id: "pf_184",
        name: "Calculated P/F ratio: 184",
        shortName: "P/F = 184",
        category: "calculations",
        timeCostMinutes: 1,
        eventMessage: "P/F ratio answer submitted: 184.",
        effects: [effect("clinical.pfAnswer", "set", 184)],
      },
      {
        id: "pf_920",
        name: "Calculated P/F ratio: 920",
        shortName: "P/F = 920",
        category: "calculations",
        timeCostMinutes: 1,
        eventMessage: "P/F ratio answer submitted: 920.",
        effects: [effect("clinical.pfAnswer", "set", 920)],
      },
      {
        id: "recognize_ards",
        name: "Diagnose ARDS from pneumonia",
        shortName: "Recognize ARDS",
        category: "diagnosis",
        timeCostMinutes: 1,
        eventMessage: "The syndrome is recognized as pneumonia-associated ARDS after exclusion of a primary cardiogenic explanation.",
        effects: [
          effect("clinical.ardsRecognized", "set", true),
          effect("clinical.ardsSeverity", "set", "moderate"),
          effect("clinical.pfRatio", "set", 115),
          effect("diseaseStates", "append", "ards"),
        ],
        scoreChanges: [{ value: 6, reason: "Recognized ARDS using clinical context, imaging, and oxygenation impairment" }],
      },
      {
        id: "diagnose_cardiogenic_edema",
        name: "Diagnose cardiogenic pulmonary edema",
        category: "diagnosis",
        timeCostMinutes: 1,
        eventMessage: "The cardiogenic hypothesis does not fit the available bedside cardiac and lung findings well.",
        scoreChanges: [{ value: -4, reason: "Anchored on cardiogenic edema despite preserved LV function and a strong pneumonia/ARDS phenotype" }],
      },
      {
        id: "reassess_3h",
        name: "Continue ICU care and reassess in 3 hours",
        shortName: "Reassess in 3 h",
        category: "reassessment",
        timeCostMinutes: 1,
        eventMessage: "Three hours pass with antibiotics, mechanical ventilation, and ongoing ICU care.",
        effects: [effect("findings", "append", "reassess_3h_requested")],
      },
  
      // -------------------------------------------------------------------------
      // PHASE 5 — SEVERE ARDS OPTIONS
      // -------------------------------------------------------------------------
      {
        id: "prone",
        name: "Initiate prolonged prone positioning",
        shortName: "Prone",
        category: "treatment",
        timeCostMinutes: 8,
        eventMessage: "The patient is turned prone. Oxygenation improves over the next several hours.",
        effects: [
          effect("clinical.proned", "set", true),
          effect("therapies", "append", "prone_positioning"),
          effect("respiratory.spo2", "add", 3),
          effect("metabolic.pao2", "add", 14),
          effect("respiratory.compliance", "add", 2),
        ],
        scoreChanges: [{ value: 20, reason: "Used prolonged prone positioning for severe ARDS" }],
      },
      {
        id: "peep_14_severe_ards",
        name: "Increase PEEP to 14 cm H₂O",
        shortName: "PEEP 14",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "PEEP is increased modestly. Oxygenation improves, with a small blood-pressure decrease.",
        effects: [
          effect("ventilator.peep", "set", 14),
          effect("respiratory.spo2", "add", 2),
          effect("metabolic.pao2", "add", 6),
          effect("hemodynamics.sbp", "subtract", 5),
          effect("hemodynamics.dbp", "subtract", 3),
          effect("hemodynamics.map", "subtract", 3),
        ],
        scoreChanges: [{ value: 5, reason: "Used a reasonable higher-PEEP strategy in moderate-to-severe ARDS" }],
      },
      {
        id: "peep_20_severe_ards",
        name: "Increase PEEP abruptly to 20 cm H₂O",
        shortName: "PEEP 20",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "SpO₂ rises, but the higher intrathoracic pressure produces significant hypotension.",
        effects: [
          effect("ventilator.peep", "set", 20),
          effect("respiratory.spo2", "add", 4),
          effect("metabolic.pao2", "add", 10),
          effect("hemodynamics.sbp", "subtract", 18),
          effect("hemodynamics.dbp", "subtract", 10),
          effect("hemodynamics.map", "subtract", 12),
        ],
        scoreChanges: [{ value: -3, reason: "Escalated PEEP aggressively without demonstrating that the patient tolerated the hemodynamic tradeoff" }],
      },
      {
        id: "recruitment_maneuver",
        name: "Perform prolonged aggressive recruitment maneuver",
        shortName: "Recruitment maneuver",
        category: "treatment",
        timeCostMinutes: 3,
        eventMessage: "Oxygen saturation rises transiently, followed by marked hypotension.",
        effects: [
          effect("therapies", "append", "prolonged_recruitment_maneuver"),
          effect("respiratory.spo2", "add", 5),
          effect("hemodynamics.sbp", "subtract", 24),
          effect("hemodynamics.dbp", "subtract", 13),
          effect("hemodynamics.map", "subtract", 16),
        ],
        scoreChanges: [{ value: -8, reason: "Used a prolonged aggressive recruitment maneuver despite evidence of harm" }],
      },
      {
        id: "dexamethasone_ards",
        name: "Start dexamethasone for moderate/severe ARDS",
        shortName: "Dexamethasone",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "Systemic corticosteroid therapy is started.",
        effects: [
          effect("therapies", "append", "dexamethasone"),
          effect("clinical.steroidsGiven", "set", true),
        ],
        scoreChanges: [{ value: 5, reason: "Used guideline-supported corticosteroid therapy in established ARDS" }],
      },
      {
        id: "hydrocortisone_severe_cap",
        name: "Start hydrocortisone for severe bacterial CAP",
        shortName: "Hydrocortisone",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "Systemic hydrocortisone is started for severe bacterial community-acquired pneumonia.",
        effects: [
          effect("therapies", "append", "hydrocortisone"),
          effect("clinical.steroidsGiven", "set", true),
        ],
        scoreChanges: [{ value: 5, reason: "Used a reasonable corticosteroid strategy for severe bacterial CAP/ARDS overlap" }],
      },
      {
        id: "cisatracurium",
        name: "Start continuous cisatracurium infusion",
        shortName: "Cisatracurium",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "Neuromuscular blockade is started; spontaneous respiratory effort and dyssynchrony cease.",
        effects: [
          effect("therapies", "append", "cisatracurium"),
          effect("clinical.nmbaGiven", "set", true),
        ],
      },
      {
        id: "inhaled_epoprostenol",
        name: "Start inhaled epoprostenol",
        shortName: "Inhaled epoprostenol",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "Oxygenation improves rapidly after inhaled pulmonary vasodilator therapy.",
        effects: [
          effect("therapies", "append", "inhaled_epoprostenol"),
          effect("respiratory.spo2", "add", 4),
          effect("metabolic.pao2", "add", 10),
        ],
        scoreChanges: [{ value: 1, reason: "Reasonable rescue bridge that may improve oxygenation but is not definitive ARDS therapy" }],
      },
      {
        id: "inhaled_no",
        name: "Start inhaled nitric oxide",
        shortName: "Inhaled NO",
        category: "treatment",
        timeCostMinutes: 2,
        eventMessage: "Oxygenation improves transiently after inhaled nitric oxide.",
        effects: [
          effect("therapies", "append", "inhaled_nitric_oxide"),
          effect("respiratory.spo2", "add", 4),
          effect("metabolic.pao2", "add", 10),
        ],
      },
      {
        id: "conservative_fluid_strategy",
        name: "Adopt conservative fluid strategy after shock resolves",
        shortName: "Conservative fluids",
        category: "hemodynamics",
        timeCostMinutes: 1,
        eventMessage: "Further routine fluid loading is stopped; fluid balance becomes an explicit target.",
        effects: [effect("clinical.conservativeFluidStrategy", "set", true)],
        scoreChanges: [{ value: 5, reason: "Transitioned from initial resuscitation to conservative fluid management after stabilization" }],
      },
      {
        id: "furosemide",
        name: "Give IV furosemide after hemodynamic stabilization",
        shortName: "Diurese",
        category: "hemodynamics",
        timeCostMinutes: 3,
        eventMessage: "Diuresis begins; fluid balance and lung water decrease over several hours.",
        effects: [effect("findings", "append", "diuresis_attempted")],
      },
      {
        id: "albumin_bolus",
        name: "Give 500 mL 5% albumin",
        shortName: "Albumin bolus",
        category: "hemodynamics",
        timeCostMinutes: 5,
        eventMessage: "Albumin expands intravascular volume but does not meaningfully improve perfusion pressure.",
        effects: [
          effect("clinical.cumulativeFluidMl", "add", 500),
          effect("clinical.cumulativeBalanceMl", "add", 500),
          effect("respiratory.compliance", "subtract", 1),
        ],
        scoreChanges: [{ value: -2, reason: "Added volume without evidence of fluid responsiveness during established ARDS" }],
      },
      {
        id: "repeat_bronchoscopy_ards",
        name: "Perform bronchoscopy for diffuse ARDS opacities",
        shortName: "Bronchoscopy",
        category: "tests",
        timeCostMinutes: 10,
        eventMessage: "Bronchoscopy shows inflamed airways and moderate secretions but does not explain the diffuse oxygenation failure.",
        effects: [effect("findings", "append", "bronchoscopy_non_diagnostic_ards")],
      },
      {
        id: "swan_ganz",
        name: "Place pulmonary artery catheter",
        shortName: "PA catheter",
        category: "tests",
        timeCostMinutes: 15,
        eventMessage: "A pulmonary artery catheter is placed; measured filling pressures do not reveal a new primary cardiogenic process.",
        effects: [effect("findings", "append", "pa_catheter")],
        result: { title: "PA catheter", text: "Cardiac index 2.8 L/min/m²; PCWP 13 mmHg; no evidence of severe left-sided congestion." },
      },
      {
        id: "ecmo_consult",
        name: "Call VV-ECMO center for consultation",
        shortName: "ECMO consult",
        category: "treatment",
        timeCostMinutes: 3,
        eventMessage: "The ECMO center reviews the case and recommends continued optimized conventional therapy while assessing candidacy and trajectory.",
        effects: [
          effect("clinical.ecmoConsulted", "set", true),
          effect("therapies", "append", "ecmo_consult"),
        ],
      },
      {
        id: "immediate_ecmo",
        name: "Request immediate VV-ECMO cannulation before optimizing conventional ARDS therapy",
        shortName: "Immediate ECMO",
        category: "treatment",
        timeCostMinutes: 3,
        eventMessage: "The ECMO team asks whether lung-protective ventilation, prone positioning, and other conventional measures have been optimized first.",
        effects: [effect("findings", "append", "premature_ecmo_request")],
        scoreChanges: [{ value: -2, reason: "Escalated directly to ECMO before completing high-value conventional severe-ARDS therapies" }],
      },
      {
        id: "reassess_6h_ards",
        name: "Reassess after 6 hours of severe-ARDS management",
        shortName: "Reassess in 6 h",
        category: "reassessment",
        timeCostMinutes: 1,
        eventMessage: "Six hours pass while severe-ARDS therapies are continued.",
        effects: [effect("findings", "append", "reassess_6h_ards_requested")],
      },
      {
        id: "advance_day2",
        name: "Continue optimized ICU care to ICU day 2",
        shortName: "Advance to day 2",
        category: "reassessment",
        timeCostMinutes: 1,
        eventMessage: "By ICU day 2 the pneumonia and ARDS are beginning to improve—until the ventilator suddenly alarms.",
        effects: [effect("findings", "append", "advance_day2_requested")],
      },
  
      // -------------------------------------------------------------------------
      // PHASE 6 — VENTILATOR EMERGENCY / MUCUS PLUG
      // -------------------------------------------------------------------------
      {
        id: "suction_ett",
        name: "Pass suction catheter through the ETT",
        shortName: "Suction ETT",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "A suction catheter is advanced through the endotracheal tube.",
        effects: [effect("findings", "append", "suction_attempt")],
      },
      {
        id: "disconnect_and_bag",
        name: "Disconnect ventilator and manually ventilate",
        shortName: "Bag patient",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "The patient is disconnected from the ventilator and manually ventilated. Bagging feels unusually difficult.",
        effects: [effect("findings", "append", "bagging_difficult")],
        scoreChanges: [{ value: 3, reason: "Rapid bedside maneuver helped distinguish patient/airway mechanics from ventilator equipment failure" }],
      },
      {
        id: "check_tube_depth",
        name: "Check endotracheal tube depth and capnography",
        shortName: "Check ETT",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "The ETT remains at 22 cm at the teeth with a persistent capnographic waveform.",
        effects: [effect("findings", "append", "ett_position_appears_stable")],
        result: { title: "Airway check", text: "ETT depth unchanged; continuous ETCO₂ waveform remains present." },
      },
      {
        id: "lung_pocus_emergency",
        name: "Perform immediate lung POCUS",
        shortName: "Emergency lung POCUS",
        category: "pocus",
        timeCostMinutes: 2,
        eventMessage: "Lung ultrasound shows bilateral lung sliding.",
        effects: [effect("findings", "append", "bilateral_lung_sliding_emergency")],
        result: {
          title: "Emergency lung POCUS",
          text: "Bilateral lung sliding is present. No large new pleural fluid collection. Persistent bilateral B-lines/consolidation remain.",
          src: "/pocus/bilateral-lung-sliding.svg",
          imageAlt: "Bilateral lung ultrasound demonstrating lung sliding",
          imageLabel: "LUNG SLIDING · BILATERAL",
        },
      },
      {
        id: "repeat_cxr_emergency",
        name: "Obtain stat portable chest radiograph",
        shortName: "Stat CXR",
        category: "tests",
        timeCostMinutes: 5,
        eventMessage: "Portable radiograph is obtained while hypoxemia persists.",
        effects: [effect("findings", "append", "emergency_cxr")],
        result: {
          title: "Stat chest radiograph",
          text: "ETT remains appropriately positioned. No pneumothorax. Persistent bilateral airspace disease with increased right-sided atelectatic opacity.",
        },
      },
      {
        id: "bronchoscopy_mucus",
        name: "Perform urgent bronchoscopy",
        shortName: "Urgent bronchoscopy",
        category: "ventilator",
        timeCostMinutes: 5,
        eventMessage: "Bronchoscopy is performed for suspected airway obstruction.",
        effects: [effect("findings", "append", "urgent_bronchoscopy")],
      },
      {
        id: "albuterol",
        name: "Give nebulized albuterol",
        shortName: "Albuterol",
        category: "ventilator",
        timeCostMinutes: 3,
        eventMessage: "Bronchodilator is administered; airway resistance changes little.",
        effects: [effect("findings", "append", "albuterol_given")],
      },
      {
        id: "needle_decompression",
        name: "Perform empiric right needle decompression",
        shortName: "Needle decompress",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "Empiric pleural decompression is performed.",
        effects: [effect("findings", "append", "needle_decompression_performed")],
      },
      {
        id: "chest_tube",
        name: "Place right chest tube",
        shortName: "Chest tube",
        category: "ventilator",
        timeCostMinutes: 5,
        eventMessage: "A chest tube is placed.",
        effects: [effect("findings", "append", "chest_tube_placed")],
      },
      {
        id: "replace_ventilator_circuit",
        name: "Replace ventilator circuit",
        shortName: "Replace circuit",
        category: "ventilator",
        timeCostMinutes: 3,
        eventMessage: "The ventilator circuit is replaced. The high-pressure problem persists.",
        effects: [effect("findings", "append", "circuit_replaced")],
      },
      {
        id: "emergency_cta",
        name: "Transport for emergent CTA during ventilator alarm",
        shortName: "Emergency CTA",
        category: "tests",
        timeCostMinutes: 15,
        eventMessage: "Transport is initiated while severe hypoxemia and high airway pressures remain unresolved.",
        effects: [effect("findings", "append", "emergency_cta_delay")],
        scoreChanges: [{ value: -10, reason: "Delayed bedside airway/ventilator troubleshooting for transport imaging during an immediate ventilator emergency" }],
      },
      {
        id: "inspect_waveforms",
        name: "Inspect pressure/flow/time waveforms",
        shortName: "Inspect waveforms",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "Ventilator waveforms are reviewed at the bedside.",
        effects: [effect("findings", "append", "waveforms_reviewed")],
        result: {
          title: "Ventilator waveforms",
          text: "After the airway obstruction is relieved, the pressure-time waveform shows inspiratory concavity consistent with unmet inspiratory flow demand. The patient remains tachypneic and appears to be pulling additional flow from the ventilator.",
          src: "/waveforms/flow-starvation-pressure-time.svg",
          imageAlt: "Pressure-time waveform with inspiratory concavity consistent with flow starvation",
          imageLabel: "PRESSURE-TIME WAVEFORM · FLOW STARVATION",
        },
      },
      {
        id: "increase_inspiratory_flow",
        name: "Increase inspiratory flow to 75 L/min",
        shortName: "Increase flow",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "Inspiratory flow is increased. The patient's inspiratory effort and waveform mismatch improve.",
        effects: [
          effect("ventilator.inspiratoryFlow", "set", 75),
          effect("clinical.flowStarvationResolved", "set", true),
          effect("respiratory.rr", "subtract", 4),
        ],
        scoreChanges: [{ value: 8, reason: "Corrected flow starvation by meeting inspiratory flow demand without increasing tidal volume" }],
      },
      {
        id: "increase_vt_for_dyssynchrony",
        name: "Increase tidal volume to 500 mL to make the patient more comfortable",
        shortName: "Increase VT to 500",
        category: "ventilator",
        timeCostMinutes: 1,
        eventMessage: "The patient appears more comfortable, but delivered VT and elastic stress increase.",
        effects: [
          effect("ventilator.tidalVolume", "set", 500),
          effect("ventilator.plateauPressure", "set", 31),
          effect("ventilator.drivingPressure", "set", 21),
        ],
        scoreChanges: [{ value: -5, reason: "Treated dyssynchrony by increasing lung stress rather than addressing inspiratory flow demand" }],
      },
      {
        id: "switch_pc_for_flow",
        name: "Switch to pressure control and reassess delivered VT/flow",
        shortName: "Switch to PC",
        category: "ventilator",
        timeCostMinutes: 2,
        eventMessage: "Pressure control provides a decelerating flow pattern; synchrony improves while delivered tidal volume remains lung-protective.",
        effects: [
          effect("ventilator.mode", "set", "AC/PC"),
          effect("clinical.flowStarvationResolved", "set", true),
        ],
        scoreChanges: [{ value: 4, reason: "Reasonable alternative strategy to improve inspiratory flow delivery while preserving lung protection" }],
      },
      {
        id: "advance_day4",
        name: "Continue ICU care to day 4 after respiratory improvement",
        shortName: "Advance to day 4",
        category: "reassessment",
        timeCostMinutes: 1,
        eventMessage: "By ICU day 4, pneumonia and ARDS have improved substantially and the team considers ventilator liberation.",
        effects: [effect("findings", "append", "advance_day4_requested")],
      },
          // -------------------------------------------------------------------------
    // PHASE 7 — LIBERATION / EXTUBATION
    // -------------------------------------------------------------------------
    {
        id: "sbt_psv",
        name: "Perform 30-minute SBT on pressure support 5 / PEEP 5",
        shortName: "SBT PSV 5/5",
        category: "liberation",
        timeCostMinutes: 30,
        eventMessage: "The patient completes a 30-minute low-pressure-support spontaneous breathing trial without distress.",
        effects: [
          effect("clinical.sbtPassed", "set", true),
          effect("clinical.sbtMethod", "set", "PSV_5_5"),
          effect("findings", "append", "sbt_passed")
        ],
        scoreChanges: [{ value: 5, reason: "Performed an appropriate spontaneous breathing trial" }],
        result: {
          title: "SBT result",
          text: "RR 22/min, spontaneous VT ~420 mL, HR 94/min, SpO₂ 94%, comfortable work of breathing, no major hemodynamic change.",
        },
      },
      {
        id: "sbt_tpiece",
        name: "Perform T-piece spontaneous breathing trial",
        shortName: "T-piece SBT",
        category: "liberation",
        timeCostMinutes: 30,
        eventMessage: "The patient completes a T-piece spontaneous breathing trial without distress.",
        effects: [
          effect("clinical.sbtPassed", "set", true),
          effect("clinical.sbtMethod", "set", "T_piece"),
          effect("findings", "append", "sbt_passed")
        ],
        scoreChanges: [{ value: 5, reason: "Performed an acceptable spontaneous breathing trial" }],
        result: {
          title: "SBT result",
          text: "RR 23/min, spontaneous VT ~400 mL, HR 96/min, SpO₂ 93–94%, comfortable work of breathing, no major hemodynamic change.",
        },
      },
      {
        id: "simv_wean",
        name: "Begin gradual SIMV rate wean instead of SBT",
        shortName: "SIMV wean",
        category: "liberation",
        timeCostMinutes: 30,
        eventMessage: "The mandatory rate is reduced gradually. The patient remains stable, but this does not provide a cleaner liberation assessment than an SBT.",
        effects: [effect("findings", "append", "simv_wean_attempted")],
        scoreChanges: [{ value: -2, reason: "Used a slower weaning strategy instead of a focused spontaneous breathing trial" }],
      },
      {
        id: "assess_airway_readiness",
        name: "Assess cough, secretions, mental status, and airway protection",
        shortName: "Assess extubation readiness",
        category: "liberation",
        timeCostMinutes: 2,
        eventMessage: "Extubation-specific airway readiness is assessed after the SBT.",
        effects: [
          effect("clinical.airwayReadinessAssessed", "set", true),
          effect("findings", "append", "weak_cough_copious_secretions"),
        ],
        scoreChanges: [{ value: 4, reason: "Distinguished successful spontaneous breathing from readiness to protect and clear the airway" }],
        result: {
          title: "Airway readiness",
          text: "Mental status is appropriate, but cough is weak and thick secretions require suctioning every 30–60 minutes.",
        },
      },
      {
        id: "cuff_leak_test",
        name: "Perform cuff-leak test",
        shortName: "Cuff leak",
        category: "liberation",
        timeCostMinutes: 2,
        eventMessage: "A cuff leak is present.",
        effects: [effect("findings", "append", "cuff_leak_present")],
        result: { title: "Cuff-leak test", text: "A clearly audible cuff leak is present. This does not address her secretion burden or weak cough." },
      },
      {
        id: "optimize_secretions",
        name: "Continue pulmonary hygiene and reassess airway clearance later",
        shortName: "Optimize airway clearance",
        category: "liberation",
        timeCostMinutes: 1,
        eventMessage: "Pulmonary hygiene continues. Eight hours later her cough is stronger and secretion burden is substantially lower.",
        effects: [
          effect("elapsedMinutes", "add", 480),
          effect("clinical.extubationReady", "set", true),
          effect("findings", "append", "secretions_improved"),
        ],
        scoreChanges: [{ value: 5, reason: "Addressed an airway-protection limitation before extubation" }],
      },
      {
        id: "extubate",
        name: "Extubate",
        shortName: "Extubate",
        category: "liberation",
        timeCostMinutes: 3,
        eventMessage: "The endotracheal tube is removed. The patient initially appears comfortable.",
        effects: [
          effect("respiratory.intubated", "set", false),
          effect("respiratory.oxygenDevice", "set", "post-extubation oxygen pending"),
          effect("ventilator.active", "set", false),
          effect("clinical.extubated", "set", true),
          effect("findings", "append", "extubated"),
        ],
      },
      {
        id: "post_extubation_niv",
        name: "Use prophylactic NIV after extubation",
        shortName: "Post-extubation NIV",
        category: "respiratory",
        timeCostMinutes: 2,
        eventMessage: "Prophylactic NIV is started after extubation because she is at elevated risk for extubation failure.",
        effects: [
          effect("respiratory.oxygenDevice", "set", "NIV"),
          effect("respiratory.fio2", "set", 0.35),
          effect("respiratory.spo2", "set", 96),
          effect("clinical.postExtubationSupport", "set", "NIV"),
        ],
        scoreChanges: [{ value: 8, reason: "Used risk-stratified prophylactic NIV in a high-risk extubation patient" }],
      },
      {
        id: "post_extubation_hfnc",
        name: "Use HFNC after extubation",
        shortName: "Post-extubation HFNC",
        category: "respiratory",
        timeCostMinutes: 2,
        eventMessage: "HFNC is started after extubation and oxygenation remains adequate.",
        effects: [
          effect("respiratory.oxygenDevice", "set", "high-flow nasal cannula"),
          effect("respiratory.fio2", "set", 0.35),
          effect("respiratory.spo2", "set", 95),
          effect("clinical.postExtubationSupport", "set", "HFNC"),
        ],
        scoreChanges: [{ value: 5, reason: "Used effective post-extubation support, though NIV has stronger reintubation-prevention evidence in high-risk patients" }],
      },
      {
        id: "post_extubation_nc",
        name: "Use standard nasal cannula after extubation",
        shortName: "Post-extubation NC",
        category: "respiratory",
        timeCostMinutes: 2,
        eventMessage: "Standard nasal cannula is applied. Oxygenation is initially acceptable.",
        effects: [
          effect("respiratory.oxygenDevice", "set", "nasal cannula"),
          effect("respiratory.fio2", "set", 0.28),
          effect("respiratory.spo2", "set", 93),
          effect("clinical.postExtubationSupport", "set", "nasal_cannula"),
        ],
      },
      {
        id: "reassess_post_extubation",
        name: "Reassess 4 hours after extubation",
        shortName: "Reassess after extubation",
        category: "reassessment",
        timeCostMinutes: 1,
        eventMessage: "Four hours pass after extubation.",
        effects: [effect("findings", "append", "post_extubation_reassessment")],
      },
      {
        id: "reintubate_after_failure",
        name: "Reintubate for post-extubation respiratory failure",
        shortName: "Reintubate",
        category: "respiratory",
        timeCostMinutes: 4,
        eventMessage: "The patient is reintubated after failing to maintain airway clearance following premature extubation.",
        effects: [
          effect("respiratory.intubated", "set", true),
          effect("respiratory.oxygenDevice", "set", "endotracheal tube"),
          effect("ventilator.active", "set", true),
          effect("clinical.reintubated", "set", true),
          effect("status", "set", "survived_with_reintubation"),
        ],
      },
    ],
  
    rules: [
      // -------------------------------------------------------------------------
      // INITIAL RESPIRATORY FAILURE — TIME-DEPENDENT DETERIORATION
      // -------------------------------------------------------------------------
      {
        id: "early_support_failure",
        conditions: {
          all: [
            condition("elapsedMinutes", "greater_than_or_equal", 10),
            condition("respiratory.intubated", "equals", false),
            condition("clinical.phase", "equals", "initial_support"),
          ],
        },
        effects: [
          effect("clinical.phase", "set", "support_failure"),
          effect("respiratory.rr", "set", 36),
          effect("respiratory.spo2", "set", 91),
          effect("respiratory.workOfBreathing", "set", "severe"),
          effect("hemodynamics.hr", "set", 121),
          effect("metabolic.ph", "set", 7.45),
          effect("metabolic.paco2", "set", 31),
          effect("metabolic.pao2", "set", 64),
          effect("metabolic.bicarbonate", "set", 21),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Despite improved oxygen saturation, the patient remains markedly tachypneic with severe work of breathing and a very high oxygen requirement.",
          },
        ],
        teachingTrigger: "acute_hypoxemic_support",
      },
      {
        id: "late_support_failure",
        conditions: {
          all: [
            condition("elapsedMinutes", "greater_than_or_equal", 18),
            condition("respiratory.intubated", "equals", false),
            condition("clinical.phase", "equals", "support_failure"),
          ],
        },
        effects: [
          effect("clinical.respiratorySupportFailureRecognized", "set", true),
          effect("respiratory.fio2", "set", 1),
          effect("respiratory.spo2", "set", 88),
          effect("respiratory.rr", "set", 41),
          effect("respiratory.workOfBreathing", "set", "extreme"),
          effect("hemodynamics.hr", "set", 128),
          effect("hemodynamics.sbp", "set", 89),
          effect("hemodynamics.dbp", "set", 54),
          effect("hemodynamics.map", "set", 66),
          effect("metabolic.ph", "set", 7.41),
          effect("metabolic.paco2", "set", 36),
          effect("metabolic.pao2", "set", 57),
          effect("metabolic.bicarbonate", "set", 22),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Respiratory support is failing: FiO₂ requirement reaches 1.0, SpO₂ falls, RR rises to 41/min, and PaCO₂ has risen from 31 to 36 despite worsening tachypnea.",
          },
        ],
        scoreChanges: [{ value: -5, reason: "Allowed progressive noninvasive respiratory-support failure before escalation" }],
      },
      {
        id: "preterminal_respiratory_failure",
        conditions: {
          all: [
            condition("elapsedMinutes", "greater_than_or_equal", 25),
            condition("respiratory.intubated", "equals", false),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("clinical.phase", "set", "preterminal_respiratory_failure"),
          effect("respiratory.spo2", "set", 84),
          effect("respiratory.rr", "set", 44),
          effect("hemodynamics.sbp", "set", 82),
          effect("hemodynamics.dbp", "set", 48),
          effect("hemodynamics.map", "set", 59),
          effect("neurologic.mentalStatus", "set", "confused, exhausted"),
          effect("neurologic.gcs", "set", 13),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "The patient is now confused and exhausted with profound tachypnea and refractory hypoxemia. Definitive airway control is becoming increasingly hazardous.",
          },
        ],
        scoreChanges: [{ value: -10, reason: "Delayed definitive airway management until advanced physiologic exhaustion" }],
      },
      {
        id: "delayed_intubation_death",
        conditions: {
          all: [
            condition("elapsedMinutes", "greater_than_or_equal", 32),
            condition("respiratory.intubated", "equals", false),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("respiratory.spo2", "set", 55),
          effect("neurologic.mentalStatus", "set", "unresponsive"),
          effect("neurologic.gcs", "set", 3),
          effect("clinical.deathCause", "set", "refractory hypoxemic respiratory failure after delayed intubation"),
          effect("status", "set", "dead"),
        ],
        events: [
          {
            type: "death",
            message:
              "Progressive hypoxemia and respiratory exhaustion culminate in cardiac arrest before definitive airway control can be established.",
          },
        ],
        scoreChanges: [{ value: -25, reason: "Failed to establish definitive support despite progressive respiratory failure" }],
      },
  
      // -------------------------------------------------------------------------
      // PERI-INTUBATION HEMODYNAMICS
      // -------------------------------------------------------------------------
      {
        id: "intubation_optimized",
        conditions: {
          all: [
            condition("respiratory.intubated", "equals", true),
            condition("clinical.onVasopressors", "equals", true),
            condition("clinical.intubationCollapse", "equals", false),
          ],
        },
        effects: [
          effect("hemodynamics.sbp", "subtract", 10),
          effect("hemodynamics.dbp", "subtract", 6),
          effect("hemodynamics.map", "subtract", 7),
          effect("hemodynamics.hr", "add", 4),
        ],
        events: [
          {
            type: "physiology",
            message:
              "Induction and positive pressure cause a modest blood-pressure decrease, buffered by prior hemodynamic support.",
          },
        ],
        teachingTrigger: "peri_intubation_physiology",
        scoreChanges: [{ value: 7, reason: "Optimized the circulation before a physiologically high-risk intubation" }],
      },
      {
        id: "intubation_collapse_rescuable",
        conditions: {
          all: [
            condition("respiratory.intubated", "equals", true),
            condition("clinical.onVasopressors", "equals", false),
            condition("hemodynamics.map", "less_than", 65),
            condition("hemodynamics.map", "greater_than_or_equal", 58),
            condition("clinical.intubationCollapse", "equals", false),
          ],
        },
        effects: [
          effect("clinical.intubationCollapse", "set", true),
          effect("hemodynamics.sbp", "set", 54),
          effect("hemodynamics.dbp", "set", 31),
          effect("hemodynamics.map", "set", 39),
          effect("hemodynamics.hr", "set", 142),
          effect("respiratory.spo2", "set", 76),
          effect("status", "set", "peri_arrest"),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Immediately after induction and positive-pressure ventilation, blood pressure collapses to 54/31 and SpO₂ falls into the 70s.",
          },
        ],
        teachingTrigger: "peri_intubation_physiology",
        scoreChanges: [{ value: -15, reason: "Intubated a hypotensive patient without adequate hemodynamic preparation" }],
      },
      {
        id: "norepinephrine_rescues_intubation_collapse",
        conditions: {
          all: [
            condition("clinical.intubationCollapse", "equals", true),
            condition("clinical.onVasopressors", "equals", true),
            condition("status", "equals", "peri_arrest"),
          ],
        },
        effects: [
          effect("hemodynamics.sbp", "set", 88),
          effect("hemodynamics.dbp", "set", 52),
          effect("hemodynamics.map", "set", 64),
          effect("hemodynamics.hr", "set", 126),
          effect("respiratory.spo2", "set", 92),
          effect("status", "set", "critical"),
        ],
        events: [
          {
            type: "rescue",
            message: "Rapid vasopressor support restores perfusion after peri-intubation cardiovascular collapse.",
          },
        ],
        scoreChanges: [{ value: 4, reason: "Recognized and rescued peri-intubation shock" }],
      },
      {
        id: "intubation_collapse_fatal",
        conditions: {
          all: [
            condition("respiratory.intubated", "equals", true),
            condition("clinical.onVasopressors", "equals", false),
            condition("hemodynamics.map", "less_than", 58),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("hemodynamics.sbp", "set", 0),
          effect("hemodynamics.dbp", "set", 0),
          effect("hemodynamics.map", "set", 0),
          effect("respiratory.spo2", "set", 50),
          effect("clinical.deathCause", "set", "catastrophic peri-intubation cardiovascular collapse"),
          effect("status", "set", "dead"),
        ],
        events: [
          {
            type: "death",
            message:
              "Profound pre-intubation shock is followed by irreversible cardiovascular collapse after induction and positive-pressure ventilation.",
          },
        ],
        teachingTrigger: "peri_intubation_physiology",
        scoreChanges: [{ value: -25, reason: "Intubated during profound shock without hemodynamic optimization" }],
      },
  
      // -------------------------------------------------------------------------
      // INITIAL VENTILATOR GRADING — PBW / VT / MODE / RATE / PEEP / FIO2
      // -------------------------------------------------------------------------
      {
        id: "vt_grade_300",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 300),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 27),
          effect("ventilator.plateauPressure", "set", 25),
          effect("ventilator.drivingPressure", "set", 15),
          effect("ventilator.minuteVentilation", "set", 7.2),
        ],
        scoreChanges: [{ value: 7, reason: "Used a lung-protective VT of ~5.3 mL/kg predicted body weight" }],
      },
      {
        id: "vt_grade_340",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 340),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 29),
          effect("ventilator.plateauPressure", "set", 27),
          effect("ventilator.drivingPressure", "set", 17),
          effect("ventilator.minuteVentilation", "set", 8.2),
        ],
        scoreChanges: [{ value: 10, reason: "Selected ~6 mL/kg predicted body weight rather than actual body weight" }],
      },
      {
        id: "vt_grade_400",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 400),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 31),
          effect("ventilator.plateauPressure", "set", 29),
          effect("ventilator.drivingPressure", "set", 19),
          effect("ventilator.minuteVentilation", "set", 9.6),
        ],
        scoreChanges: [{ value: 5, reason: "Used a defensible VT within the 4–8 mL/kg PBW lung-protective range" }],
      },
      {
        id: "vt_grade_450",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 450),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 34),
          effect("ventilator.plateauPressure", "set", 31),
          effect("ventilator.drivingPressure", "set", 21),
          effect("ventilator.minuteVentilation", "set", 10.8),
        ],
        scoreChanges: [{ value: 0, reason: "Borderline-high VT for this patient's predicted body weight with plateau pressure above target" }],
      },
      {
        id: "vt_grade_550",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 550),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 39),
          effect("ventilator.plateauPressure", "set", 35),
          effect("ventilator.drivingPressure", "set", 25),
          effect("ventilator.minuteVentilation", "set", 13.2),
          effect("respiratory.compliance", "subtract", 2),
          effect("metabolic.paco2", "set", 31),
        ],
        scoreChanges: [{ value: -8, reason: "Used ~9.6 mL/kg PBW with injurious plateau/driving pressure" }],
      },
      {
        id: "vt_grade_650",
        conditions: {
          all: [
            condition("clinical.ventilatorConfirmed", "equals", true),
            condition("clinical.vtGraded", "equals", false),
            condition("ventilator.tidalVolume", "equals", 650),
          ],
        },
        effects: [
          effect("clinical.vtGraded", "set", true),
          effect("ventilator.peakPressure", "set", 43),
          effect("ventilator.plateauPressure", "set", 38),
          effect("ventilator.drivingPressure", "set", 28),
          effect("ventilator.minuteVentilation", "set", 15.6),
          effect("respiratory.compliance", "subtract", 4),
          effect("metabolic.paco2", "set", 27),
          effect("respiratory.spo2", "add", 1),
        ],
        events: [
          {
            type: "physiology",
            message:
              "The blood gas looks cleaner, but plateau pressure is 38 cm H₂O and the delivered VT is >11 mL/kg predicted body weight.",
          },
        ],
        scoreChanges: [{ value: -15, reason: "Used actual-body-weight style ventilation with markedly excessive VT and lung stress" }],
      },
      {
        id: "mode_grade_vc",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.modeGraded", "equals", false), condition("ventilator.mode", "equals", "AC/VC")] },
        effects: [effect("clinical.modeGraded", "set", true)],
        scoreChanges: [{ value: 3, reason: "Used a straightforward controlled mode that reliably delivers the selected lung-protective VT" }],
      },
      {
        id: "mode_grade_pc",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.modeGraded", "equals", false), condition("ventilator.mode", "equals", "AC/PC")] },
        effects: [effect("clinical.modeGraded", "set", true)],
        scoreChanges: [{ value: 3, reason: "Pressure control is acceptable if delivered VT and pressures remain lung-protective" }],
      },
      {
        id: "mode_grade_prvc",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.modeGraded", "equals", false), condition("ventilator.mode", "equals", "PRVC")] },
        effects: [effect("clinical.modeGraded", "set", true)],
        scoreChanges: [{ value: 2, reason: "Acceptable adaptive mode; understanding the control strategy matters more than the proprietary name" }],
      },
      {
        id: "mode_grade_simv",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.modeGraded", "equals", false), condition("ventilator.mode", "equals", "SIMV/VC")] },
        effects: [effect("clinical.modeGraded", "set", true)],
        scoreChanges: [{ value: 0, reason: "Functional but offers no particular advantage for initial severe ARDS management" }],
      },
      {
        id: "mode_grade_psv",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.modeGraded", "equals", false), condition("ventilator.mode", "equals", "PSV")] },
        effects: [effect("clinical.modeGraded", "set", true), effect("respiratory.rr", "set", 36), effect("respiratory.workOfBreathing", "set", "severe")],
        scoreChanges: [{ value: -6, reason: "Selected unsupported spontaneous-only ventilation for a newly intubated patient with severe respiratory failure" }],
      },
      {
        id: "rr_grade_24",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.rrGraded", "equals", false), condition("ventilator.respiratoryRate", "equals", 24)] },
        effects: [effect("clinical.rrGraded", "set", true)],
        scoreChanges: [{ value: 4, reason: "Selected a reasonable initial rate to preserve minute ventilation with low VT" }],
      },
      {
        id: "rr_grade_20",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.rrGraded", "equals", false), condition("ventilator.respiratoryRate", "equals", 20)] },
        effects: [effect("clinical.rrGraded", "set", true)],
        scoreChanges: [{ value: 2, reason: "Reasonable initial ventilator rate with planned reassessment" }],
      },
      {
        id: "rr_grade_30",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.rrGraded", "equals", false), condition("ventilator.respiratoryRate", "equals", 30)] },
        effects: [effect("clinical.rrGraded", "set", true)],
        scoreChanges: [{ value: 1, reason: "Higher rate may be reasonable but requires attention to expiratory time and auto-PEEP" }],
      },
      {
        id: "rr_grade_low",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.rrGraded", "equals", false), condition("ventilator.respiratoryRate", "less_than", 20)] },
        effects: [effect("clinical.rrGraded", "set", true), effect("metabolic.paco2", "set", 52), effect("metabolic.ph", "set", 7.25)],
        scoreChanges: [{ value: -3, reason: "Selected a low rate that under-ventilates the patient after lowering VT" }],
      },
      {
        id: "peep_grade_10",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.peepGraded", "equals", false), condition("ventilator.peep", "equals", 10)] },
        effects: [effect("clinical.peepGraded", "set", true), effect("respiratory.spo2", "set", 93)],
        scoreChanges: [{ value: 4, reason: "Selected reasonable initial PEEP for substantial shunt physiology" }],
      },
      {
        id: "peep_grade_12",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.peepGraded", "equals", false), condition("ventilator.peep", "equals", 12)] },
        effects: [effect("clinical.peepGraded", "set", true), effect("respiratory.spo2", "set", 94)],
        scoreChanges: [{ value: 4, reason: "Selected reasonable initial PEEP for moderate-to-severe hypoxemia" }],
      },
      {
        id: "peep_grade_8",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.peepGraded", "equals", false), condition("ventilator.peep", "equals", 8)] },
        effects: [effect("clinical.peepGraded", "set", true), effect("respiratory.spo2", "set", 91)],
        scoreChanges: [{ value: 2, reason: "Reasonable but may be insufficient for this degree of hypoxemia" }],
      },
      {
        id: "peep_grade_low",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.peepGraded", "equals", false), condition("ventilator.peep", "less_than", 8)] },
        effects: [effect("clinical.peepGraded", "set", true), effect("respiratory.spo2", "set", 86), effect("metabolic.pao2", "set", 58)],
        scoreChanges: [{ value: -4, reason: "Used insufficient PEEP for substantial shunt physiology" }],
      },
      {
        id: "peep_grade_very_high",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.peepGraded", "equals", false), condition("ventilator.peep", "greater_than_or_equal", 16)] },
        effects: [effect("clinical.peepGraded", "set", true), effect("hemodynamics.map", "subtract", 8), effect("hemodynamics.sbp", "subtract", 12), effect("respiratory.spo2", "add", 2)],
        scoreChanges: [{ value: -2, reason: "Started with very high PEEP before demonstrating need or hemodynamic tolerance" }],
      },
      {
        id: "fio2_grade_appropriate",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.fio2Graded", "equals", false), condition("ventilator.fio2", "equals", 0.8)] },
        effects: [effect("clinical.fio2Graded", "set", true)],
        scoreChanges: [{ value: 3, reason: "Maintained high but titrated FiO₂ during early severe hypoxemia" }],
      },
      {
        id: "fio2_grade_100",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.fio2Graded", "equals", false), condition("ventilator.fio2", "equals", 1)] },
        effects: [effect("clinical.fio2Graded", "set", true)],
        scoreChanges: [{ value: 1, reason: "Reasonable immediately after intubation, but FiO₂ should be titrated once oxygenation stabilizes" }],
      },
      {
        id: "initial_ventilator_teaching",
        conditions: { all: [condition("clinical.ventilatorConfirmed", "equals", true), condition("clinical.phase", "equals", "post_intubation")] },
        effects: [effect("clinical.phase", "set", "ards_diagnosis")],
        events: [{ type: "teaching", message: "Initial ventilator strategy applied. Reassess PBW-based VT, plateau pressure, oxygenation, and minute ventilation." }],
        teachingTrigger: "initial_ventilator_setup",
      },
  
      // -------------------------------------------------------------------------
      // P/F CALCULATION + ARDS DEFINITION
      // -------------------------------------------------------------------------
      {
        id: "pf_correct",
        conditions: { all: [condition("clinical.pfAnswered", "equals", false), condition("clinical.pfAnswer", "equals", 115)] },
        effects: [
          effect("clinical.pfAnswered", "set", true),
          effect("clinical.pfRatio", "set", 115),
        ],
        events: [{ type: "calculation", message: "Correct: PaO₂ 92 ÷ FiO₂ 0.80 = P/F ratio 115." }],
        teachingTrigger: "global_ards_definition",
        scoreChanges: [{ value: 6, reason: "Correctly calculated the P/F ratio" }],
      },
      {
        id: "pf_incorrect_85",
        conditions: { all: [condition("clinical.pfAnswered", "equals", false), condition("clinical.pfAnswer", "equals", 85)] },
        effects: [effect("clinical.pfAnswered", "set", true), effect("clinical.pfRatio", "set", 115)],
        events: [{ type: "calculation", message: "The displayed calculation is not correct. PaO₂ 92 divided by FiO₂ 0.80 equals 115." }],
        teachingTrigger: "global_ards_definition",
        scoreChanges: [{ value: -2, reason: "Incorrect P/F ratio calculation" }],
      },
      {
        id: "pf_incorrect_184",
        conditions: { all: [condition("clinical.pfAnswered", "equals", false), condition("clinical.pfAnswer", "equals", 184)] },
        effects: [effect("clinical.pfAnswered", "set", true), effect("clinical.pfRatio", "set", 115)],
        events: [{ type: "calculation", message: "The displayed calculation is not correct. PaO₂ 92 divided by FiO₂ 0.80 equals 115." }],
        teachingTrigger: "global_ards_definition",
        scoreChanges: [{ value: -2, reason: "Incorrect P/F ratio calculation" }],
      },
      {
        id: "pf_incorrect_920",
        conditions: { all: [condition("clinical.pfAnswered", "equals", false), condition("clinical.pfAnswer", "equals", 920)] },
        effects: [effect("clinical.pfAnswered", "set", true), effect("clinical.pfRatio", "set", 115)],
        events: [{ type: "calculation", message: "FiO₂ must be entered as a fraction. PaO₂ 92 divided by 0.80 equals 115." }],
        teachingTrigger: "global_ards_definition",
        scoreChanges: [{ value: -2, reason: "Used percentage rather than fractional FiO₂ in the P/F calculation" }],
      },
  
      // -------------------------------------------------------------------------
      // PROGRESSION TO SEVERE ARDS
      // -------------------------------------------------------------------------
      {
        id: "progress_to_severe_ards",
        conditions: {
          all: [
            condition("findings", "contains", "reassess_3h_requested"),
            condition("respiratory.intubated", "equals", true),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("elapsedMinutes", "set", 240),
          effect("clinical.phase", "set", "severe_ards"),
          effect("clinical.ardsSeverity", "set", "severe"),
          effect("clinical.pfRatio", "set", 85),
          effect("diseaseStates", "append", "severe_ards"),
          effect("ventilator.tidalVolume", "set", 340),
          effect("ventilator.respiratoryRate", "set", 26),
          effect("ventilator.fio2", "set", 0.8),
          effect("ventilator.peep", "set", 12),
          effect("ventilator.peakPressure", "set", 30),
          effect("ventilator.plateauPressure", "set", 28),
          effect("ventilator.drivingPressure", "set", 16),
          effect("respiratory.spo2", "set", 89),
          effect("respiratory.compliance", "set", 24),
          effect("metabolic.ph", "set", 7.34),
          effect("metabolic.paco2", "set", 43),
          effect("metabolic.pao2", "set", 68),
          effect("metabolic.bicarbonate", "set", 23),
          effect("clinical.cumulativeBalanceMl", "add", 2000),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Three hours later, bilateral infiltrates and oxygenation worsen despite lung-protective ventilation: PaO₂ 68 on FiO₂ 0.80 and PEEP 12 (P/F 85).",
          },
        ],
        teachingTrigger: "severe_ards_management",
      },
      {
        id: "duplicate_steroid_regimens",
        conditions: {
          all: [
            condition("therapies", "contains", "dexamethasone"),
            condition("therapies", "contains", "hydrocortisone"),
          ],
        },
        effects: [],
        events: [{ type: "teaching", message: "Two full systemic corticosteroid regimens have been selected; overlapping indications do not require duplicate steroid courses." }],
        scoreChanges: [{ value: -5, reason: "Duplicated systemic corticosteroid regimens" }],
      },
      {
        id: "late_ards_fluid_harm",
        conditions: {
          all: [
            condition("clinical.phase", "equals", "severe_ards"),
            condition("clinical.cumulativeFluidMl", "greater_than_or_equal", 2500),
            condition("clinical.onVasopressors", "equals", false),
          ],
        },
        effects: [
          effect("respiratory.compliance", "subtract", 3),
          effect("respiratory.spo2", "subtract", 3),
          effect("metabolic.pao2", "subtract", 8),
          effect("clinical.cumulativeBalanceMl", "add", 500),
        ],
        events: [{ type: "deterioration", message: "Additional positive fluid balance worsens lung compliance and oxygenation after shock has resolved." }],
        scoreChanges: [{ value: -8, reason: "Continued volume loading during established ARDS after hemodynamic stabilization" }],
      },
      {
        id: "appropriate_diuresis",
        conditions: {
          all: [
            condition("findings", "contains", "diuresis_attempted"),
            condition("clinical.phase", "equals", "severe_ards"),
            condition("clinical.onVasopressors", "equals", false),
          ],
        },
        effects: [
          effect("clinical.cumulativeBalanceMl", "subtract", 1200),
          effect("respiratory.compliance", "add", 2),
          effect("respiratory.spo2", "add", 2),
          effect("metabolic.pao2", "add", 7),
        ],
        events: [{ type: "physiology", message: "After hemodynamic stabilization, diuresis improves fluid balance and lung mechanics." }],
        scoreChanges: [{ value: 5, reason: "Used conservative fluid removal after initial shock/resuscitation phase" }],
      },
      {
        id: "diuresis_during_shock",
        conditions: {
          all: [
            condition("findings", "contains", "diuresis_attempted"),
            condition("clinical.onVasopressors", "equals", true),
          ],
        },
        effects: [
          effect("hemodynamics.sbp", "subtract", 12),
          effect("hemodynamics.dbp", "subtract", 7),
          effect("hemodynamics.map", "subtract", 9),
          effect("renal.urineOutputMlHr", "set", 15),
        ],
        events: [{ type: "deterioration", message: "Diuresis during ongoing vasopressor-dependent shock worsens perfusion pressure." }],
        scoreChanges: [{ value: -6, reason: "Removed preload before adequate hemodynamic stabilization" }],
      },
      {
        id: "ards_6h_optimized",
        conditions: {
          all: [
            condition("findings", "contains", "reassess_6h_ards_requested"),
            condition("clinical.proned", "equals", true),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("elapsedMinutes", "set", 600),
          effect("clinical.phase", "set", "refractory_ards"),
          effect("ventilator.fio2", "set", 0.75),
          effect("ventilator.peep", "set", 14),
          effect("ventilator.plateauPressure", "set", 27),
          effect("ventilator.drivingPressure", "set", 13),
          effect("respiratory.spo2", "set", 90),
          effect("metabolic.pao2", "set", 54),
          effect("metabolic.paco2", "set", 44),
          effect("clinical.pfRatio", "set", 72),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Despite lung-protective ventilation and proning, severe hypoxemia persists: PaO₂ 54 on FiO₂ 0.75 (P/F 72). The patient remains a potential VV-ECMO candidate if refractory physiology persists.",
          },
        ],
      },
      {
        id: "ards_6h_not_proned",
        conditions: {
          all: [
            condition("findings", "contains", "reassess_6h_ards_requested"),
            condition("clinical.proned", "equals", false),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("elapsedMinutes", "set", 600),
          effect("clinical.phase", "set", "refractory_ards"),
          effect("ventilator.fio2", "set", 1),
          effect("respiratory.spo2", "set", 82),
          effect("metabolic.pao2", "set", 48),
          effect("metabolic.paco2", "set", 49),
          effect("clinical.pfRatio", "set", 48),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Severe ARDS progresses without prone positioning: SpO₂ 82% on FiO₂ 1.0 with PaO₂ 48 and worsening gas exchange.",
          },
        ],
        scoreChanges: [{ value: -12, reason: "Failed to use a high-value mortality-improving therapy in severe ARDS" }],
      },
      {
        id: "uncontrolled_ards_death",
        conditions: {
          all: [
            condition("clinical.phase", "equals", "refractory_ards"),
            condition("clinical.proned", "equals", false),
            condition("ventilator.tidalVolume", "greater_than_or_equal", 550),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("respiratory.spo2", "set", 55),
          effect("clinical.deathCause", "set", "refractory severe ARDS with persistently injurious ventilation and failure to prone"),
          effect("status", "set", "dead"),
        ],
        events: [
          {
            type: "death",
            message:
              "Refractory severe ARDS progresses despite maximal oxygen concentration; persistent injurious ventilation and failure to implement prone positioning culminate in hypoxemic arrest.",
          },
        ],
        scoreChanges: [{ value: -25, reason: "Combined failure of lung protection and evidence-based severe-ARDS escalation" }],
      },
      {
        id: "ecmo_consult_appropriate",
        conditions: {
          all: [
            condition("clinical.ecmoConsulted", "equals", true),
            condition("clinical.phase", "equals", "refractory_ards"),
            condition("clinical.pfRatio", "less_than", 80),
          ],
        },
        effects: [],
        events: [{ type: "consult", message: "The ECMO team agrees that the prolonged P/F <80 despite optimized conventional therapy warrants active VV-ECMO candidacy assessment." }],
        scoreChanges: [{ value: 10, reason: "Recognized refractory severe ARDS and involved an ECMO center before irreversible deterioration" }],
      },
  
      // -------------------------------------------------------------------------
      // ICU DAY 2 — MUCUS PLUG / HIGH PEAK PRESSURE
      // -------------------------------------------------------------------------
      {
        id: "enter_day2_mucus_plug",
        conditions: {
          all: [
            condition("findings", "contains", "advance_day2_requested"),
            condition("respiratory.intubated", "equals", true),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("elapsedMinutes", "set", 2880),
          effect("clinical.phase", "set", "mucus_plug"),
          effect("clinical.mucusPlug", "set", true),
          effect("clinical.mucusPlugResolved", "set", false),
          effect("ventilator.mode", "set", "AC/VC"),
          effect("ventilator.tidalVolume", "set", 340),
          effect("ventilator.respiratoryRate", "set", 24),
          effect("ventilator.fio2", "set", 0.5),
          effect("ventilator.peep", "set", 10),
          effect("ventilator.inspiratoryFlow", "set", 60),
          effect("ventilator.peakPressure", "set", 50),
          effect("ventilator.plateauPressure", "set", null),
          effect("respiratory.spo2", "set", 82),
          effect("hemodynamics.hr", "set", 126),
          effect("hemodynamics.sbp", "set", 108),
          effect("hemodynamics.dbp", "set", 62),
          effect("hemodynamics.map", "set", 77),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "ICU day 2: HIGH PRESSURE ALARM. SpO₂ falls to 82%, peak pressure rises from 29 to 50 cm H₂O, and exhaled VT falls markedly.",
          },
        ],
        teachingTrigger: "ventilator_deterioration",
      },
      {
        id: "mucus_plug_plateau",
        conditions: {
          all: [
            condition("clinical.mucusPlug", "equals", true),
            condition("findings", "contains", "inspiratory_hold_performed"),
          ],
        },
        effects: [
          effect("ventilator.plateauPressure", "set", 25),
          effect("ventilator.drivingPressure", "set", 15),
        ],
        events: [{ type: "finding", message: "Inspiratory hold: plateau pressure 25 cm H₂O despite peak pressure 50 cm H₂O." }],
        scoreChanges: [{ value: 8, reason: "Used plateau pressure to identify a predominantly resistive high-pressure problem" }],
      },
      {
        id: "suction_resolves_mucus_plug",
        conditions: {
          all: [
            condition("clinical.mucusPlug", "equals", true),
            condition("findings", "contains", "suction_attempt"),
          ],
        },
        effects: [
          effect("clinical.mucusPlug", "set", false),
          effect("clinical.mucusPlugResolved", "set", true),
          effect("ventilator.peakPressure", "set", 30),
          effect("ventilator.plateauPressure", "set", 24),
          effect("ventilator.drivingPressure", "set", 14),
          effect("respiratory.spo2", "set", 93),
          effect("hemodynamics.hr", "set", 104),
        ],
        events: [
          {
            type: "rescue",
            message:
              "The suction catheter initially meets resistance; a large thick mucus plug is removed. Peak pressure rapidly falls to 30 and SpO₂ recovers to 93%.",
          },
        ],
        scoreChanges: [{ value: 10, reason: "Rapidly relieved endotracheal tube/airway obstruction" }],
      },
      {
        id: "bronchoscopy_resolves_mucus_plug",
        conditions: {
          all: [
            condition("clinical.mucusPlug", "equals", true),
            condition("findings", "contains", "urgent_bronchoscopy"),
          ],
        },
        effects: [
          effect("clinical.mucusPlug", "set", false),
          effect("clinical.mucusPlugResolved", "set", true),
          effect("ventilator.peakPressure", "set", 30),
          effect("ventilator.plateauPressure", "set", 24),
          effect("respiratory.spo2", "set", 93),
        ],
        events: [{ type: "rescue", message: "Bronchoscopy removes a large mucus plug from the right-sided airways and restores ventilation." }],
        scoreChanges: [{ value: 2, reason: "Effective but slower/more invasive than immediate suction-catheter troubleshooting" }],
      },
      {
        id: "iatrogenic_pneumothorax",
        conditions: {
          all: [
            condition("clinical.mucusPlug", "equals", true),
            condition("findings", "contains", "needle_decompression_performed"),
            condition("clinical.iatrogenicPneumothorax", "equals", false),
          ],
        },
        effects: [
          effect("clinical.iatrogenicPneumothorax", "set", true),
          effect("respiratory.spo2", "subtract", 8),
          effect("hemodynamics.sbp", "subtract", 14),
          effect("hemodynamics.dbp", "subtract", 8),
          effect("hemodynamics.map", "subtract", 10),
        ],
        events: [{ type: "complication", message: "Pleural decompression in the absence of pneumothorax creates an iatrogenic right pneumothorax while the original airway obstruction persists." }],
        scoreChanges: [{ value: -15, reason: "Performed invasive pneumothorax treatment without sufficient supporting evidence" }],
      },
      {
        id: "chest_tube_resolves_iatrogenic_ptx",
        conditions: {
          all: [
            condition("clinical.iatrogenicPneumothorax", "equals", true),
            condition("findings", "contains", "chest_tube_placed"),
          ],
        },
        effects: [
          effect("clinical.iatrogenicPneumothorax", "set", false),
          effect("respiratory.spo2", "add", 5),
          effect("hemodynamics.sbp", "add", 10),
          effect("hemodynamics.dbp", "add", 5),
          effect("hemodynamics.map", "add", 7),
        ],
        events: [{ type: "rescue", message: "The iatrogenic pneumothorax is treated, but the airway obstruction still requires attention." }],
      },
      {
        id: "mucus_plug_worsens",
        conditions: {
          all: [
            condition("clinical.phase", "equals", "mucus_plug"),
            condition("clinical.mucusPlug", "equals", true),
            condition("elapsedMinutes", "greater_than_or_equal", 2887),
          ],
        },
        effects: [
          effect("respiratory.spo2", "set", 70),
          effect("hemodynamics.hr", "set", 138),
          effect("hemodynamics.sbp", "set", 86),
          effect("hemodynamics.dbp", "set", 48),
          effect("hemodynamics.map", "set", 61),
        ],
        events: [{ type: "deterioration", message: "Persistent airway obstruction produces worsening hypoxemia and hemodynamic stress." }],
        scoreChanges: [{ value: -8, reason: "Delayed relief of a life-threatening airway/ventilator obstruction" }],
      },
      {
        id: "mucus_plug_death",
        conditions: {
          all: [
            condition("clinical.phase", "equals", "mucus_plug"),
            condition("clinical.mucusPlug", "equals", true),
            condition("elapsedMinutes", "greater_than_or_equal", 2892),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("respiratory.spo2", "set", 45),
          effect("hemodynamics.hr", "set", 35),
          effect("clinical.deathCause", "set", "unrecognized persistent endotracheal/airway obstruction"),
          effect("status", "set", "dead"),
        ],
        events: [{ type: "death", message: "Persistent severe airway obstruction culminates in refractory hypoxemia and cardiac arrest." }],
        scoreChanges: [{ value: -25, reason: "Failed to resolve an immediately reversible ventilator emergency" }],
      },
      {
        id: "flow_starvation_after_plug",
        conditions: {
          all: [
            condition("clinical.mucusPlugResolved", "equals", true),
            condition("clinical.flowStarvation", "equals", false),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("clinical.phase", "set", "dyssynchrony"),
          effect("clinical.flowStarvation", "set", true),
          effect("ventilator.inspiratoryFlow", "set", 45),
          effect("respiratory.rr", "set", 30),
        ],
        events: [
          {
            type: "physiology",
            message:
              "After the obstruction is relieved, the patient remains tachypneic and appears to demand more inspiratory flow than the ventilator is providing.",
          },
        ],
      },
      {
        id: "flow_starvation_resolved_rule",
        conditions: {
          all: [
            condition("clinical.flowStarvation", "equals", true),
            condition("clinical.flowStarvationResolved", "equals", true),
          ],
        },
        effects: [
          effect("clinical.flowStarvation", "set", false),
          effect("clinical.phase", "set", "day2_recovered"),
          effect("respiratory.rr", "set", 22),
          effect("ventilator.peakPressure", "set", 28),
        ],
        events: [{ type: "rescue", message: "Patient–ventilator synchrony improves while lung-protective tidal volume is preserved." }],
      },
  
      // -------------------------------------------------------------------------
      // ICU DAY 4 — LIBERATION
      // -------------------------------------------------------------------------
      {
        id: "enter_day4_liberation",
        conditions: {
          all: [
            condition("findings", "contains", "advance_day4_requested"),
            condition("respiratory.intubated", "equals", true),
            condition("status", "equals", "critical"),
          ],
        },
        effects: [
          effect("elapsedMinutes", "set", 5760),
          effect("clinical.phase", "set", "liberation"),
          effect("ventilator.mode", "set", "AC/VC"),
          effect("ventilator.tidalVolume", "set", 340),
          effect("ventilator.respiratoryRate", "set", 16),
          effect("ventilator.fio2", "set", 0.35),
          effect("ventilator.peep", "set", 5),
          effect("ventilator.peakPressure", "set", 22),
          effect("ventilator.plateauPressure", "set", 19),
          effect("ventilator.drivingPressure", "set", 14),
          effect("respiratory.spo2", "set", 95),
          effect("respiratory.rr", "set", 18),
          effect("respiratory.compliance", "set", 38),
          effect("hemodynamics.hr", "set", 88),
          effect("hemodynamics.sbp", "set", 122),
          effect("hemodynamics.dbp", "set", 68),
          effect("hemodynamics.map", "set", 86),
          effect("clinical.onVasopressors", "set", false),
          effect("neurologic.mentalStatus", "set", "awake, follows commands"),
          effect("neurologic.gcs", "set", 15),
        ],
        events: [
          {
            type: "improvement",
            message:
              "ICU day 4: pneumonia and ARDS have improved. FiO₂ is 0.35, PEEP 5, she is hemodynamically stable, awake, and initiating breaths.",
          },
        ],
        teachingTrigger: "liberation_extubation",
      },
      {
        id: "premature_extubation_after_sbt",
        conditions: {
          all: [
            condition("clinical.extubated", "equals", true),
            condition("clinical.sbtPassed", "equals", true),
            condition("clinical.extubationReady", "equals", false),
            condition("clinical.extubationFailureRisk", "equals", false),
          ],
        },
        effects: [
          effect("clinical.extubationFailureRisk", "set", true),
          effect("respiratory.spo2", "set", 94),
          effect("respiratory.rr", "set", 23),
        ],
        events: [
          {
            type: "physiology",
            message:
              "She initially appears comfortable after extubation, but her weak cough and copious secretions remain unresolved.",
          },
        ],
        scoreChanges: [{ value: -15, reason: "Equated SBT success with extubation readiness despite inadequate airway clearance" }],
      },
      {
        id: "premature_extubation_failure",
        conditions: {
          all: [
            condition("findings", "contains", "post_extubation_reassessment"),
            condition("clinical.extubationFailureRisk", "equals", true),
            condition("clinical.reintubated", "equals", false),
          ],
        },
        effects: [
          effect("respiratory.spo2", "set", 84),
          effect("respiratory.rr", "set", 36),
          effect("neurologic.mentalStatus", "set", "fatigued but arousable"),
          effect("findings", "append", "post_extubation_secretion_failure"),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "Four hours after premature extubation, secretion retention produces tachypnea, hypoxemia, and inability to maintain airway clearance. Reintubation is indicated.",
          },
        ],
      },
      {
        id: "high_risk_extubation_nasal_cannula",
        conditions: {
          all: [
            condition("clinical.extubated", "equals", true),
            condition("clinical.extubationReady", "equals", true),
            condition("clinical.postExtubationSupport", "equals", "nasal_cannula"),
            condition("findings", "contains", "post_extubation_reassessment"),
          ],
        },
        effects: [
          effect("respiratory.rr", "set", 29),
          effect("respiratory.spo2", "set", 90),
        ],
        events: [
          {
            type: "deterioration",
            message:
              "On standard nasal cannula, increased work of breathing and borderline oxygenation develop. Escalated post-extubation support is needed.",
          },
        ],
      },
      {
        id: "successful_extubation_niv",
        conditions: {
          all: [
            condition("clinical.extubated", "equals", true),
            condition("clinical.extubationReady", "equals", true),
            condition("clinical.postExtubationSupport", "equals", "NIV"),
            condition("findings", "contains", "post_extubation_reassessment"),
          ],
        },
        effects: [
          effect("clinical.phase", "set", "case_complete"),
          effect("respiratory.spo2", "set", 96),
          effect("respiratory.rr", "set", 20),
          effect("status", "set", "survived"),
        ],
        events: [
          {
            type: "resolution",
            message:
              "Four hours after extubation she remains comfortable on prophylactic NIV. Over the next day support is weaned and she transfers from the ICU.",
          },
        ],
        scoreChanges: [{ value: 5, reason: "Completed successful liberation and risk-stratified post-extubation support" }],
      },
      {
        id: "successful_extubation_hfnc",
        conditions: {
          all: [
            condition("clinical.extubated", "equals", true),
            condition("clinical.extubationReady", "equals", true),
            condition("clinical.postExtubationSupport", "equals", "HFNC"),
            condition("findings", "contains", "post_extubation_reassessment"),
          ],
        },
        effects: [
          effect("clinical.phase", "set", "case_complete"),
          effect("respiratory.spo2", "set", 95),
          effect("respiratory.rr", "set", 21),
          effect("status", "set", "survived"),
        ],
        events: [
          {
            type: "resolution",
            message:
              "Four hours after extubation she remains stable on HFNC. She continues to improve and ultimately transfers from the ICU.",
          },
        ],
        scoreChanges: [{ value: 3, reason: "Completed successful liberation with effective post-extubation support" }],
      },
    ],
  
    teachingTopics: [
      {
        id: "acute_hypoxemic_support",
        title: "Acute hypoxemic respiratory failure: HFNC, NIV, and recognizing failure",
        discussionPrompt:
          "SpO₂ improved after noninvasive support. Why can the strategy still be failing, and what should trigger escalation to intubation?",
        explanation:
          "Success is not defined by oxygen saturation alone. Reassess trajectory, work of breathing, respiratory rate, FiO₂ requirement, gas exchange, mental status, hemodynamics, secretion burden, and ability to protect the airway. HFNC is strongly recommended by the 2026 ATS guideline for acute hypoxemic respiratory failure, whereas NIV has its strongest evidence in acute hypercapnic respiratory failure and cardiogenic pulmonary edema. NIV/CPAP remain reasonable in selected hypoxemic patients if they are closely monitored for failure.",
        physiology: [
          "Hypoxemic respiratory failure in pneumonia/ARDS is dominated by V/Q mismatch and shunt; simply increasing FiO₂ may not correct the underlying physiology.",
          "HFNC provides high flow, more reliable FiO₂, humidification, dead-space washout, and modest positive airway pressure.",
          "Large spontaneous tidal volumes and persistent respiratory effort during NIV can signal ongoing injurious respiratory drive even if SpO₂ improves.",
          "A rising PaCO₂ can be ominous when an initially hypocapnic, severely tachypneic patient is tiring.",
          "ROX can aid risk stratification but should not replace bedside assessment or become a single mandatory intubation threshold.",
        ],
        nextPrompt:
          "What bedside change would convince you that continued HFNC/NIV has become more dangerous than proceeding to intubation?",
        evidence: [
          {
            title: "Noninvasive Respiratory Support for Adult Patients with Acute Respiratory Failure: Official ATS Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2026,
            lastChecked: "2026-08-19",
          },
          {
            title: "High-Flow Oxygen through Nasal Cannula in Acute Hypoxemic Respiratory Failure (FLORALI)",
            source: "New England Journal of Medicine",
            year: 2015,
            lastChecked: "2026-08-19",
          },
          {
            title: "ROX index validation literature for HFNC failure in pneumonia",
            source: "American Journal of Respiratory and Critical Care Medicine / related validation studies",
            year: 2019,
            lastChecked: "2026-08-19",
          },
          {
            title: "RENOVATE randomized trial of noninvasive respiratory support strategies",
            source: "JAMA",
            year: 2025,
            lastChecked: "2026-08-19",
          },
        ],
      },
      {
        id: "peri_intubation_physiology",
        title: "The physiologically difficult intubation",
        discussionPrompt:
          "Why can a critically ill patient become profoundly hypotensive immediately after induction and positive-pressure ventilation?",
        explanation:
          "Intubation is a cardiopulmonary intervention. Induction can reduce sympathetic tone and vascular tone; positive intrathoracic pressure can reduce venous return and alter RV/LV loading. The goal is not a ritual fluid bolus but identification and optimization of the physiology actually present. Contemporary evidence supports advanced noninvasive preoxygenation with HFNC or NIV to reduce peri-intubation hypoxemia.",
        physiology: [
          "Induction → sympathetic tone ↓ and vasodilation → MAP ↓",
          "Positive intrathoracic pressure ↑ → venous return ↓",
          "Severe hypoxemia + shock reduce physiologic reserve for even brief apnea or hypotension",
          "Vasopressor support is appropriate when true shock/hypotension is present; routine large pre-intubation fluid boluses have not shown consistent benefit.",
        ],
        nextPrompt:
          "Before another ICU intubation, what findings should make you prepare hemodynamic support before induction rather than react afterward?",
        evidence: [
          {
            title: "Noninvasive Ventilation for Preoxygenation during Emergency Intubation (PREOXI)",
            source: "New England Journal of Medicine",
            year: 2024,
            lastChecked: "2026-08-19",
          },
          {
            title: "Noninvasive Respiratory Support for Adult Patients with Acute Respiratory Failure: Official ATS Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2026,
            lastChecked: "2026-08-19",
          },
          {
            title: "Randomized trial of an IV fluid bolus to prevent cardiovascular collapse during tracheal intubation",
            source: "JAMA",
            year: 2022,
            lastChecked: "2026-08-19",
          },
        ],
      },
      {
        id: "initial_ventilator_setup",
        title: "Initial mechanical ventilation: protect the lung from the first breath",
        discussionPrompt:
          "This patient weighs 105 kg but is only 165 cm tall. What body weight determines tidal volume, and what ventilator variables should be reassessed immediately after intubation?",
        explanation:
          "Tidal volume should be based on predicted body weight, which approximates lung size through height and sex rather than actual body mass. For established ARDS, start near 6 mL/kg PBW and generally remain within a 4–8 mL/kg PBW lung-protective range while targeting plateau pressure <30 cm H₂O. Volume- and pressure-controlled modes can both be used if the resulting tidal volumes, pressures, gas exchange, and patient interaction are acceptable.",
        physiology: [
          "Female PBW ≈ 45.5 + 2.3 × inches over 60; at 5'5\" PBW is ~57 kg.",
          "6 mL/kg PBW ≈ 340 mL—not 630 mL based on her 105-kg actual weight.",
          "Peak pressure = resistive pressure + elastic pressure + PEEP.",
          "Plateau pressure approximates end-inspiratory alveolar pressure when flow is zero and the patient is passive enough for measurement.",
          "Driving pressure = plateau pressure − PEEP; it is a useful risk/physiology marker but not a validated independent treatment target with one magic cutoff.",
        ],
        nextPrompt:
          "If the PaCO₂ looks better after increasing VT but plateau pressure rises to 38 cm H₂O, which result should drive your next decision?",
        evidence: [
          {
            title: "Ventilation with Lower Tidal Volumes as Compared with Traditional Tidal Volumes for Acute Lung Injury and ARDS (ARDSNet ARMA)",
            source: "New England Journal of Medicine",
            year: 2000,
            lastChecked: "2026-08-19",
          },
          {
            title: "Mechanical Ventilation in Adult Patients with ARDS: Official ATS/ESICM/SCCM Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2017,
            lastChecked: "2026-08-19",
          },
          {
            title: "An Update on Management of Adult Patients with ARDS: Official ATS Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2024,
            lastChecked: "2026-08-19",
          },
        ],
      },
      {
        id: "global_ards_definition",
        title: "Diagnosing ARDS using the Global Definition",
        discussionPrompt:
          "Does this patient meet modern ARDS criteria, what is the P/F ratio, and could she have met ARDS criteria before intubation?",
        explanation:
          "The Global Definition retains the syndrome concept of acute hypoxemic respiratory failure after a predisposing insult, bilateral loss of aerated lung, and pulmonary edema not primarily explained by cardiogenic edema or fluid overload. It expands diagnosis to nonintubated patients receiving HFNO ≥30 L/min or qualifying NIV/CPAP support, allows S/F ratio use when SpO₂ ≤97%, and permits lung ultrasound to identify bilateral loss of aeration when performed by trained clinicians.",
        physiology: [
          "Timing: acute onset/worsening within 1 week of a known insult or new/worsening respiratory symptoms.",
          "Imaging: bilateral opacities/loss of aeration on CXR, CT, or appropriately performed lung ultrasound, not fully explained by effusions, collapse, or nodules.",
          "Origin: respiratory failure not exclusively or primarily explained by cardiogenic pulmonary edema or fluid overload.",
          "Nonintubated ARDS can be diagnosed on HFNO ≥30 L/min when the remaining criteria are met.",
          "P/F = PaO₂ ÷ FiO₂ as a fraction; 92 ÷ 0.80 = 115.",
          "Intubated severity: mild >200–300, moderate >100–200, severe ≤100.",
        ],
        nextPrompt:
          "What information would make you reconsider ARDS and pursue cardiogenic edema, isolated atelectasis, or another dominant diagnosis instead?",
        evidence: [
          {
            title: "A New Global Definition of Acute Respiratory Distress Syndrome",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2024,
            lastChecked: "2026-08-19",
          },
        ],
      },
      {
        id: "severe_ards_management",
        title: "Severe ARDS: interventions that change outcomes versus interventions that change the monitor",
        discussionPrompt:
          "P/F is now ~85 despite lung-protective ventilation. Which interventions have the strongest outcome evidence, which are conditional, and which are mainly rescue measures?",
        explanation:
          "The evidence hierarchy matters. Low-VT/low-plateau ventilation and prolonged prone positioning are foundational outcome-improving therapies. The 2024 ATS update conditionally supports corticosteroids, higher PEEP without prolonged recruitment maneuvers in moderate-to-severe ARDS, selected early neuromuscular blockade in severe ARDS, and VV-ECMO in selected severe ARDS. Inhaled pulmonary vasodilators can improve oxygenation but should generally be viewed as rescue/bridge therapies rather than mortality-improving definitive treatment.",
        physiology: [
          "Proning improves dorsal recruitment, ventilation-perfusion matching, and distribution of lung stress; PROSEVA used prolonged sessions in severe ARDS.",
          "After initial shock/resuscitation, conservative fluid management can improve lung function and ventilator-free/ICU-free days; this does not mean withholding needed resuscitation during shock.",
          "Higher PEEP may benefit selected moderate-to-severe ARDS but must be balanced against overdistension and hemodynamic effects.",
          "Prolonged aggressive recruitment maneuvers are not recommended and can cause hemodynamic harm.",
          "ACURASYS and ROSE explain why continuous neuromuscular blockade is a contextual intervention rather than an automatic treatment for every severe-ARDS patient.",
          "Steroids are conditionally recommended in ARDS; the ideal agent/dose/duration is not one universally mandated regimen.",
          "EOLIA-level refractory hypoxemia should prompt timely ECMO-center consultation before irreversible deterioration.",
        ],
        nextPrompt:
          "Which button in this case gave the prettiest SpO₂ response without strong evidence of mortality benefit, and which treatment mattered even if the immediate SpO₂ change was modest?",
        evidence: [
          {
            title: "An Update on Management of Adult Patients with ARDS: Official ATS Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2024,
            lastChecked: "2026-08-19",
          },
          { title: "Prone Positioning in Severe Acute Respiratory Distress Syndrome (PROSEVA)", source: "New England Journal of Medicine", year: 2013, lastChecked: "2026-08-19" },
          { title: "Comparison of Two Fluid-Management Strategies in Acute Lung Injury (FACTT)", source: "New England Journal of Medicine", year: 2006, lastChecked: "2026-08-19" },
          { title: "Neuromuscular Blockers in Early Acute Respiratory Distress Syndrome (ACURASYS)", source: "New England Journal of Medicine", year: 2010, lastChecked: "2026-08-19" },
          { title: "Early Neuromuscular Blockade in the Acute Respiratory Distress Syndrome (ROSE)", source: "New England Journal of Medicine", year: 2019, lastChecked: "2026-08-19" },
          { title: "Dexamethasone Treatment for the Acute Respiratory Distress Syndrome (DEXA-ARDS)", source: "Lancet Respiratory Medicine", year: 2020, lastChecked: "2026-08-19" },
          { title: "Alveolar Recruitment for Acute Respiratory Distress Syndrome Trial (ART)", source: "JAMA", year: 2017, lastChecked: "2026-08-19" },
          { title: "Extracorporeal Membrane Oxygenation for Severe Acute Respiratory Distress Syndrome (EOLIA)", source: "New England Journal of Medicine", year: 2018, lastChecked: "2026-08-19" },
        ],
      },
      {
        id: "ventilator_deterioration",
        title: "The crashing ventilated patient: DOPE, peak versus plateau, and dyssynchrony",
        discussionPrompt:
          "Peak pressure suddenly rises to 50 cm H₂O and SpO₂ falls. What should you do before ordering remote imaging, and what does a plateau pressure of 25 tell you?",
        explanation:
          "Sudden ventilator deterioration should trigger immediate bedside assessment. DOPE—displacement, obstruction, pneumothorax, equipment—is a useful emergency framework. The peak-to-plateau relationship then localizes mechanics: a large peak–plateau gradient suggests increased airway resistance; elevation of both peak and plateau suggests increased elastic load/decreased compliance. Waveforms add information about patient demand, auto-PEEP, triggering, cycling, and breath stacking.",
        physiology: [
          "Peak pressure = resistive + elastic + PEEP components.",
          "Peak 50 with plateau 25 → marked resistive pressure: mucus/ETT obstruction, bronchospasm, kink, or high flow-related resistance.",
          "Peak 50 with plateau 40 → compliance/chest-wall problem: worsening ARDS, edema, pneumothorax, abdominal hypertension, severe chest-wall restriction.",
          "Bilateral lung sliding decreases the likelihood of a large tension pneumothorax but does not replace the complete clinical assessment.",
          "Flow starvation: patient inspiratory demand exceeds delivered flow; in volume control, increasing inspiratory flow or selecting an appropriate pressure-targeted strategy can improve synchrony without increasing VT.",
          "Double triggering can stack two breaths and defeat a nominally lung-protective set VT; ineffective triggering and auto-PEEP are especially common when intrinsic PEEP or weak effort creates a trigger threshold problem.",
        ],
        nextPrompt:
          "If peak pressure were 50 and plateau pressure 42 instead, how would your differential and first bedside actions change?",
        evidence: [
          {
            title: "Troubleshooting Problems in the Ventilated Patient",
            source: "ATS Scholar",
            year: 2020,
            lastChecked: "2026-08-19",
          },
          {
            title: "Faculty evidence card: equation of motion and patient–ventilator interaction",
            source: "Critical Rounds editorial synthesis",
            year: 2026,
            lastChecked: "2026-08-19",
          },
        ],
      },
      {
        id: "liberation_extubation",
        title: "Ventilator liberation: SBT success is not the same as extubation readiness",
        discussionPrompt:
          "She passes an SBT. What additional questions must be answered before removing the endotracheal tube, and what support should follow extubation in a high-risk patient?",
        explanation:
          "A spontaneous breathing trial tests whether the patient can sustain spontaneous ventilation with minimal support. Extubation additionally requires adequate airway protection, mental status, cough, secretion handling, and assessment for selected upper-airway concerns. The 2026 ATS guideline recommends risk-stratified post-extubation support: HFNC for lower-risk patients and NIV for higher-risk patients to reduce reintubation.",
        physiology: [
          "Question 1: Is the underlying disease improving enough to attempt liberation?",
          "Question 2: Can the patient sustain spontaneous breathing? The SBT primarily addresses this.",
          "Question 3: Can the patient protect and maintain the airway after tube removal? Cough, secretions, mental status, and airway patency matter.",
          "Low-level pressure-support SBT and T-piece SBT are both reasonable; do not turn SBT method into a false single-answer rule.",
          "High-risk post-extubation patients benefit from planned noninvasive support rather than waiting for established post-extubation respiratory failure.",
        ],
        nextPrompt:
          "What patient characteristics make prophylactic NIV more attractive than standard oxygen alone after extubation?",
        evidence: [
          {
            title: "Noninvasive Respiratory Support for Adult Patients with Acute Respiratory Failure: Official ATS Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine",
            year: 2026,
            lastChecked: "2026-08-19",
          },
          {
            title: "Pressure Support versus T-Piece Ventilation for Spontaneous Breathing Trials",
            source: "JAMA",
            year: 2019,
            lastChecked: "2026-08-19",
          },
          {
            title: "Liberation from Mechanical Ventilation in Critically Ill Adults: ATS/ACCP Clinical Practice Guideline",
            source: "American Journal of Respiratory and Critical Care Medicine / CHEST",
            year: 2017,
            lastChecked: "2026-08-19",
          },
        ],
      },
    ],
  };