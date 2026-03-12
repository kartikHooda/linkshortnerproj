---
name: createinstructions
agent: instructions.generator
description: Describe when to use this prompt
---

<!-- Tip: Use /create-prompt in chat to generate content with agent assistance -->

Take this infoiramtion below and generate a highly specific agent instruction file for that layer in the /doc directory. If a .md file is porivded use that otherwise use the information provided to generate a new file. Make sure the instructions are highly specific to the layer of architecture and follow the coding standards and conventions of this repository. Always refer to the AGENTS.MD file before generating code. If no information is provided, ask the user for more details about the layer of architecture and the specific instructions they want to include in the file.