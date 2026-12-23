---
name: explain-code
description: Explain how a file or function works to someone new to it. Use when the user asks how code works, what it does, or to be walked through it.
argument-hint: "[file or function]"
---

Explain: $ARGUMENTS

1. Read the code and the places that call it.
2. Open with one sentence: what it is for, from the caller's point of view.
3. Trace one concrete input through to its output, citing `file:line`.
4. End with the one thing most likely to surprise someone changing it.

Explain only; don't edit. If the code contradicts its own comments, say so.
