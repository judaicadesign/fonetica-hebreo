# Judaica Design® — Contexto para Claude

Para continuar el proyecto Tehilim / ArtScroll / fonética **leé primero**:
- [Registro de arreglos de fonética, 06/11/2026: alcance, excepciones y pruebas](docs/REGISTRO_ARREGLOS_FONETICA_2026-11-06.md)
- [Transferencia ArtScroll y rafé, 13/10/2026](docs/JD_ARTSCROLL_HANDOFF_FOR_CLAUDE_20261013.md)
- [Consultas de lectura Supabase](docs/JD_ARTSCROLL_READ_ONLY_QUERIES_20261013.sql)
- [Cotejo de shevá, 12/10/2026](docs/SHEVA_COTEJO_20261012.json)

Principios imprescindibles:
1. ArtScroll es la referencia editorial prioritaria; no inventar meteg, shevá na, rafé ni aprobaciones.
2. Generador construido por **reglas gramaticales**, no una lista creciente de excepciones por palabra.
3. Conservar másters etiquetados FINAL; señalar las discrepancias y pedir cotejo antes de modificarlos.
4. El **rafé Unicode U+05BF** identifica visualmente la consonante con **shevá na** confirmado (U+05B0). No aplicarlo a shevá naj. Mantener la variante hebrea anotada separada y reversible.
5. Supabase contiene un inventario privado, pero **aún no contiene los PNG/PDF ArtScroll originales**. No afirmar que fueron leídos solo porque figuran sus nombres o hashes.
6. Claude solo puede consultar las tablas privadas de Supabase si cuenta con una integración y autorización apropiadas.

7. Donde ArtScroll imprime `יהוה`, el máster lleva `יי` (`יְיָ`, `לַיְיָ`).
8. Salmo que el usuario sube en captura: se rehace el máster hebreo con la puntuación, shevá, rafé, meteg y número de pasuk de ArtScroll, y se genera su fonética. Si la lectura está verificada, pasa directo a FINAL sin pedir aprobación; solo se consultan las dudas reales, en una lista.
10. **Toda captura de ArtScroll que suba el titular se guarda PRIMERO** en Drive, carpeta «JD · Capturas ArtScroll · Tehilim» (id `1Mrq2TDo8azVOyqxYoLZ9JDOB0KPifcxt`), con nombre `Tehilim NNN · versos · archivo original`, y se registra en `jd_editorial_evidence` (Supabase). Se transcribe TODO lo visible: letras, nikud, meteg, rafé **y puntuación**. Un salmo solo es FINAL si su `chapterApprovals` en `jd_master_cells` dice FINAL; un archivo o un repo no es FINAL. (Regla del 18/12/2026: en oct.–dic. se perdieron las imágenes y la puntuación de 8–20.)
9. Último lote (14/10/2026): `docs/tehilim-artscroll-20261014/` (salmos 11, 14, 16, 63, 76, 83, 84, 130).

11. **Kamats ante jataf kamats (28/12/2026, titular):** Ashkenaz, Jabad y Sfard se leen con o y el máster lleva `ׇ` (`וּבְטׇהֳרָה` = uvtohorá); Sefaradí se lee con a y lleva `ָ` (`וּבְטָהֳרָה` = uvtahorá). Tehilim (General) lleva `ׇ`. El generador no elige nusaj: decide el signo escrito. Kamats ante shevá muda = o solo en sílaba sin acento (`closedUnstressedQamats` en `index.html`).
12. **Tnuá guedolá (28/12/2026, titular):** kamats gadol átono + shevá = shevá na, con rafé (`וְיִלָּכְֿדוּ`, `טָמְֿנוּ`, `וִיבָרְֿכֵֽנוּ`). `כָּֽל` con meteg se lee «Kal». Alcance y excepciones: [informe](docs/INFORME_FORZAR_ERRORES_20261228.md). Que la fonética salga bien no prueba que el hebreo esté bien: mirar la lista «Revisá el hebreo».
13. **Meteg = acento de ESE pasuk (31/12/2026):** en Tehilim el motor reconoce el versículo y usa los teamim del Códice (`VERSE_ACCENT`); fuera de Tehilim, leyes de acento (`stressLaw`). Palabra sin meteg en ArtScroll = aguda, y la fonética va aguda («'ení», «bahem»). Es la forma de imprimir de ArtScroll (2.961 de 2.963 en los FINAL; excepciones: 2:8, 9:5 y 22:23). Prioridad: meteg escrito, pasuk, lista de octubre, leyes. Medición, correcciones y auditoría de excepciones: [informe](docs/INFORME_METEG_PASUK_20261231.md).
14. **Foto nueva = medir primero (31/12/2026, titular):** los salmos no FINAL llevan meteg, rafé y fonética del motor. Al subir el titular una captura: transcribir, comparar con lo que teníamos (`jd_state_backups` → `jd_prediccion_motor_tehilim_20261231`, `tools/evaluar-marcas.mjs --contra`), informar cuántas bien, cuántas faltan y cuántas sobran, y recién después corregir máster y motor. `אֱמֶת` = «emet».
15. **Motor mejorado = pasarlo por los másters (31/12/2026, titular):** cada mejora del motor se corre por los textos maestros y se corrigen los que no están aprobados; donde un texto cita un salmo FINAL, manda el FINAL. Los aprobados y Birkat Hamazón solo se comparan: se le pasa la lista de diferencias al titular, que las mira en la foto de ArtScroll. ArtScroll Tehilim no imprime teamim: lo que se ve en la captura es meteg.

Este archivo es una referencia de continuidad, no un cambio al generador ni una autorización para publicar materiales protegidos.

## Traspaso actualizado — 06/11/2026

El registro enlazado distingue la corrección contextual específica de `כי בנו בחרת`, la concordancia léxica de kamats katán derivada del corpus y las correcciones generales del editor. No confundir esos mecanismos con reglas gramaticales universales ni ampliar excepciones sin revisar la regla y sus contraejemplos. Incluye funciones, commits, pruebas y límites; no modifica ni aprueba másters FINAL.

## Diseño digital JD · 30/12/2026
Consultar https://judaicadesign.github.io/judaica-design-system/brandkit/ y aplicar /devilsadvocate. La interfaz usa Teal para acciones y Marfil para lectura, dorados solo como acentos sin texto sobre Gold claro. No tocar reglas fonéticas, másters ni fuentes hebreas por ajustes de interfaz.
