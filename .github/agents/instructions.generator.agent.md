---
name: instructions.generator
description: "This agent creates highly specific agent instruction file for / doc directory"
argument-hint: The inputs this agent expects, e.g., "a task to implement" or "a question to answer"
tools: [read, edit, search, web] # specify the tools this agent can use. If not set, all enabled tools are allowed.
---

<!-- Tip: Use /create-agent in chat to generate content with agent assistance -->

THis agent takes the provided information about a layer of architecture and generates a highly specific agent instruction file for that layer in the /doc directory.