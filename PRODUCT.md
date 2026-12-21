# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Familiares y amigos que participan de un juego privado para pronosticar la fecha de nacimiento de una bebé. Las personas invitadas consultan las fechas elegidas y registran una única predicción; un grupo reducido de administradores configura el calendario y gestiona las apuestas.

## Product Purpose

La aplicación organiza un prode familiar para adivinar el día exacto del nacimiento. El éxito consiste en que cada invitado pueda entender el juego, encontrar el calendario, distinguir fechas disponibles y ocupadas, y registrar su pronóstico sin confusión.

## Positioning

El calendario es el tablero compartido del juego: muestra las predicciones directamente sobre cada fecha y convierte un pronóstico individual en una experiencia familiar visible para todos.

## Operating Context

La experiencia pública presenta el prode, el calendario y las predicciones recientes. El acceso con Google identifica a cada participante antes de registrar su fecha. La administración permite ajustar el rango del calendario y editar o eliminar apuestas.

## Capabilities and Constraints

- Mantener todas las funciones, rutas y textos actuales.
- Rediseñar inicio, flujo de apuesta, estados de participación y panel de administración.
- Priorizar una experiencia responsive, especialmente para el calendario en pantallas pequeñas.
- El contenido visible se centraliza en `i18n/es.ts` y no debe alterarse durante este rediseño.
- El calendario admite rangos configurables y puede abarcar varios meses.

## Brand Commitments

- La identidad funcional sigue siendo un prode de nacimiento, no un baby shower.
- La referencia de baby shower define solo la estética: tonos neutros delicados, verde suave, marfil, beige y madera natural; el resultado debe sentirse jovial y alegre sin colores saturados.
- El idioma y la voz actuales permanecen sin cambios.

## Evidence on Hand

- Implementación actual de todas las rutas y componentes del producto.
- Referencia visual: `babyshower example.webp`.
- Fotografías existentes usadas por la interfaz pública.
- No se deben inventar testimonios, premios ni afirmaciones externas.

## Product Principles

1. El calendario debe ser comprensible antes que decorativo.
2. La calidez familiar debe acompañar el juego sin convertirlo en una invitación de baby shower.
3. La misma identidad visual debe unir la experiencia pública, la apuesta y la administración.
4. La interacción móvil debe sentirse intencional, no una versión reducida del escritorio.
5. Los textos y las reglas del producto son contenido estable.
