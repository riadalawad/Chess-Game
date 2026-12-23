
## PNP LTD PROGRAMMING STANDARD

### TABLE OF CONTENTS
- TABLE OF CONTENTS
- GLOSSARY AND SCHOLASTICS
- 1. Naming conventions
- 2. Formatting
- 3. DevOps and source control
- 4. Accessibility best
- 5. Plagiarism and AI

### GLOSSARY AND SCHOLASTICS
- objects* - refer to dynamic constructs such as classes, hashmaps, dictionaries, and other reference-type dynamically stored instances
- slanted apostrophes* - refers to `` (for JavaScript only)
- nomenclature* - refers to variable taxonomy and naming conventions

### 1. Naming conventions
- all constants must be in uppercase snakecase
- all variables must be in camelcase
- objects* and methods must be labelled in camelcase
- static objects* and methods must be labelled in uppercase snakecase
- counter variables must be constant and in uppercase snakecase
- accumulator and sentinel* variables must be variable and in camelcase
- use appropriate variable names
    - labels should ideally be of this format: `verbNounAdjective` or `verbAdjectiveNoun` (use only one of the two formats throughout the entirety of this Git)
    - avoid using too many words in labels (e.g. instead of `checkIfTheSkyIsFallingApart` use `isSkyCollapsing`)
    - labels should be minimal, precise and informative (e.g. instead of `prsn` use `parseNum`)
    - use shortforms or mnemonics (either recognised across the industry or ones explicitly mentioned in the style guide) for longer words (e.g. instead of `makeIntoString` use `makeStr` or `stringify`)
    - use underscores `_` before a variable or label to distinguish visually between private and public attributes and methods (not just the `#` symbol to enforce encapsulation)
    - use double underscores `__` before a variable or label to distinguish visually between static and non-static attributes and methods
    - naming patterns must therefore be kept consistent throughout the entire Git
- always proofread for any inconsistent nomenclature*

### 2. Formatting
- for each method, use slanted apostrophes* (for JavaScript only) to describe the logic and purpose behind such method (as a substitute for comments)
- use comments sparingly for the purposes of
    - explaining more complex and chunky one-line code (on the same line, not previous or proximal lines)
    - explaining more complex and chunky multiline blocks of code (now on a previous line)
    - simulate code auditing during unit tests (must be removed before committing)
    - commenting out code that is causing bugs or code that you intend on using later
- refer to the naming conventions above to minimise the need for comments
- set the tab indentation size to 4 across all individual workspaces where this Git is stationed
- use a semicolon at the end of each line of code

### 3. DevOps and source control
- (to be continued)