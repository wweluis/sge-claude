Summarize the file or module specified in $ARGUMENTS in the context of this ERP system.

Structure the summary as follows:

**Purpose**
One or two sentences on what this file/module does and why it exists in the system.

**Exposed interface**
- If it is a controller or routes file: list each endpoint (method + path + required role)
- If it is a service: list each public method with its input and return type
- If it is a repository: list each query method and what it fetches/mutates
- If it is a schema: list the validated fields and key constraints
- For other files: describe the exported functions, classes, or constants

**Key decisions**
Bullet points covering non-obvious implementation choices, constraints, or business rules encoded in this file that would not be obvious from reading the code superficially.

**Dependencies**
What other modules, middleware, or external libraries this file directly depends on. Skip standard library imports.

Keep the summary concise. Do not repeat information that is self-evident from names or types.
