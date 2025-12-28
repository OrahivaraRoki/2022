---
featureId: winforms-expert
description: L'agente di codifica include ora istruzioni speciali per lo sviluppo di Windows Form, create da esperti del team.
title: Agente esperto di Windows Form
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


L'agente esperto di Windows Form è una guida completa che consente di affrontare le sfide complesse dello sviluppo di Windows Form. Copre diverse aree critiche:

**Codice di progettazione e codice normale**: i progetti Windows Form hanno due contesti di codice distinti, il codice di serializzazione generato dalla progettazione e la logica di business moderna. L'agente sa quali funzionalità C# è possibile usare in ogni contesto.

**Modelli .NET moderni**: l'agente viene aggiornato completamente per .NET 8-10, inclusi:

- Modelli di data binding MVVM con Community Toolkit.
- Modelli async/await con gli overload InvokeAsync appropriati.
- Supporto della modalità scura e sensibilità elevata ai valori DPI.
- Tipi di riferimento che ammettono i valori Null (NRT) nelle posizioni corrette.

**Procedure consigliate per il layout**: ottenere indicazioni sull'uso di *TableLayoutPanel* e *FlowLayoutPanel* per layout reattivi e sensibili ai valori DPI, funzionanti in diverse dimensioni dello schermo e più fattori di scala.

**Gestione della serializzazione CodeDOM**: acquisire informazioni sulle regole critiche per la serializzazione delle proprietà nella finestra di progettazione di Windows Form, in modo da evitare problemi comuni con attributi `[DefaultValue]` e metodi `ShouldSerialize*()`.

**Gestione delle eccezioni**: usare modelli appropriati per i gestori degli eventi asincroni e la gestione delle eccezioni a livello di applicazione per evitare arresti anomali del processo.

Le istruzioni dell'agente sono dettagliate e riguardano ogni aspetto, dalle convenzioni di denominazione dei controlli ai requisiti di accessibilità. È come avere a disposizione un architetto esperto di Windows Form che esamina ogni riga di codice.
