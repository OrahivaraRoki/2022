---
featureId: winforms-expert
description: 编码代理现在包含 WinForms 开发的特殊说明，由团队中的专家精心制作。
title: WinForms 专家代理
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


WinForms 专家代理是一个全面的指南，可帮助你解决 WinForms 开发的细微挑战。 它涵盖几个关键领域：

**设计器代码与常规代码**：WinForms 项目具有两个不同的代码上下文：设计器生成的序列化代码和新式业务逻辑。 代理知晓可在每个上下文中使用哪些 C# 功能。

**新式 .NET 模式**：代理已针对 .NET 8-10 进行完全更新，包括：

- 使用社区工具包的 MVVM 数据绑定模式。
- 使用正确的 InvokeAsync 重载的 Async/await 模式。
- 深色模式支持和高 DPI 感知。
- 在正确的位置放置可为 Null 的引用类型 (NRT)。

**布局最佳做法**：获取有关使用 *TableLayoutPanel* 和 *FlowLayoutPanel* 的指南，这些布局适用于不同屏幕尺寸和比例因子的响应式 DPI 感知布局。

**CodeDOM 序列化管理**：了解 WinForms 设计器中属性序列化的关键规则，这样就可以避免使用 `[DefaultValue]` 属性和 `ShouldSerialize*()` 方法的常见陷阱。

**异常处理**：为异步事件处理程序和应用程序级异常处理使用适当的模式，以防止进程崩溃。

代理的说明很详细，涵盖从控件命名约定到辅助功能要求的所有内容。 这就像让一位资深 WinForms 架构师审查你的每一行代码。
