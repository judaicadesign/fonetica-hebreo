# Informe: errores forzados del generador (etapas 1 y 2)
Fecha: 28/12/2026 · Motor: `main` 14f6842 · **No se cambió `index.html`, ninguna prueba existente ni Supabase.**

Batería: `node tests/forzada/correr.mjs` (usa el motor real). Másters: `node tests/forzada/masters.mjs masters.json`, con un
JSON exportado de `jd_master_cells`; ese JSON no se guarda acá porque el repositorio es público.
La batería no entra en `npm test` hasta que se decidan y corrijan las causas.
Los valores esperados salen de la gramática o de decisiones registradas. No se vio ninguna página de ArtScroll.
«Rafé en el máster» quiere decir que el máster lo tiene, no que se cotejó el libro.

## Qué se probó
| Prueba | Casos | Fallan |
| --- | --- | --- |
| `npm test` (línea base) | 60 archivos | 0 |
| Palabras con resultado esperado (a, b, d, Unicode raro) | 232 | 102 |
| Orden de marcas, NFC y NFD | 916 | 0 |
| Prefijos × palabras (19 × 29) | 551 | 23 |
| Signos vecinos en la batería | 2.052 | 0 |
| Signos vecinos en las formas de los másters (12 contextos × 11.184 formas) | 134.208 | 0 |
| Orden de marcas en las formas de los másters | 12.073 formas | 0 |
| Másters: 71 textos, 45.771 palabras; 41.559 comparadas con su fonética guardada | 41.559 | 64 de letras, 74 de tilde, 433 de mayúscula |

Los números de fallas cuentan casos elegidos para romper el motor: no son una tasa de error de los textos.

## Error seguro del generador
«Másters» = palabras de los másters cuya fonética cambiaría, medido con un prototipo fuera del repositorio.

| # | Causa | Da → debería | Regla propuesta | Contraejemplos | Másters |
| --- | --- | --- | --- | --- | --- |
| S1 | Jolam sobre la consonante anterior a una vav muda | שָׁלֹום Shalovm → Shalom; חַטֹּאות Jatovt → Jatot | Una vav sin ninguna vocal después de jolam (también con א en el medio) es muda | עָוֹן, מִצְוֹת, לֹוֶה | 3 (25:7, 25:18, 144:13) |
| S2 | לִCְCָC toma sustantivos | לִזְמָן Lizmón → Lizmán | Katán solo si la segunda letra es ב ג ד כ פ ת **con dagesh** (לִשְׁבָּת); sin dagesh es sustantivo (לִכְתָב, לִסְפָר, לִגְבָר). Si no es begadkefat, la forma no decide: leer como está escrito y avisar | לִשְׁבָּת, לִשְׁבׇּת, בִּזְמָן | 0 |
| S3 | כל con dos o más prefijos | וְשֶׁבְּכָל Veshebejal → Veshebejol | Aceptar las cadenas reales de prefijos (ו + כש / לכש / מש / ש + ה ב כ ל מ) | הֵיכָל, נִכָּלֵם, כַּלְכָּלָה | 0 |
| S4 | ר con shevá tras kamats gadol | לָרְשָׁעִים Larsha'im → Laresha'im; בָּרְכֵנוּ Borjenu → Barejenu | La regla ya vale para הָרְ y וְלָרְ; falta sin prefijo delante y en piel | כַּרְמֶל, שָׁמָרְתָּ, קָרְבָּן | 6, más 2 de D4 |
| S5 | וּ con dagesh + וּ | צִוּוּי Tsiuúi → Tsivúi | Tras vocal, la primera vav es consonante | מְצֻוּוֹת, חַיּוּת | 3 (קִֽוּוּ ×2, וַיִּתְאַֽוּוּ) |
| S6 | Preposición + CָCְCָה | לְלָיְלָה Leloila → Lelaila; לְמָעְלָה Lemo'la → Lema'la | Excluir י como segunda radical y la familia מעלה | לְחָכְמָה, לְאָכְלָה | 0 |
| S7 | ו + perfecto hueco en pausa | וְשָׁבְתָּ Veshovta → Veshavta | Si la letra con shevá es la ו conjuntiva, no es estativo | יְכָלְתִּיו | 0 |
| S8 | Letras precompuestas (U+FB1D–FB4F) | «שׁLom» → Shalom | Descomponer al entrar, sin perder las posiciones | — | 0 |
| S9 | הָיְתָה con prefijo | וְהָיְתָה Vehaita → Vehayetá | Misma lectura que הָיְתָה (Hayetá) | לָיְלָה | 0 |
| S10 | Katán con tres prefijos | וְשֶׁבְּחָכְמָה Veshebejajmá → Veshebejojmá | La misma de S3 | — | 0 |

**Agravante.** «Copiar hebreo» (`hebrewForExport`) escribe `ׇ` donde el motor lee katán: copiar לִזְמָן entrega לִזְמׇן.
En S2, S6, S7 y en בָּרְכֵנוּ el error no queda en la fonética: pasa al hebreo.

S2, uno por uno. Sin dagesh en una begadkefat, sustantivo: לִכְתָב, לִסְפָר, לִגְבָר (arameo). Sustantivos cuya forma no alcanza para
decidir: לִזְמָן, לִקְרָב, לִשְׁלָל, לִפְרָט.

## Dudoso: decide el titular
| # | Causa | Da / propuesta | A favor | En contra | Másters |
| --- | --- | --- | --- | --- | --- |
| D1 | CָCְנוּ con נ de la raíz (נתן, טמן, שכן, זקן) | נָתְנוּ Natnu / Natenú | El máster tiene rafé en 31:5, 68:7 y 77:18 (FINAL) | La prueba de 142:4 espera «tamnu» | 11 (6 en el Shemá) |
| D2 | Nifal plural | וְיִלָּכְדוּ veyilajdú / veyilajedú | 69:7 (FINAL) tiene rafé en יִכָּלְֿמוּ | Los demás casos no tienen rafé y no están FINAL | 8 |
| D3 | כָּֽל con meteg | Kal / Kol + aviso | «Todo» es katán | Regla del 28/12: meteg sobre kamats = gadol | 0 |
| D4 | וִיבָרְכֵנוּ, וִיקָרְבֵנוּ sin rafé | vivarjenu / vivarejenu | Birkat Artscroll, Bircat Shelomo, Combinado y Jabad ya tienen rafé | Dos pruebas de octubre usan la copia sin rafé | 2 (Birkat Sefaradí) |

Chocan con D1 y D4: `tehilim-reviewed-regression` (142:4), `bh-sefaradi-salmo67-20261015` y `enu-suffix-rule`. No se tocaron.
Afuera de D2, sin propuesta: וַיִּתְעָרְבוּ (106:35), hitpael.
No se deducen por escrito y piden aviso: עָרְלָה, אָכְלָה, צָהְלָה, עָצְמָה (sustantivo con o, verbo con a).

## Error del hebreo, no del generador (no se tocó)
| Máster | Está | Problema |
| --- | --- | --- |
| Igueret HaRamban | שָֹמֵחַ, שָֹפָה, וּמַעֲשֶֹיךָ ×2, בְּמַעֲשֶֹיךָ, תְּחַפֵּשֹ, תַּעֲשֶֹה | El punto de la sin está cargado como jolam: la fonética guardada dice «shoméaj», «shofá», «Tejapeshó» |
| Kriat Shemá al Hamitá Jabad | עָשִֹֽיתָ | Lo mismo: «'ashita» |
| Kriat Shemá al Hamitá Jabad | ערֶף ×2 | Falta el jolam: «'ref» |
| Kriat Shemá al Hamitá Ashkenazí | תִּמְלךְ | Falta el jolam: «timlj» |
| Kriat Shemá al Hamitá Sefaradí | אויֵב, וְלָשׁון, שְׁבר | Falta nikud: «vyev», «veláshvn», «Shevr» |
| Birkat Hamazón Sefaradí | שֶׁלּא, חֻקּי | Falta jolam / jirik |
| Kidush noche de Yom Tov Jabad + Sefaradí | יִשְׁרָאֵל | Shin en lugar de sin; la fonética guardada está bien |

Birkat Hamazón Jabad, Retsé: hoy dice לִשְׁבׇּת con katán. El gadol ya no está.
En los másters no queda ningún kamats gadol que el motor lea «o».

## Fonética guardada distinta del motor
99 de las 571 diferencias (contando mayúsculas) están en Birkat Hamazón Sefaradí (Revisión fina), con criterio viejo («uverov», «'amjá»). No se corrigió.

## Se sospechó y se descartó
פֹּֽעֲלֵי אָֽוֶן = pó'ale: el acento retrocede ante palabra aguda en la primera sílaba, y así figura en `METEG_PREDICHO_TEAMIM`.

## Sin probar
- Contraejemplos en todo el Tanaj: no se pudo sumar un corpus externo. Los de cada regla «sin falsos» se eligieron a mano. En «vav conversiva»
  no apareció ninguno; sí en «לִCְCָC» (S2). En «plural con sufijo» no se encontró ninguno en palabras reales.
- 957 tramos sin pareja en la comparación (rúbricas, maqaf, nombres divinos) y 433 mayúsculas: contados, no revisados uno por uno.
- 3 textos hebreos sin fonética guardada no se pudieron comparar; `beta/index.html` y la interfaz (`test:ui`) no se corrieron.

## Ramas sin unir que tocan `index.html`
- PR 9 (06/11): reglas de kamats y perfecto consecutivo, anterior a las decisiones del 28/12. No unir tal cual.
- PR 25 (17/12): sasón y Bavel; `main` ya tiene la versión del 18/12.

# Etapa 3 · Lo que se corrigió (28/12/2026, con OK del titular)

Decisiones: 1 sí · 2 sin lista, se lee «a» y avisa · 3 כָּֽל con meteg sigue siendo «Kal» (corrige mi recomendación) · 4 Natenú, Tamenú · 5 Veyilajedú · 6 se actualizan tres pruebas ·
7 avisos visibles · 8 Ashkenaz = pronunciación ashkenazí, postergado.

**Regla de tnuá guedolá** (`shevaVocalized`): kamats gadol átono + shevá = shevá na, y por eso lleva rafé automático. Como el texto no trae acento, solo se aplica donde la forma muestra que la sílaba no es tónica:
a) ר con shevá (sin dagesh posible); b) plural verbal ־ָCְCוּ(ן); c) נתנו, טמנו, שכנו, זקנו (raíz terminada en נ, lista cerrada).
Quedan mudas: ־נוּ «nosotros» (קָמְנוּ, בָּטָחְנוּ), ־תִּי y ־תְהוּ (צְרָפָתְהוּ, 105:19).

**Avisos** (`readingAlerts`, lista «Revisá el hebreo»): katán escrito gadol, forma ambigua, letra sin nikud, ש sin punto, punto de sin puesto como jolam, y הַ + shevá. No cambian la lectura.

**Comparación de todos los másters** (copia del 28/12): 45.770 palabras, cambian 34, 22 formas.
| Palabra | Antes → ahora | Veces | Máster |
| --- | --- | --- | --- |
| וִיבָרְכֵנוּ | vivarjenu → vivarejenu | 1 | Birkat Hamazón Sefaradí |
| וִיקָרְבֵנוּ | vikarvenu → vikarevenu | 1 | Birkat Hamazón Sefaradí |
| וְנָתְנוּ | venatnu → venatenú | 6 | Kriat Shemá al Hamitá y de bolsillo (los tres nusaj) |
| בָּרְכֵם | Barjem → Barejem | 2 | Kriat Shemá al Hamitá Jabad, Sefaradí |
| חַטֹּאות / חַטֹּאותָי | Jatovt → Jatot / jatovtái → jatotái | 1 + 1 | Tehilim 25:7, 25:18 |
| וְיִכָּלְמוּ | veyikalmu → veyikalemú | 3 | Tehilim 35:4, 40:15, 70:3 |
| טָמְנוּ | tamnu → tamenú | 3 | Tehilim 35:7, 140:6, 142:4 |
| נָתְנוּ | Natnu → Natenú | 2 | Tehilim 79:2, 119:110 |
| קִֽוּוּ | kíuu → kivu | 2 | Tehilim 56:7, 119:95 |
| וַיִּתְאַֽוּוּ | Vayitáuu → Vayitavu | 1 | Tehilim 106:14 |
| וְיִלָּכְדוּ | veyilajdú → veyilajedú | 1 | Tehilim 59:13 |
| יֵחָלְצוּן | yejaltsún → yejaletsún | 2 | Tehilim 60:7, 108:7 |
| וַיִּצָּמְדוּ | Vayitsamdú → Vayitsamedú | 1 | Tehilim 106:28 |
| וַיִּתְעָרְבוּ | Vayit'arvú → Vayit'arevú | 1 | Tehilim 106:35 |
| וַיִּכָּנְעוּ | vayikan'ú → vayikane'ú | 1 | Tehilim 106:42 |
| לָרְוָיָה | larvayá → larevayá | 1 | Tehilim 66:12 |
| לָרְשָׁפִים | larshafim → lareshafim | 1 | Tehilim 78:48 |
| בָרְחָבָה | varjavá → varejavá | 1 | Tehilim 119:45 |
| צֹאונֵֽנוּ | tsovnenu → tsonenu | 1 | Tehilim 144:13 |
| לָרְעֵבִים | lar'evim → lare'evim | 1 | Tehilim 146:7 |

Además וָﬠֶד (Kriat Shemá al Hamitá Sefaradí) tiene una ע precompuesta, U+FB20: antes «Vaﬠd», ahora «Va'ed». Es la «marca suelta» del informe de la etapa 1, mal diagnosticada.
La fonética guardada en los másters no se tocó.

**Errores del hebreo nuevos, encontrados por el aviso:** ש sin punto en לְשָלוֹם (Birkat Sefaradí), לָבֵש (Igueret), שֶתַּשְׁכִּיבֵנִי (Kriat Shemá al Hamitá Ashkenazí y Jabad), רֹאשִי (Ashkenazí).

# Cierre · Tanaj, beta y másters (28/12/2026, segundo OK del titular)

**Tanaj completo** (Miqra según la Masorá, paquete npm `morphhb` 2.0.2, no se guarda en el repo): 304.138 palabras, 52.820 formas, leídas sin teamim ni meteg y comparadas con el acento real.
Cambian 251 formas. La regla de tnuá guedolá queda confirmada por el acento; en contra solo aparecen retrocesos del acento por la palabra siguiente (נָתְנוּ 3 de 41, הָיְתָה 4 de 73).
Clases viejas que se corrigieron: perfecto en pausa (נִמְלָטְתִּי), participio piel con ר (מְבָרְכֶיךָ), infinitivo e imperativo nifal (הִמָּכְרוֹ, הִשָּׁמְרִי), חָכְמוּ verbo, וּלְמָעְלָה.
Límite: sustantivos qotl con ר (עָרְלָה, חָרְפּוֹ, דָּרְבָן, צָרְעָתִי) escritos con ָ no se distinguen del piel. Se leen con a, sin rafé, y el aviso los marca. Prueba: `tests/tanaj-clases-20261228.mjs`.
En los másters suma dos palabras: בְּהִשָּׁפְטוֹ behishafetó (37:33) y לְהִשָּׁמְדָם lehishamedam (92:8). Total: 36.

**Beta:** se genera con `node scripts/sync-beta.mjs`; una prueba falla si queda atrasada.

**Másters corregidos** (ninguno FINAL ni Aprobado; respaldo `jd_backup_20261228_jd_master_cells_pre_errores_forzados`): las erratas de nikud de Igueret, Kriat Shemá al Hamitá y Kidush de Yom Tov, y la fonética de las palabras listadas arriba.
Sin tocar: Tehilim 25:7 y 25:18 (fonética FINAL: Jatovt, jatovtái) y la celda vieja «Birkat Hamazón · Sefaradí», que el titular no usa (usa «Combinado»).

# Precisión de las marcas (28/12/2026)
Medido con `tools/evaluar-marcas.mjs` (saca la marca, la pone el motor y compara). En los 54 salmos FINAL, cotejados con ArtScroll:

| Marca | Bien | Faltan | Sobran | Precisión | Cobertura |
| --- | --- | --- | --- | --- | --- |
| Rafé | 489 | 25 | 12 | 97,6 % | 95,1 % |
| Meteg | 1.093 | 282 | 65 | 94,4 % | 79,5 % |

No es una medición a ciegas: varios de esos salmos se usaron para armar las reglas. La prueba limpia es cada captura nueva, medida antes de tocar el motor.
Los 22 rafé agregados a salmos no FINAL son propuesta del motor (lista en la nota del máster).
Arreglos que salieron de la medición: כֹּרְתֵי (50:5), אִנָּצְלָה (69:15), אֲנָֽחְנוּ (103:14), שְׁטָפָֽתְנִי / אֲכָלָֽתְנִי (69:3, 69:10), הִרְשָֽׁעְנוּ. La raíz ערל se lee con katán (Tanaj: 15 de 16 palabras).

## Cotejo de las diferencias con las capturas de Drive (28/12/2026, noche)
De las 37 marcas de rafé en que el motor y los FINAL no coincidían, 29 se pudieron leer en la captura (faltan 2, 91, 112, 120 y 147, sin PNG en la carpeta):

- **15 son error del máster FINAL.** Sobra el rafé: 4:5 אִמְרוּ, 7:1 דִּבְרֵי, 7:3 יִטְרֹף, 7:9 שׇׁפְטֵֽנִי, 7:10 וּכְלָיוֹת, 9:3 וְאֶעֶלְצָה, 10:10 יִדְכֶּה, 17:8 שׇׁמְרֵֽנִי, 18:2 אֶרְחׇמְךָ, 18:41 וּמְשַׂנְאַי. Falta el rafé: 5:5 יְגֻֽרְֿךָ (también el meteg), 5:6 הוֹלְֿלִים, 7:5 צוֹרְֿרִי, 7:7 צוֹרְֿרָי, 7:13 וַיְכוֹנְֿנֶֽהָ. Además, 30:4 lleva kamats gadol con meteg (מִיָּֽרְֿדִי), no katán. **Aplicadas el 28/12/2026 con OK del titular**, junto con la fonética de 11 de ellas (4:5, 7:1, 7:3, 7:9, 7:10, 9:3, 10:10, 17:8, 18:2, 18:41, 30:4). Respaldo: `jd_backup_20261228_jd_master_cells_pre_16_final`.
- **14 eran error del motor.** Corregidas 9: עָתְקָה, participios con הַמְ/לַמְ (הַמְיַחֲלִים), kubuts con meteg (יֻֽכְלוּ), מֵרְאוֹת, y מִיָּֽרְדִי con el signo correcto. Quedan 5 sin regla segura: מִמְֿתִים (17:14, dos veces), הַלְֿעוֹלָם (85:6), לַשְֿׁפַנִּים (104:18), וְיֹֽשְׁבֵי (24:1, sin rafé; en 69:13 la misma palabra sí lo lleva).
- Rafé, con las 16 palabras ya corregidas en la referencia: 505 bien, 4 faltan, 7 sobran (98,6 % y 99,2 %). No es a ciegas.
- Prueba: `tests/artscroll-capturas-20261228.mjs`.
