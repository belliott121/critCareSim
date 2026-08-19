# Deterministic Simulation Engine

Patient state is a plain serializable object. Actions and rules are declarative data. Effects use an allow-listed set of operations (`set`, `add`, `subtract`, `append`, `remove`) and dot-separated paths; executable strings and `eval()` are prohibited.

An action consumes virtual minutes, applies its base effects, records structured findings, and then evaluates case rules in stable definition order. Conditions support `all`, `any`, equality, comparison, and array membership. Each rule may fire once or repeatedly, as authored. Time rules are evaluated after every action whose time cost crosses their threshold.

The engine returns a complete result rather than mutating its input: `newState`, `events`, `triggeredRules`, `scoreChanges`, and `teachingTriggers`. The UI may pause progression, but pausing never changes physiology. Every authored high-impact pathway needs a unit test.

