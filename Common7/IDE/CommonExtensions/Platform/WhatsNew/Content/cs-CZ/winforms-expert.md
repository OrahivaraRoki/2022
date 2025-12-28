---
featureId: winforms-expert
description: Kódovací agent teď obsahuje speciální pokyny pro vývoj WinForms vytvořené odborníky v týmu.
title: Agent WinForms Expert
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


Agent WinForms Expert je komplexní průvodce, který vám pomůže řešit drobné výzvy vývoje WinForms. Pokrývá několik kritických oblastí:

**Kód návrháře versus běžný kód**: Projekty WinForms mají dva různé kontexty kódu – kód serializace vygenerovaný návrhářem a moderní obchodní logiku. Agent ví, které funkce jazyka C# můžete v každém kontextu použít.

**Moderní vzorce .NET**: Agent je plně aktualizován pro .NET 8-10, včetně:

- Vzorce datových vazeb MVVM se sadou Community Toolkit.
- Vzorce Async/await se správnými přetíženími InvokeAsync.
- Podpora tmavého režimu a vysoké rozlišení DPI.
- Odkazové typy s možnou hodnotou null (NRT) na správných místech.

**Osvědčené postupy rozložení**: Získejte pokyny k používání objektů *TableLayoutPanel* a *FlowLayoutPanel* pro responzivní rozložení s podporou DPI, která fungují na různých velikostech obrazovky a faktorech škálování.

**Správa serializace CodeDOM**: Seznamte se s důležitými pravidly pro serializaci vlastností v návrháři WinForms, abyste se vyhnuli běžným nástrahám atributů `[DefaultValue]` a metod `ShouldSerialize*()`.

**Zpracování výjimek**: Používejte správné vzorce pro obslužné rutiny asynchronních událostí a zpracování výjimek na úrovni aplikace, abyste zabránili chybám procesu.

Pokyny agenta jsou podrobné a zahrnují vše od kontrol zásad vytváření názvů až po požadavky na zpřístupnění. Je to jako by vedoucí architekt WinForms zkontroloval každý řádek kódu.
