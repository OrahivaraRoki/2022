---
featureId: winforms-expert
description: The coding agent now includes special instructions for WinForms development, crafted by experts on the team.
title: WinForms Expert agent
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


The WinForms Expert agent is a comprehensive guide that helps you tackle the nuanced challenges of WinForms development. It covers several critical areas:

**Designer code vs. regular code**: WinForms projects have two distinct code contexts - designer-generated serialization code and modern business logic. The agent knows which C# features you can use in each context.

**Modern .NET patterns**: The agent is fully updated for .NET 8-10, including:

- MVVM data binding patterns with the Community Toolkit.
- Async/await patterns with the right InvokeAsync overloads.
- Dark mode support and high-DPI awareness.
- Nullable reference types (NRTs) in the right places.

**Layout best practices**: Get guidance on using *TableLayoutPanel* and *FlowLayoutPanel* for responsive, DPI-aware layouts that work across different screen sizes and scaling factors.

**CodeDOM serialization management**: Learn critical rules for property serialization in the WinForms designer, so you can avoid common pitfalls with `[DefaultValue]` attributes and `ShouldSerialize*()` methods.

**Exception handling**: Use proper patterns for async event handlers and application-level exception handling to prevent process crashes.

The agent's instructions are detailed, covering everything from control naming conventions to accessibility requirements. It's like having a senior WinForms architect review every line of your code.
