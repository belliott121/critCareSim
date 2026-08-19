function getAirwayKind(respiratory) {
  if (respiratory.intubated || respiratory.oxygenDevice === "endotracheal tube") return "ett";
  const device = respiratory.oxygenDevice?.toLowerCase() || "";
  if (device.includes("bipap") || device.includes("noninvasive")) return "bipap";
  if (device.includes("high-flow") || device.includes("hfnc")) return "hfnc";
  if (device.includes("nonrebreather")) return "nonrebreather";
  return "none";
}

function OxygenInterface({ kind }) {
  if (kind === "nonrebreather") return <g className="oxygen-interface nrb-interface"><path className="mask-strap" d="M119 84 C92 83 78 94 72 112 M121 84 C150 83 164 94 170 112" /><path className="mask" d="M103 77 Q121 68 139 77 L143 104 Q121 119 99 104 Z" /><path className="mask-highlight" d="M106 80 Q121 75 136 80" /><path className="oxygen-tube" d="M139 101 C164 116 162 150 192 165 C214 176 226 204 218 235" /><path className="reservoir-bag" d="M189 164 Q210 159 221 178 L225 216 Q207 229 190 215 L184 180 Z" /></g>;
  if (kind === "hfnc") return <g className="oxygen-interface hfnc-interface"><path className="cannula" d="M103 88 Q121 96 139 88 M113 90 L113 82 M129 90 L129 82" /><path className="oxygen-tube hfnc-tube" d="M104 89 C83 98 70 117 72 150 C73 180 43 191 37 231 M138 89 C158 99 169 117 168 145" /></g>;
  if (kind === "bipap") return <g className="oxygen-interface bipap-interface"><path className="mask-strap" d="M103 73 L83 91 M139 73 L159 91 M101 105 L82 100 M141 105 L160 100" /><path className="bipap-mask" d="M104 70 Q121 62 138 70 L146 102 Q121 119 96 102 Z" /><circle className="mask-port" cx="121" cy="98" r="7" /><path className="vent-tube" d="M127 102 C151 122 181 121 204 144 S238 194 229 236" /></g>;
  if (kind === "ett") return <g className="oxygen-interface ett-interface"><path className="ett-tape" d="M96 87 Q121 77 146 87 L143 99 Q121 92 99 99 Z" /><path className="ett" d="M121 83 L121 112 C121 125 135 130 151 132" /><rect className="ett-connector" x="149" y="126" width="15" height="12" rx="3" /><path className="vent-tube" d="M163 132 C194 126 216 147 218 174 S239 210 230 239" /></g>;
  return null;
}

function PatientIllustration({ state, airwayKind }) {
  const respiratoryRate = state.respiratory.intubated ? state.ventilator.respiratoryRate || state.respiratory.rr : state.respiratory.rr;
  const breathSeconds = Math.max(1.1, Math.min(4, 60 / Math.max(respiratoryRate, 1)));
  return <svg className={`patient-illustration airway-${airwayKind}`} style={{ "--breath-duration": `${breathSeconds}s` }} viewBox="0 0 480 390" role="img" aria-labelledby="patient-illustration-title patient-illustration-description">
    <title id="patient-illustration-title">Patient in a critical care bed</title><desc id="patient-illustration-description">{`Patient shown with ${state.respiratory.oxygenDevice}, breathing at ${respiratoryRate} breaths per minute.`}</desc>
    <defs><linearGradient id="mattress" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d3dad5" /><stop offset="1" stopColor="#7e8d87" /></linearGradient><linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b98169" /><stop offset=".55" stopColor="#98624f" /><stop offset="1" stopColor="#704437" /></linearGradient><linearGradient id="gown" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#729b91" /><stop offset="1" stopColor="#3e665e" /></linearGradient><linearGradient id="blanket" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#68867e" /><stop offset="1" stopColor="#294941" /></linearGradient><filter id="soft-shadow"><feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#000" floodOpacity=".4" /></filter></defs>
    <g className="bed" filter="url(#soft-shadow)"><path className="bed-frame" d="M48 96 Q48 63 78 55 H402 Q432 63 432 96 L449 344 H31 Z" /><path className="mattress" d="M64 88 Q64 70 84 68 H396 Q416 70 416 88 L427 331 H53 Z" /><path className="pillow" d="M137 72 Q240 44 343 72 L331 157 Q240 178 149 157 Z" /><path className="rail rail-left" d="M41 177 L25 303 Q25 319 42 319" /><path className="rail rail-right" d="M439 177 L455 303 Q455 319 438 319" /></g>
    <g className={`patient ${state.status === "peri_arrest" ? "patient-unstable" : ""}`} transform="translate(119 0)">
      <g className="patient-head-group"><path className="hair" d="M91 72 Q95 31 121 27 Q153 30 155 74 L144 63 Q119 42 96 66 Z" /><ellipse className="ear" cx="91" cy="81" rx="8" ry="13" /><ellipse className="ear" cx="151" cy="81" rx="8" ry="13" /><path className="face" d="M94 61 Q121 38 148 61 L146 91 Q141 120 121 127 Q101 120 96 91 Z" /><path className="brow" d="M103 70 Q110 66 116 70 M126 70 Q133 66 140 70" /><path className="eye" d="M104 76 Q110 79 116 76 M126 76 Q132 79 138 76" /><path className="nose" d="M121 75 L117 88 L123 89" /><path className="mouth" d="M112 100 Q121 103 130 100" /><path className="neck" d="M105 117 L103 145 H139 L137 117" /></g>
      <g className="torso-breathing"><path className="shoulders" d="M103 132 Q74 139 59 170 L43 255 H199 L183 170 Q168 139 139 132 Z" /><path className="gown" d="M104 133 Q121 145 138 133 Q169 139 181 170 L191 270 H51 L61 170 Q73 139 104 133 Z" /><path className="gown-neck" d="M104 133 Q121 158 138 133" /><path className="gown-fold" d="M83 159 Q98 195 90 249 M159 159 Q144 195 152 249" /><g className="ecg-leads"><circle cx="91" cy="180" r="6" /><circle cx="151" cy="180" r="6" /><path d="M91 186 C90 215 74 224 70 260 M151 186 C152 215 168 224 172 260" /></g></g>
      <path className="arm arm-left" d="M64 164 Q44 211 58 281 Q61 295 75 288 L87 276 L84 179 Z" /><path className="arm arm-right" d="M178 164 Q198 211 184 281 Q181 295 167 288 L155 276 L158 179 Z" /><path className="blanket" d="M49 247 Q121 225 193 247 L214 343 H28 Z" /><path className="blanket-fold" d="M46 270 Q121 251 196 270 M61 302 Q121 287 183 302" /><OxygenInterface kind={airwayKind} />
    </g>
  </svg>;
}

export default function PatientBay({ state }) {
  const unstable = state.status === "peri_arrest";
  const airwayKind = getAirwayKind(state.respiratory);
  return <section className={`patient-bay panel ${unstable ? "alarm" : ""}`}><div className="room-label">BED 07 <span>MICU</span></div><div className="patient-scene"><PatientIllustration state={state} airwayKind={airwayKind} /></div><div className="patient-status"><span className={`status-pulse ${unstable ? "danger" : ""}`} />{unstable ? "Peri-arrest • profound shock" : `${state.neurologic.mentalStatus} • severe respiratory distress`}</div><div className="oxygen-label">O₂ · {state.respiratory.oxygenDevice}</div></section>;
}
