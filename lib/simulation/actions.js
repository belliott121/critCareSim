export function getAction(caseDefinition, actionId) {
  return caseDefinition.actions.find((action) => action.id === actionId);
}

