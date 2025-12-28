---
featureId: winforms-expert
description: 編碼代理程式現在包含由團隊專家打造的 WinForms 開發的特殊指示。
title: WinForms Expert 代理程式
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


WinForms Expert 代理程式是完整的指南，協助您因應 WinForms 開發中細微的挑戰。 其中涵蓋了幾個關鍵領域：

**設計工具程式碼與一般程式碼**：WinForms 專案有兩種截然不同的程式碼內容 - 設計工具產生的序列化程式碼與現代商務邏輯。 代理程式知道您可以在兩種內容中使用的 C# 功能。

**現代 .NET 模式**：已針對 .NET 8-10 完整更新代理程式，包括：

- 使用社群工具組進行 MVVM 資料繫結模式。
- Async/await 模式搭配正確的 InvokeAsync 多載。
- 深色模式支援及高 DPI 感知。
- 位於正確位置的可為 Null 的參考型別 (NRT)。

**版面配置最佳做法**：使用 *TableLayoutPanel* 和 *FlowLayoutPanel* 建立指南，提供跨不同螢幕大小和縮放比例的回應式 DPI 感知版面配置。

**CodeDOM 序列化管理**：學習 WinForms 設計工具中屬性序列化的關鍵規則，避免 `[DefaultValue]` 屬性和 `ShouldSerialize*()` 方法的常見陷阱。

**例外狀況處理**：針對非同步事件處理常式和應用程式層級的例外狀況處理使用適當的模式，以防止程序損毀。

代理程式的指示非常詳細，涵蓋從控制命名慣例到協助工具需求的所有內容。 就像是請了一位資深 WinForms 架構師檢閱您的每一行程式碼。
