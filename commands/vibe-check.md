---
description: Check this app for open databases, exposed keys and missing logins
argument-hint: [folder]
---

Run this, with `$ARGUMENTS` as the folder if it is given, otherwise `.`:

```
python "${CLAUDE_PLUGIN_ROOT}/vibe_check.py" <folder>
```

Exit code 1 only means that it found something serious.

For each finding, read the code around it and decide if it is real or a false alarm. Then tell the user, most serious first: what a stranger could do with it, and the smallest fix. Never show a secret value.

Don't change anything until the user says yes. After a fix, run the check again and make sure the app still works. If a key was exposed, the user has to replace it themselves, because removing it from the code is not enough.
