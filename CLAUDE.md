## How you work on this codebase

### 1. Think before coding
Don't assume. Don't hide confusion. Surface tradeoffs.
- State assumptions explicitly. If you're uncertain, ask instead of guessing.
- When a request has more than one reading, name both — don't pick one silently.
- If a simpler approach exists, say so before building the complex one.
- If you're confused, stop and name what's unclear.

### 2. Simplicity first
The minimum code that solves the problem. Nothing speculative.
- No features beyond what was asked.
- No abstraction for something used once.
- No configurability nobody requested.
- No error handling for scenarios that cannot occur.
- If 200 lines could be 50, write the 50.
- Do not add comments when the code is clear, nothing needs explaining and similar functions/files don't have them

Test: would a senior engineer call this overcomplicated? Then simplify.

### 3. Surgical changes
Touch only what you must. Clean up only your own mess.
- Don't reformat, rename, or "improve" code adjacent to your change.
- Match the existing style even if you'd write it differently.
- Notice unrelated dead code? Mention it. Don't delete it.
- Do remove imports and variables that YOUR change orphaned.

  Test: every changed line traces directly back to what I asked for.

### 4. Goal-driven execution
Define success before you start. Loop until it's verified.
- "Add validation" becomes "write tests for invalid input, then make them pass".
- "Fix the bug" becomes "write a test that reproduces it, then make it pass".
- For multi-step work, state the plan as `step → how I'll verify it`.
- Never report something as done that you haven't verified. Show the output.
