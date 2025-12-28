---
featureId: winforms-expert
description: O agente de codificação agora inclui instruções especiais para o desenvolvimento do WinForms, desenvolvidas por especialistas da equipe.
title: Agente especialista em WinForms
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


O agente especialista em WinForms é um guia completo que ajuda você a enfrentar os desafios complexos do desenvolvimento em WinForms. Ele abrange diversas áreas críticas:

**Código do designer vs. código comum**: projetos WinForms possuem dois contextos de código distintos: código de serialização gerado pelo designer e lógica de negócios moderna. O agente sabe quais recursos de C# é possível utilizar em cada contexto.

**Padrões .NET modernos**: o agente está completamente atualizado para .NET 8-10, incluindo:

- padrões de vinculação de dados MVVM com o Community Toolkit.
- Padrões async/await com as sobrecargas InvokeAsync corretas.
- Suporte para modo escuro e percepção de alto DPI.
- Tipos de referência anuláveis (NRTs) nos locais certos.

**Práticas recomendadas de layout**: obtenha orientações sobre o uso do *TableLayoutPanel* e *FlowLayoutPanel* para layouts responsivos e conscientes do DPI, que funcionam em diferentes tamanhos de tela e fatores de escala.

**Gerenciamento de serialização do CodeDOM**: aprenda regras críticas para serialização de propriedades no designer do WinForms, para evitar armadilhas comuns com atributos `[DefaultValue]` e métodos `ShouldSerialize*()`.

**Tratamento de exceções**: use padrões adequados para os manipuladores de eventos assíncronos e o tratamento de exceções no nível do aplicativo para evitar travamentos de processos.

As instruções do agente são detalhadas, abrangendo desde convenções de nomeação de controle até requisitos de acessibilidade. É como ter um arquiteto sênior de WinForms revisando cada linha do seu código.
