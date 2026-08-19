export function cloneState(state) {
  return structuredClone(state);
}

export function getAtPath(object, path) {
  return path.split(".").reduce((value, key) => value?.[key], object);
}

export function setAtPath(object, path, value) {
  const keys = path.split(".");
  const lastKey = keys.pop();
  const parent = keys.reduce((value, key) => value[key], object);
  parent[lastKey] = value;
}

