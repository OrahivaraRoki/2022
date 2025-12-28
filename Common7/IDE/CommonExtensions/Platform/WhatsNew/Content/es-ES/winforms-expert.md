---
featureId: winforms-expert
description: El agente de codificación ahora incluye instrucciones especiales para el desarrollo de WinForms, diseñado por expertos del equipo.
title: Agente experto de WinForms
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


El agente experto de WinForms es una guía completa que le ayudará a afrontar los retos más complejos del desarrollo de WinForms. Abarca varias áreas críticas:

**Código de diseñador frente a código normal**: los proyectos de WinForms tienen dos contextos de código distintos: código de serialización generado por el diseñador y lógica empresarial moderna. El agente sabe qué características de C# puede usar en cada contexto.

**Patrones modernos de .NET**: el agente está totalmente actualizado para .NET 8-10, entre los que se incluyen:

- Patrones de enlace de datos de MVVM con el Kit de herramientas de la comunidad.
- Patrones asincrónicos o await con las sobrecargas InvokeAsync correctas.
- Compatibilidad con el modo oscuro y reconocimiento de valores altos de PPP.
- Tipos de referencia que aceptan valores NULL (NRT) en los lugares adecuados.

**Procedimientos recomendados de diseño**: obtenga instrucciones sobre cómo usar *TableLayoutPanel* y *FlowLayoutPanel* para diseños con capacidad de respuesta y con reconocimiento de PPP que funcionan en diferentes tamaños de pantalla y factores de escalado.

**Administración de serialización CodeDOM**: obtenga información sobre las reglas críticas para la serialización de propiedades en el diseñador de WinForms, para que pueda evitar problemas comunes con los atributos `[DefaultValue]` y métodos `ShouldSerialize*()`.

**Control de excepciones**: use patrones adecuados para controladores de eventos asincrónicos y control de excepciones en el nivel de aplicación para evitar bloqueos de procesos.

Las instrucciones del agente son detalladas y abarcan desde las convenciones de nomenclatura de los controles hasta los requisitos de accesibilidad. Es como tener a un arquitecto sénior de WinForms revisando cada línea de su código.
