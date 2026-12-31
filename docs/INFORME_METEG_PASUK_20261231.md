# Meteg según el acento del pasuk (31/12/2026)

## Qué cambió en el motor
1. **Tehilim:** con 3 o más palabras seguidas, el motor reconoce el pasuk y pone el meteg donde lo indican los teamim del Códice de Leningrado (tabla `VERSE_ACCENT`, sin texto, generada con `tools/acento_tehilim/generar.py`). La fonética usa ese mismo acento, también cuando la palabra es aguda. El meteg escrito por el usuario manda siempre.
2. **Otros textos:** `stressLaw` reúne leyes de acento por terminación (מִמֶּנִּי, הֵנָּה, וַיָּבֹאוּ, עָלַיִךְ, בָּהֶם, בְּרִיתִי, רוּחֲךָ, הַבַּיִת, הַמְּדִינָה, הַשָּׁמַיְמָה, וַיִּבֶן). No es una lista de palabras; los casos ambiguos quedan afuera y anotados en el código.
3. Nunca se pone meteg sobre un jataf (אֱמֶת). La palabra es aguda: «emet» (45 de 45 formas con prefijo en el Tanaj). Antes salía «émet» por una excepción del motor; se retiró con OK del titular.
4. **Prioridad del acento:** meteg escrito → pasuk → lista de cotejos de octubre → leyes. Antes la lista de octubre ganaba siempre.

## Medición
Meteg en los 55 salmos FINAL (el motor recibe el hebreo sin marcas y se compara con el máster):

| Motor | Bien | Faltan | Sobran | De lo que pone, acierta | De lo que va, encuentra |
| --- | --- | --- | --- | --- | --- |
| 05/11/2026 | 1.127 | 312 | 35 | 97,0 % | 78,3 % |
| Antes de hoy | 1.141 | 302 | 29 | 97,5 % | 79,1 % |
| Ahora | 1.420 | 23 | 2 | 99,9 % | 98,4 % |

(La fila del 05/11 se midió contra el máster sin corregir el salmo 2.) No es del todo a ciegas: algunas reglas se ajustaron mirando estos salmos. Los teamim son una fuente independiente.
Rafé: 511 bien, 5 faltan, 5 sobran.
Fuera de Tehilim (`tools/acento_tehilim/medir_reglas.mjs`, Tanaj sin Tehilim, palabras sueltas): cobertura 83,4 % → 95,3 %, precisión 95,1 % → 97,9 %.
Fonética generada contra la fonética FINAL, 6.301 palabras, sin contar mayúsculas: 0 diferencias con el meteg escrito (el motor anterior: 52); 15 si se borra el meteg del hebreo (el motor anterior: 215).

Por qué antes fallaba 1 de cada 5: el 93 % que se informó al entrenar contaba todas las palabras, incluidas las que no llevan meteg; el árbol decidía por palabra suelta, y ArtScroll marca el acento de ese pasuk; y el control «el meteg no cambia la fonética» frenaba 234 de 301 marcas porque la fonética también tenía mal el acento.

## ¿Es correcta la regla «sin meteg = aguda»?
La declara ArtScroll en su Sidur, «Gramática Hebrea» (foto del titular, 31/12/2026): el acento va por lo general en la última sílaba y, en caso contrario, se indica con un méseg; la shevá na lleva una línea encima, salvo en la primera letra. Contra los teamim del Códice, en los salmos FINAL: 2.963 palabras de dos o más vocales sin meteg y con acento conocido; 2.961 son agudas y 2 son graves (145 más, sin dato).
Las 2 excepciones, vistas en foto sin meteg: 2:8 נַחֲלָתֶךָ «najalateja» y 9:5 עָשִׂיתָ «'asita». El Tehilim de Kehot (fotos del titular) confirma que son graves: en 2:8 el taam está en la ת y en 9:5 la fonética dice «ASÍTA». El hebreo queda como lo imprime ArtScroll.

## Errores corregidos en la fonética FINAL
33 palabras agudas escritas como graves. El hebreo FINAL no lleva meteg.
- **29, con OK del titular** (respaldo `jd_backup_20261231_*_pre_29_acentos`): 6:3 nivhalú · 10:5 bahem · 10:7 alá · 18:1 hashirá · 18:10 va'arafel · 18:24 me'avoní · 25:11 vesalajtá, la'avoní · 25:16 ve'aní · 26:6 mizbajajá · 27:4 shivtí · 29:2 hishtajavú · 30:10 beridtí · 31:10 'ení, uvitní · 31:11 ba'avoní · 50:5 verití · 50:16 verití · 50:21 ojijajá · 68:11 le'aní · 69:6 leivaltí · 69:22 bevarutí · 76:6 namú · 85:8 veyesh'ajá · 104:30 rujajá · 127:5 mehem · 139:2 shivtí · 139:16 bahem · 147:1 navá.
- **4 más de la misma clase, vistas en la foto** (respaldo `jd_backup_20261231_*_pre_4_acentos`): 17:3 zamotí · 69:20 uvoshtí · 130:4 haselijá · 139:7 aná.
- **Salmo 2**, leído en la foto (respaldo `jd_backup_20261231_*_pre_salmo_2`): 2:2 אֶֽרֶץ, 2:3 מִמֶּֽנּוּ, 2:7 יְלִדְתִּֽיךָ, 2:8 וְאֶתְּֿנָה y וַאֲחֻזָּתְֿךָ, 2:9 תְּנַפְּֿצֵם, 2:12 חֽוֹסֵי (fonética «jose»).
Las aprobaciones de los 55 salmos coinciden con el texto. Salmos 91, 112, 120 y 147: iguales a la foto.

## Excepciones viejas: auditoría
- **Lista de cotejos de octubre (389 versículos):** 565 acentos, 15 distintos del meteg del máster o del pasuk. 9 daban mal el acento: 5:10 nejoná, 5:11 mimo'atsotehem, 5:13 katsiná, 6:7 mitatí, 8:8 tsoné y sadái, 9:4 veyovedú, 17:3 zamotí, 19:14 etam. Los otros 6 no cambiaban la lectura. Ya no se aplica ninguno. De 159 palabras con shevá na, 11 se retiraron porque el máster FINAL no lleva rafé ahí: 4:5, 7:1, 7:3, 7:9, 7:10, 9:3, 10:10, 11:2, 16:1, 17:8, 18:41. Hoy la lista cambia 74 palabras, casi todas mayúsculas reverenciales, y las 74 coinciden con el FINAL.
- **Excepciones de lectura por palabra:** 30. Ninguna contradice el acento del Tanaj; 9 no cambian nada (el motor ya da lo mismo) y no molestan.
- **Listas de acento (47 formas):** ninguna contradice el Tanaj; 4 no aparecen en él.

## Pruebas viejas actualizadas (OK del titular, 31/12/2026)
- `artscroll-app-sheva`, `artscroll-app-second-batch`, `artscroll-app-third-batch`, `tehilim-reviewed-regression`: 48 palabras de los datos de octubre, iguales hoy al máster FINAL.
- `psalm1-marks-artscroll` (1:4 רֽוּחַ con meteg) y `tehilim-artscroll-five` (47:2 «hari'u»).
- `kol-hi-kamats-katan-20261105` y `errores-forzados-20261228`: «Vayákom», «Vatákom», «Vayáshov». Con kamats katán en la última sílaba, el acento no puede estar ahí.
- 10:11 «shájaj» y 18:20 «jáfets» en `artscroll-app-second-batch` y `artscroll-app-third-batch`: meteg visto en la captura, igual al máster FINAL (segundo OK del titular).
- `psalm-14-live-audit`: el repositorio judaica-design-system sigue con el salmo 14 viejo; en tres palabras (14:4, 14:5) se compara con el FINAL.

## Decisiones anteriores que ninguna ley nueva pisa
- «Tihyená» suelta, «HaKoraj» (06/11) y «majar» (11/10).
- «vera'evú»: וְרָעֵבוּ sin meteg. Con meteg, וְרָעֵֽבוּ, «vera'evu». Los másters de Birkat tienen las dos formas.

## Límites
- 23 metegs FINAL que el motor no pone: יְרוּשָׁלַֽם, y palabras con maqaf, doble marca o acento distinto del Códice.
- Vav conversiva fuera de Tehilim: solo la lista cerrada de formas litúrgicas (ver «Mejoras del motor»). El resto depende del contexto.
- Otros textos (Eshet Jail, Kriat Shemá, Igueret, etc.): la fonética guardada no se regeneró; la lista está al final.
- Dejí con otro signo antes del final (מֵ֭אֹ֣יְבַי 119:98): el otro signo no dice con seguridad dónde va el acento. ArtScroll lo imprimió como meteg en 76:7 y no en 137:7; decide la regla general.

## Salmos no FINAL: predicción del motor (31/12/2026)
Los 95 salmos no FINAL tienen el meteg, el rafé y la fonética del motor. Es una propuesta, no un cotejo con ArtScroll. Respaldo `jd_backup_20261231_*_pre_marcas_motor`.
- No son del motor: 107:14-34 (captura de ArtScroll) y 10 palabras donde se conservó la marca anterior (34:11, 42:7, 52:7, 58:10, 61:5, 81:8, 90:2, 105:41, 119:69, 122:6).
- La predicción quedó congelada en `jd_state_backups`, clave `jd_prediccion_motor_tehilim_20261231`.
- Al subir una captura: 1) transcribirla; 2) medir con `node tools/evaluar-marcas.mjs captura.txt --contra=prediccion.txt --detalle`; 3) recién después corregir el máster y el motor.

### Meteg y rafé cambiados en el hebreo (270 palabras)
21:12 יוּכָלוּ → יוּכָֽלוּ · 21:14 רוּמָה → רֽוּמָה · 22:5 וַתְּֿפַלְּֿטֵמוֹ → וַתְּֿפַלְּֿטֵֽמוֹ · 22:6 בוֹשׁוּ → בֽוֹשׁוּ · 22:16 וּלְשֽׁוֹנִי → וּלְשׁוֹנִי · 22:20 חוּשָׁה → חֽוּשָׁה · 22:24 וְגוּרוּ → וְגֽוּרוּ · 32:6 יַגִּיעוּ → יַגִּֽיעוּ · 32:9 בְּמֶתֶג → בְּמֶֽתֶג · 32:11 וְגִילוּ → וְגִֽילוּ · 33:3 שִׁירוּ → שִֽׁירוּ · 33:18 לַמְיַחֲלִים → לַמְֿיַחֲלִים · 33:21 בָטָחְנוּ → בָטָֽחְנוּ · 34:3 וְיִשְׂמָחוּ → וְיִשְׂמָֽחוּ · 34:6 יֶחְפָּרוּ → יֶחְפָּֽרוּ · 34:21 נִשְׁבָּרָה → נִשְׁבָּֽרָה · 35:2 וְקוּמָה → וְקֽוּמָה · 35:3 אָנִי → אָֽנִי · 35:7 טָמְֿנוּ → טָֽמְֿנוּ · 35:13 לְבוּשִׁי → לְבֽוּשִׁי · 35:14 כְּרֵעַ → כְּרֵֽעַ · 35:15 דָמּוּ → דָֽמּוּ · 35:28 וּלְשֽׁוֹנִי → וּלְשׁוֹנִי · 36:13 יָכְֽֿלוּ → יָֽכְֿלוּ · 37:15 תִּשָּׁבַרְנָה → תִּשָּׁבַֽרְנָה · 37:19 יֵבֹשׁוּ → יֵבֹֽשׁוּ · 37:19 יִשְׂבָּעוּ → יִשְׂבָּֽעוּ · 37:20 כָּלוּ → כָּֽלוּ · 37:22 יִכָּרֵתוּ → יִכָּרֵֽתוּ · 37:34 וִירוֹמִמְךָ → וִירוֹמִֽמְךָ · 37:38 נִכְרָתָה → נִכְרָֽתָה · 37:40 מֵרְשָׁעִים → מֵרְֿשָׁעִים · 38:4 חַטָּֽאתִי → חַטָּאתִי · 38:6 אִוַּֽלְתִּי → אִוַּלְתִּי · 38:10 נִסְתָּרָה → נִסְתָּֽרָה · 38:11 אִֽתִּי → אִתִּי · 38:12 עָמָדוּ → עָמָֽדוּ · 38:13 הַֽוּוֹת → הַוּוֹת · 38:19 מֵחַטָּֽאתִי → מֵחַטָּאתִי · 38:23 חוּשָׁה → חֽוּשָׁה · 39:4 בִּלְשֽׁוֹנִי → בִּלְשׁוֹנִי · 39:5 אָנִי → אָֽנִי · 40:13 עֲזָבָנִי → עֲזָבָֽנִי · 40:14 חוּשָׁה → חֽוּשָׁה · 40:16 הֶֽאָח → הֶאָח · 42:1 קֹרַח → קֹֽרַח · 42:4 הָיְֿתָה → הָֽיְֿתָה · 42:8 עָבָרוּ → עָבָֽרוּ · 42:10 לָמָּה → לָֽמָּה · 43:2 לָמָּה → לָֽמָּה · 44:9 הִלַּלְנוּ → הִלַּֽלְנוּ · 44:11 לָמוֹ → לָֽמוֹ · 44:16 כִּסָּתְנִי → כִּסָּֽתְנִי · 44:24 עוּרָה → עֽוּרָה · 44:25 לָמָּה → לָֽמָּה · 45:2 אָנִי → אָֽנִי · 45:5 אֱֽמֶת → אֱמֶת · 45:12 וְהִשְׁתַּחֲוִי → וְהִשְׁתַּֽחֲוִי · 46:3 נִירָא → נִֽירָא · 47:7 זַמֵּרוּ → זַמֵּֽרוּ · 48:1 קֹרַח → קֹֽרַח · 49:7 יִתְהַלָּלוּ → יִתְהַלָּֽלוּ · 49:10 הַשָּׁחַת → הַשָּֽׁחַת · 49:20 נֵצַח → נֵֽצַח · 51:2 שָׁבַע → שָֽׁבַע · 51:8 אֱֽמֶת → אֱמֶת · 51:10 תָּגֵלְֿנָה → תָּגֵֽלְֿנָה · 52:8 יִשְׂחָקוּ → יִשְׂחָֽקוּ · 52:10 בְחֶסֶד → בְחֶֽסֶד · 53:2 עֹשֵׂה → עֹֽשֵׂה · 53:4 עֹשֵׂה → עֹֽשֵׂה · 53:5 פֹּעֲלֵי → פֹּֽעֲלֵי · 53:5 קָרָאוּ → קָרָֽאוּ · 53:6 פָּחֲדוּ → פָּֽחֲדוּ · 53:6 פַחַד → פַֽחַד · 53:6 הָיָה → הָֽיָה · 54:8 אוֹדֶה → אֽוֹדֶה · 55:7 וְאֶשְׁכֹּנָה → וְאֶשְׁכֹּֽנָה · 55:9 מִסָּעַר → מִסָּֽעַר · 55:12 מֵרְחֹבָהּ → מֵרְֿחֹבָהּ · 55:12 הַֽוּוֹת → הַוּוֹת · 56:7 קִֽוּוּ → קִוּוּ · 57:6 רוּמָה → רֽוּמָה · 57:8 וַאֲזַמֵּרָה → וַאֲזַמֵּֽרָה · 57:9 עוּרָה → עֽוּרָה · 57:9 שָּׁחַר → שָּֽׁחַר · 57:12 רוּמָה → רֽוּמָה · 59:5 עוּרָה → עֽוּרָה · 59:7 וִיסוֹבְֿבוּ → וִיסֽוֹבְֿבוּ · 59:13 יְסַפֵּרוּ → יְסַפֵּֽרוּ · 59:15 וְיָשֻׁבוּ → וְיָשֻֽׁבוּ · 59:15 וִיסוֹבְֿבוּ → וִיסֽוֹבְֿבוּ · 60:4 מָטָה → מָֽטָה · 60:8 אֶעְלֹזָה → אֶעְלֹֽזָה · 60:13 הָבָה → הָֽבָה · 62:6 דּוֹמִּי → דּֽוֹמִּי · 62:12 שְׁתַּיִם → שְׁתַּֽיִם · 64:5 יִירָאוּ → יִירָֽאוּ · 64:6 לָּמוֹ → לָּֽמוֹ · 64:10 וַיַּגִּידוּ → וַיַּגִּֽידוּ · 65:9 מוֹצָאֵי → מוֹצָֽאֵי · 65:9 וַיִּֽירְֿאוּ → וַיִּירְֿאוּ · 65:10 וַתְּֿשֹׁקְֿקֶהָ → וַתְּֿשֹׁקְֿקֶֽהָ · 65:10 תְּכִינֶהָ → תְּכִינֶֽהָ · 65:13 תַּחְגֹּרְֿנָה → תַּחְגֹּֽרְֿנָה · 66:12 בָּאנוּ → בָּֽאנוּ · 66:20 מֵאִֽתִּי → מֵאִתִּי · 70:2 חוּשָׁה → חֽוּשָׁה · 70:4 הֶֽאָח → הֶאָח · 70:6 חוּשָׁה → חֽוּשָׁה · 71:1 אֵבוֹשָׁה → אֵבֽוֹשָׁה · 71:7 מַחֲסִי → מַֽחֲסִי · 72:9 יְלַחֵכוּ → יְלַחֵֽכוּ · 72:10 יַקְרִיבוּ → יַקְרִֽיבוּ · 73:5 יְנֻגָּעוּ → יְנֻגָּֽעוּ · 73:6 לָמוֹ → לָֽמוֹ · 73:8 יְדַבֵּרוּ → יְדַבֵּֽרוּ · 73:10 לָמוֹ → לָֽמוֹ · 75:11 תְּרוֹמַמְנָה → תְּרוֹמַֽמְנָה · 78:7 יִנְצֹרוּ → יִנְצֹֽרוּ · 78:12 צֹעַן → צֹֽעַן · 78:16 וַיּוֹרֶד → וַיּֽוֹרֶד · 78:24 לָמוֹ → לָֽמוֹ · 78:25 לָשֹׂבַע → לָשֹֽׂבַע · 78:30 זָרוּ → זָֽרוּ · 78:32 חָטְֿאוּ → חָֽטְֿאוּ · 78:43 צֹעַן → צֹֽעַן · 78:56 שָׁמָרוּ → שָׁמָֽרוּ · 78:63 אָכְֿלָה → אָֽכְֿלָה · 78:63 הוּלָּלוּ → הוּלָּֽלוּ · 78:64 תִבְכֶּינָה → תִבְכֶּֽינָה · 78:65 מִיָּיִן → מִיָּֽיִן · 78:66 לָמוֹ → לָֽמוֹ · 79:6 קָרָאוּ → קָרָֽאוּ · 80:4 וְנִוָּשֵׁעָה → וְנִוָּשֵֽׁעָה · 80:7 לָמוֹ → לָֽמוֹ · 80:8 וְנִוָּשֵׁעָה → וְנִוָּשֵֽׁעָה · 80:9 וַתִּטָּעֶהָ → וַתִּטָּעֶֽהָ · 80:13 לָמָּה → לָֽמָּה · 80:14 מִיָּעַר → מִיָּֽעַר · 80:17 יֹאבֵדוּ → יֹאבֵֽדוּ · 80:20 וְנִוָּשֵׁעָה → וְנִוָּשֵֽׁעָה · 81:6 עֵֽדוּת → עֵדוּת · 81:7 תַּעֲבֹרְֿנָה → תַּעֲבֹֽרְֿנָה · 81:14 יְהַלֵּכוּ → יְהַלֵּֽכוּ · 81:16 יְכַחֲשׁוּ → יְכַֽחֲשׁוּ · 82:3 הַצְדִּיקוּ → הַצְדִּֽיקוּ · 82:4 הַצִּילוּ → הַצִּֽילוּ · 82:5 מוֹסְֿדֵי → מֽוֹסְֿדֵי · 82:7 תִּפֹּלוּ → תִּפֹּֽלוּ · 86:1 אָנִי → אָֽנִי · 86:15 וֶאֱֽמֶת → וֶאֱמֶת · 88:5 יוֹרְֿדֵי → יֽוֹרְֿדֵי · 88:16 אָפוּנָה → אָפֽוּנָה · 88:17 צִמְּֿתוּתֻנִי → צִמְּֿתוּתֻֽנִי · 89:13 יְרַנֵּנוּ → יְרַנֵּֽנוּ · 89:20 דִּבַּרְתָּ → דִּבַּֽרְתָּ · 89:20 בְחָֽזוֹן → בְחָזוֹן · 89:28 אָנִי → אָֽנִי · 89:32 יִשְׁמֹרוּ → יִשְׁמֹֽרוּ · 90:3 שׁוּבוּ → שֽׁוּבוּ · 90:7 נִבְהָלְנוּ → נִבְהָֽלְנוּ · 90:10 וַנָּעֻפָה → וַנָּעֻֽפָה · 92:8 וַיָּצִיצוּ → וַיָּצִֽיצוּ · 92:14 יַפְרִיחוּ → יַפְרִֽיחוּ · 94:3 יַעֲלֹזוּ → יַעֲלֹֽזוּ · 94:5 יְעַֽנּוּ → יְעַנּוּ · 94:6 יְרַצֵּחוּ → יְרַצֵּֽחוּ · 94:8 תַּשְׂכִּילוּ → תַּשְׂכִּֽילוּ · 94:10 דָּעַת → דָּֽעַת · 94:13 שָׁחַת → שָֽׁחַת · 94:17 שָׁכְנָה → שָׁכְֿנָה · 94:20 הַֽוּוֹת → הַוּוֹת · 94:21 יַרְשִׁיעוּ → יַרְשִֽׁיעוּ · 95:6 בֹּאוּ → בֹּֽאוּ · 95:7 תִשְׁמָעוּ → תִשְׁמָֽעוּ · 95:9 נִסּוּנִי → נִסּֽוּנִי · 96:12 יָעַר → יָֽעַר · 98:1 הוֹשִׁיעָה → הוֹשִֽׁיעָה · 98:4 וְזַמֵּרוּ → וְזַמֵּֽרוּ · 98:8 יְרַנֵּנוּ → יְרַנֵּֽנוּ · 99:7 לָמוֹ → לָֽמוֹ · 100:4 הוֹדוּ → הֽוֹדוּ · 101:1 אֲזַמֵּרָה → אֲזַמֵּֽרָה · 101:2 בֵּֽיתִי → בֵּיתִי · 101:7 בֵּֽיתִי → בֵּיתִי · 102:27 יֹאבֵדוּ → יֹאבֵֽדוּ · 102:27 וְיַחֲלֹפוּ → וְיַחֲלֹֽפוּ · 105:2 שִׁירוּ → שִֽׁירוּ · 105:14 וַיּוֹכַח → וַיּֽוֹכַח · 105:19 צְרָפָתְהוּ → צְרָפָֽתְהוּ · 105:44 יִירָשׁוּ → יִירָֽשׁוּ · 106:6 הִרְשָׁעְנוּ → הִרְשָֽׁעְנוּ · 106:14 וַיִּתְאַֽוּוּ → וַיִּתְאַוּוּ · 106:29 וַיַּכְעִיסוּ → וַיַּכְעִֽיסוּ · 106:32 וַיַּקְצִיפוּ → וַיַּקְצִֽיפוּ · 106:40 וַיִּחַר → וַיִּֽחַר · 106:43 וְהֵמָּה → וְהֵֽמָּה · 107:4 מָצָאוּ → מָצָֽאוּ · 107:11 נָאָצוּ → נָאָֽצוּ · 107:36 וַיּוֹשֶׁב → וַיּֽוֹשֶׁב · 107:42 פִּיהָ → פִּֽיהָ · 108:3 שָּׁחַר → שָּֽׁחַר · 108:6 רוּמָה → רֽוּמָה · 108:13 הָבָה → הָֽבָה · 109:7 בְּהִשָּֽׁפְֿטוֹ → בְּהִשָּׁפְֿטוֹ · 109:19 וּלְמֵזַח → וּלְמֵֽזַח · 109:19 יַחְגְּֿרֶהָ → יַחְגְּֿרֶֽהָ · 109:21 אִֽתִּי → אִתִּי · 115:2 לָמָּה → לָֽמָּה · 115:8 בָּֽהֶם → בָּהֶם · 116:7 עָלָיְכִי → עָלָֽיְכִי · 116:15 הַמָּוְֽֿתָה → הַמָּֽוְֿתָה · 118:3 יֹאמְֿרוּ → יֹֽאמְֿרוּ · 118:4 יֹאמְֿרוּ → יֹֽאמְֿרוּ · 118:13 עֲזָרָנִי → עֲזָרָֽנִי · 118:18 נְתָנָנִי → נְתָנָֽנִי · 118:19 אָבֹא → אָֽבֹא · 118:23 הָיְֽֿתָה → הָֽיְֿתָה · 119:1 תְמִימֵי → תְמִֽימֵי · 119:3 הָלָכוּ → הָלָֽכוּ · 119:36 בָּצַע → בָּֽצַע · 119:37 מֵרְאוֹת → מֵרְֿאוֹת · 119:50 חִיָּתְנִי → חִיָּֽתְנִי · 119:52 וָאֶתְנֶֽחָם → וָאֶתְנֶחָם · 119:53 מֵרְשָׁעִים → מֵרְֿשָׁעִים · 119:54 הָיוּ → הָֽיוּ · 119:56 הָיְֿתָה → הָֽיְֿתָה · 119:63 אָנִי → אָֽנִי · 119:73 עָשׂוּנִי → עָשֽׂוּנִי · 119:85 כָּרוּ → כָּֽרוּ · 119:95 קִֽוּוּ → קִוּוּ · 119:115 סוּרוּ → סֽוּרוּ · 119:128 פִּקּוּדֵי → פִּקּֽוּדֵי · 119:142 אֱֽמֶת → אֱמֶת · 119:145 אֶצֹּרָה → אֶצֹּֽרָה · 119:150 רָחָקוּ → רָחָֽקוּ · 119:151 אֱֽמֶת → אֱמֶת · 119:155 מֵרְשָׁעִים → מֵרְֿשָׁעִים · 119:155 דָרָשׁוּ → דָרָֽשׁוּ · 119:158 וָאֶתְקוֹטָטָה → וָאֶתְקוֹטָֽטָה · 119:158 שָׁמָרוּ → שָׁמָֽרוּ · 122:6 אֹהֲבָיִךְ → אֹהֲבָֽיִךְ · 122:7 בְּאַרְמְֿנוֹתָיִךְ → בְּאַרְמְֿנוֹתָֽיִךְ · 123:4 שָׂבְֿעָה → שָֽׂבְֿעָה · 124:4 נַחְלָה → נַֽחְלָה · 124:7 נִמְלָטְנוּ → נִמְלָֽטְנוּ · 129:2 יָכְֽֿלוּ → יָֽכְֿלוּ · 129:5 יֵבֹשׁוּ → יֵבֹֽשׁוּ · 132:6 יָעַר → יָֽעַר · 132:9 יְרַנֵּנוּ → יְרַנֵּֽנוּ · 132:11 אֱֽמֶת → אֱמֶת · 132:12 בְּרִֽיתִי → בְּרִיתִי · 132:14 אִוִּתִיהָ → אִוִּתִֽיהָ · 132:16 יְרַנֵּנוּ → יְרַנֵּֽנוּ · 135:7 מוֹצֵא → מֽוֹצֵא · 135:11 כְּנָעַן → כְּנָֽעַן · 135:14 יִתְנֶֽחָם → יִתְנֶחָם · 135:18 בָּֽהֶם → בָּהֶם · 140:6 שָׁתוּ → שָֽׁתוּ · 141:1 חוּשָׁה → חֽוּשָׁה · 141:4 פֹּעֲלֵי → פֹּֽעֲלֵי · 141:5 יֶהֶלְמֵנִי → יֶהֶלְמֵֽנִי · 143:12 וְהַאֲבַֽדְתָּ → וְהַאֲבַדְתָּ · 145:4 יַגִּידוּ → יַגִּֽידוּ · 145:7 יְרַנֵּנוּ → יְרַנֵּֽנוּ · 145:11 יְדַבֵּרוּ → יְדַבֵּֽרוּ · 145:15 עֵינֵי → עֵֽינֵי · 145:18 בֶאֱֽמֶת → בֶאֱמֶת · 148:3 כּוֹכְֿבֵי → כּֽוֹכְֿבֵי

### Fonética cambiada (338 palabras no FINAL)
21:12 yujalú → yujalu · 21:14 Rumá → Ruma · 22:5 vatefaletemó → vatefaletemo · 22:6 voshú → voshu · 22:16 ulshoni → ulshoní · 22:20 eyaluti → eyalutí · 22:20 jushá → jusha · 22:24 vegurú → veguru · 32:5 Jatati → Jatatí · 32:5 odi'aja → odi'ajá · 32:5 va'avoni → va'avoní · 32:5 jatati → jatatí · 32:6 yagui'ú → yagui'u · 32:8 'eni → 'ení · 32:11 veguilú → veguilu · 33:1 nava → navá · 33:3 Shirú → Shiru · 33:18 lamyajalim → lameyajalim · 33:20 jiketa → jiketá · 34:3 veyismajú → veyismaju · 34:6 yejparú → yejparu · 34:9 Ta'amu → Ta'amú · 34:21 nishbará → nishbara · 35:2 vekumá → vekuma · 35:3 aní → ani · 35:7 tamenú → támenu · 35:10 ve'ani → ve'aní · 35:13 levushí → levushi · 35:14 kaável → kaavel · 35:21 héaj → heaj · 35:21 héaj → heaj · 35:25 héaj → heaj · 35:28 Ulshoni → Ulshoní · 37:11 vehit'anegu → vehit'anegú · 37:15 tishavarná → tishavarna · 37:19 yevoshú → yevoshu · 37:19 yisba'ú → yisba'u · 37:20 kalú → kalu · 37:22 yikaretú → yikaretu · 38:4 jatati → jatatí · 38:6 ivalti → ivaltí · 38:10 nistará → nistara · 38:11 iti → ití · 38:12 'amadú → 'amadu · 38:19 'avoni → 'avoní · 38:19 mejatati → mejatatí · 38:23 Jushá → Jusha · 39:2 vilshoni → vilshoní · 39:4 bilshoni → bilshoní · 39:5 aní → ani · 39:8 tojalti → tojaltí · 40:14 jushá → jusha · 40:16 héaj → heaj · 40:16 héaj → heaj · 42:1 Koraj → Kóraj · 42:4 Hayetá → Háyeta · 42:8 'avarú → 'avaru · 42:10 lamá → lama · 43:2 lamá → lama · 44:4 uzro'aja → uzro'ajá · 44:7 vekashti → vekashtí · 44:11 lamó → lamo · 44:24 'Urá → 'Ura · 44:25 Lamá → Lama · 45:2 aní → ani · 45:5 émet → emet · 45:7 Kisaja → Kisajá · 45:8 meshajaja → meshajajá · 45:12 vehishtajaví → vehishtájavi · 46:3 nirá → nira · 46:4 Yehemu → Yehemú · 46:7 Hamu → Hamú · 47:7 zamerú → zameru · 48:1 Koraj → Kóraj · 48:6 nivhalu → nivhalú · 49:5 ozni → ozní · 49:7 yithalalú → yithalalu · 49:10 hashajat → hashájat · 49:13 nidmu → nidmú · 49:20 netsaj → nétsaj · 49:21 nidmu → nidmú · 51:2 shavá' → shava' · 51:4 me'avoni → me'avoní · 51:4 umejatati → umejatatí · 51:5 vejatati → vejatatí · 51:8 émet → emet · 51:10 taguelená → taguélena · 51:21 mizbajaja → mizbajajá · 52:7 veyisajaja → veyisajajá · 52:8 yisjakú → yisjaku · 53:2 'osé → 'ose · 53:4 'osé → 'ose · 53:5 po'alé → pó'ale · 53:5 karaú → karau · 53:6 pajadú → pájadu · 53:6 hayá → haya · 54:8 odé → ode · 54:9 'eni → 'ení · 55:7 veeshkoná → veeshkona · 55:9 misa'ar → misá'ar · 56:7 kivu → kivú · 57:6 Rumá → Ruma · 57:8 vaazamerá → vaazamera · 57:9 'Urá → 'Ura · 57:9 shajar → shájar · 57:12 Rumá → Ruma · 58:4 ta'u → ta'ú · 59:4 jatati → jatatí · 59:5 'urá → 'ura · 59:5 likrati → likratí · 59:7 yehemu → yehemú · 59:7 visovevú → visóvevu · 59:13 yesaperú → yesaperu · 59:15 Veyashuvú → Veyashuvu · 59:15 yehemu → yehemú · 59:15 visovevú → visóvevu · 60:4 matá → mata · 60:8 e'lozá → e'loza · 60:13 Havá → Hava · 61:8 veémet → veemet · 62:5 ya'atsu → ya'atsú · 62:6 domí → domi · 64:5 yiraú → yirau · 64:6 lamó → lamo · 64:10 vayaguidú → vayaguidu · 65:9 motsaé → motsae · 65:10 vateshokekehá → vateshokekeha · 65:10 tejinehá → tejineha · 65:13 tajgorená → tajgórena · 66:12 banú → banu · 66:20 meíti → meití · 70:2 jushá → jusha · 70:4 héaj → heaj · 70:4 héaj → heaj · 70:6 jushá → jusha · 71:1 evoshá → evosha · 71:7 majasí → májasi · 71:14 vehosafti → vehosaftí · 71:18 zero'aja → zero'ajá · 72:9 yelajejú → yelajeju · 72:10 yakrivú → yakrivu · 72:12 ve'ani → ve'aní · 73:5 yenuga'ú → yenuga'u · 73:6 lamó → lamo · 73:8 yedaberú → yedaberu · 73:10 lamó → lamo · 73:12 hisgu → hisgú · 73:14 vetojajti → vetojajtí · 73:28 shati → shatí · 74:18 niatsu → niatsú · 75:11 teromamná → teromamna · 78:7 yintsorú → yintsoru · 78:12 Tso'án → Tso'an · 78:16 vayored → vayóred · 78:24 lamó → lamo · 78:25 lasová' → lasova' · 78:30 zarú → zaru · 78:32 jateú → játeu · 78:37 neemnu → neemnú · 78:43 Tso'án → Tso'an · 78:45 báhem → bahem · 78:56 shamarú → shamaru · 78:57 nehpeju → nehpejú · 78:63 ajelá → ájela · 78:63 hulalú → hulalu · 78:64 tivkená → tivkena · 78:66 lamó → lamo · 78:69 Vayivén → Vayiven · 79:6 karaú → karau · 79:11 zero'aja → zero'ajá · 79:11 temuta → temutá · 80:4 venivashe'á → venivashe'a · 80:7 lamó → lamo · 80:8 venivashe'á → venivashe'a · 80:9 vatita'ehá → vatita'eha · 80:13 Lamá → Lama · 80:14 miya'ar → miyá'ar · 80:17 yovedú → yovedu · 80:20 venivashe'á → venivashe'a · 81:3 utnu → utnú · 81:6 'Édut → 'Edut · 81:7 ta'avorená → ta'avórena · 81:14 yehalejú → yehaleju · 81:16 yejajashú → yejájashu · 82:3 hatsdikú → hatsdiku · 82:4 hatsilú → hatsilu · 82:5 mosedé → mósede · 82:7 tipolú → tipolu · 86:1 aní → ani · 86:15 veémet → veemet · 88:5 yoredé → yórede · 88:10 'Eni → 'Ení · 89:5 Kisaja → Kisajá · 89:6 pilaja → pilajá · 89:13 yeranenú → yeranenu · 89:15 veémet → veemet · 89:20 vejazon → vejazón · 89:24 Vejatoti → Vejatotí · 89:26 Vesamti → Vesamtí · 89:28 aní → ani · 89:29 uvriti → uvrití · 89:30 Vesamti → Vesamtí · 89:32 yishmorú → yishmoru · 89:33 Ufakadti → Ufakadtí · 89:35 beriti → berití · 89:41 mejita → mejitá · 90:3 shuvú → shuvu · 90:9 panu → panú · 90:10 vana'ufá → vana'ufa · 92:8 vayatsitsú → vayatsitsu · 92:11 karni → karní · 92:11 baloti → balotí · 92:12 'eni → 'ení · 92:14 yafrijú → yafriju · 93:2 Kisaja → Kisajá · 93:5 neemnu → neemnú · 94:3 ya'alozú → ya'alozu · 94:5 ye'anu → ye'anú · 94:6 yeratsejú → yeratseju · 94:8 taskilú → taskilu · 94:10 da'at → dá'at · 94:13 shajat → shájat · 94:17 shajná → shajená · 94:21 yarshi'ú → yarshi'u · 95:6 Boú → Bou · 95:7 tishma'ú → tishma'u · 96:9 Hishtajavu → Hishtajavú · 96:12 ya'ar → yá'ar · 97:2 va'aráfel → va'arafel · 97:7 hishtajavu → hishtajavú · 98:4 vezamerú → vezameru · 98:8 yeranenú → yeranenu · 99:5 vehishtajavu → vehishtajavú · 99:7 lamó → lamo · 99:9 vehishtajavu → vehishtajavú · 100:4 hodú → hodu · 101:1 azamerá → azamera · 101:2 beti → betí · 101:5 Meloshni → Meloshní · 101:7 beti → betí · 102:1 le'ani → le'aní · 102:21 temuta → temutá · 102:27 yovedú → yovedu · 102:27 veyajalofú → veyajalofu · 105:2 Shirú → Shiru · 105:14 vayojaj → vayójaj · 105:44 yirashú → yirashu · 106:11 méhem → mehem · 106:14 Vayitavu → Vayitavú · 106:25 Vayeragnu → Vayeragnú · 106:29 Vayaj'isú → Vayaj'isu · 106:32 Vayaktsifú → Vayaktsifu · 106:40 Vayijar → Vayíjar · 106:43 vehemá → vehema · 107:4 Ta'u → Ta'ú · 107:4 matsaú → matsau · 107:5 báhem → bahem · 107:11 naatsú → naatsu · 107:17 yit'anu → yit'anú · 107:36 Vayoshev → Vayóshev · 107:42 pihá → piha · 108:3 shajar → shájar · 108:6 Rumá → Ruma · 108:13 Havá → Hava · 109:7 Behisháfeto → Behishafetó · 109:19 ulmezaj → ulmézaj · 109:19 yajguerehá → yajguereha · 109:21 iti → ití · 111:7 émet → emet · 111:8 beémet → beemet · 115:2 Lamá → Lama · 115:8 báhem → bahem · 116:4 ana → aná · 116:7 'alaijí → 'alaiji · 116:8 'eni → 'ení · 116:16 Ana → Aná · 117:2 veémet → veemet · 118:3 Yomerú → Yómeru · 118:4 Yomerú → Yómeru · 118:19 avó → avo · 118:25 hoshi'a → hoshi'á · 118:25 hatslija → hatslijá · 119:1 temimé → temime · 119:3 halajú → halaju · 119:23 yashevu → yashevú · 119:36 batsá' → batsa' · 119:43 émet → emet · 119:52 vaetnéjam → vaetnejam · 119:54 hayú → hayu · 119:56 hayetá → háyeta · 119:63 aní → ani · 119:85 Karú → Karu · 119:95 kivu → kivú · 119:115 Surú → Suru · 119:128 pikudé → pikude · 119:142 émet → emet · 119:145 etsorá → etsora · 119:150 rajakú → rajaku · 119:151 émet → emet · 119:155 darashú → darashu · 119:158 vaetkotatá → vaetkotata · 119:158 shamarú → shamaru · 119:160 émet → emet · 119:161 pájad → pajad · 122:5 yashevu → yashevú · 122:6 ohavayij → ohaváyij · 122:7 bearmenotayij → bearmenotáyij · 123:4 save'á → sáve'a · 124:4 najlá → najla · 129:5 Yevoshú → Yevoshu · 131:1 ramu → ramú · 132:3 beti → betí · 132:6 ya'ar → yá'ar · 132:9 yeranenú → yeranenu · 132:11 émet → emet · 132:12 beriti → berití · 132:12 ve'edoti → ve'edotí · 132:14 ivitihá → ivitiha · 132:16 yeranenú → yeranenu · 134:2 yedéjem → yedejem · 135:7 motsé → motse · 135:11 Kena'án → Kena'an · 135:14 yitnéjam → yitnejam · 135:18 báhem → bahem · 140:6 shatú → shatu · 141:1 jushá → jusha · 141:3 Shita → Shitá · 141:4 po'alé → pó'ale · 143:10 rujaja → rujajá · 143:12 vehaavadta → vehaavadtá · 145:4 yaguidú → yaguidu · 145:7 yeranenú → yeranenu · 145:11 yedaberú → yedaberu · 145:15 'Ené → 'Ene · 145:18 veémet → veemet · 146:6 émet → emet · 148:3 kojevé → kójeve · 149:9 báhem → bahem

FINAL, solo «émet» → «emet»: 15:2, 25:10, 31:6, 69:14, 85:11, 85:12. Fuera de Tehilim, 15 veces: Hadlakat Nerot (Ashkenazí y Sfard), Perek Shirá y Kriat Shemá al Hamitá (los tres nusaj).

## Salmo 22: medición a ciegas (31/12/2026)
Capturas de ArtScroll del titular (vv 1–17 y 16–32), contra la predicción congelada, antes de corregir nada.

| | Bien | Faltan | Sobran |
| --- | --- | --- | --- |
| Rafé | 26 | 0 | 0 |
| Meteg | 61 | 1 (22:9 חָֽפֵץ) | 1 (22:23 אֲהַלְֿלֶךָּ) |

- Fonética: 253 palabras, 1 mal: 22:9 «jafets» → «jáfets».
- 22:23: la palabra es grave («ahaleleka») y ArtScroll no le imprimió el meteg. Se sigue la captura, como en 2:8 y 9:5.
- 22:3: ArtScroll דוּמִיָּה, máster דֻמִיָּה. Se lee igual; queda como ArtScroll.
- Faltaba la puntuación interna de casi todos los versículos: agregada desde la captura.
- Mayúscula por la regla del titular: 22:4 «VeAtá» y 22:10 «Ki Atá».
- Hebreo y fonética pasan a FINAL (56 salmos). Respaldo `jd_backup_20261231_*_pre_salmo_22`.

## Mejoras del motor que salieron del salmo 22
1. **Palabra grave con dos marcas en el Códice.** En חָפֵץ el Códice marca dos letras y el motor tomaba la última. Cambia 22:9, 94:9 (yótser) y 105:28 (Shálaj), y también 10:11 שָֽׁכַח y 18:20 חָֽפֵץ, que en la captura llevan meteg.
2. **Vav que da vuelta el tiempo, en el tercer párrafo del Shemá y tres textos más.** וְאָמַרְתָּ «veamartá», וְהַאֲזַנְתָּ «vehaazantá», וְשָׁמַרְתָּ «veshamartá», וְשָׁכַבְתָּ «veshajavtá». Lista cerrada: contraejemplo «vekilkalta».
3. **Probada y retirada:** meteg automático en יַֽחַד, פַּֽחַד y parecidas. Chocaba con el Birkat Sefaradí aprobado, que tiene יַחַד sin meteg. Falta verlo en la foto.

Medición con los 56 FINAL (optimista, porque se ajustó con esos mismos salmos): rafé 537 bien, 5 faltan, 5 sobran; meteg 1.485 bien, 20 faltan, 3 sobran.

## Birkat Hamazón: motor contra texto (solo comparado, sin tocar)
La fonética coincide palabra por palabra en Ashkenazí, Sefaradí - Artscroll y Combinado, salvo «Lamnatséaj».

**Ashkenazí: 10 diferencias reales, vistas en el PDF de ArtScroll. El máster está bien; falla el motor.** וְאַֽחַר כֵּן בָּֽאוּ · נָֽתַן לָךְ · וּבַֽעַל הַנֶּחָמוֹת · וְיִתְפָּֽאַר · וּלְנֵֽצַח · בַּֽעַל הַבַּֽיִת (dos veces) · כֻּלָּֽנוּ יַֽחַד · וְרָעֵֽבוּ · נִסִּים sin meteg en יַעֲשֶׂה.

**Sefaradí - Artscroll y Combinado: para mirar en la foto.**
1. לַמְנַצֵּֽחַ בִּנְגִינֹת: sin rafé. El Salmo 67 FINAL tiene לַמְֿנַצֵּֽחַ («Lamenatséaj»).
2. בְּנַֽחַת וְלֹא בְצַעַר: בְצַעַר sin meteg.
3. אֶת־סֻכַּת (Sucot): סֻכַּת sin meteg.
4. יַחַד בִּבְרָכָה: sin meteg. El Ashkenazí de ArtScroll lleva יַֽחַד.
5. וְעֹשֶׂה־חֶֽסֶד: sin meteg. El Salmo 18:51 FINAL tiene וְעֹֽשֶׂה, sin maqaf.
6. Solo Sefaradí - Artscroll, rúbrica del zimún: אֱלֹהֵינוּ sin meteg.

Al revés, el texto tiene meteg y el motor no lo pone: בַּֽעַל הַנֶּחָמוֹת, בַּֽעַל־הַבַּֽיִת, וּבַֽעַל הַסְּֿעוּדָה.

## Otros textos corregidos con el motor nuevo (31/12/2026)
Solo celdas en «Revisión fina» o «Texto obtenido». Las marcas son propuesta del motor, no ArtScroll. Donde el texto cita un salmo FINAL, manda el FINAL. No se tocó ninguna celda aprobada ni Birkat Hamazón.

### Hebreo (125 palabras, 68 formas)
| Antes | Ahora | Dónde |
| --- | --- | --- |
| וְהַזְּמַנִּים | וְהַזְּֿמַנִּים | Bendiciones compensatorias · Ashkenazí ×2 |
| אָבִינוּ | אָבִֽינוּ | Bendición de los hijos · Ashkenazí ×2, Sfard ×2 |
| בָּֽהֶם | בָּהֶם | Birkat Me’en Shalosh · Jabad; Jánuca · Encendido de velas · Ashkenazí, Jabad, Sefaradí; Perek Shirá · General ×4 |
| וְלִשְׂבּוֹעַ | וְלִשְׂבּֽוֹעַ | Birkat Me’en Shalosh · Ashkenazí, Sfard |
| וִיהַלְֿלוּהָ | וִיהַלְֿלֽוּהָ | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| וַיְאַשְּֿׁרוּהָ | וַיְאַשְּֿׁרֽוּהָ | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| וַתָּקׇם | וַתָּֽקׇם | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| חַיִל | חַֽיִל | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| פִּיהָ | פִּֽיהָ | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| אֱֽמֶת | אֱמֶת | Hadlakat Nerot · Sfard; Kriat Shemá al Hamitá · Jabad; Perek Shirá · General |
| מְלֶאכֶת | מְלֶֽאכֶת | Hadlakat Nerot · Sfard |
| וְנֹחַ | וְנֹֽחַ | Havdalá · Sefaradí |
| לַיְּהוּדִים | לַיְּֿהוּדִים | Havdalá · Sefaradí |
| הַשְּׁכִינָה | הַשְּֿׁכִינָה | Igueret HaRamban · General |
| יַבִּיטוּ | יַבִּֽיטוּ | Igueret HaRamban · General |
| שֶׁתִּקְרָאֶנָּה | שֶׁתִּקְרָאֶֽנָּה | Igueret HaRamban · General |
| אֱלֹהֵינוּ | אֱלֹהֵֽינוּ | Kidush de Shabat y Yom Tov · Ashkenazí ×3; Netilat Yadáyim y Hamotsí · Ashkenazí ×2 |
| בָנוּ | בָֽנוּ | Kidush de Shabat y Yom Tov · Ashkenazí |
| הִנְחִילָנוּ | הִנְחִילָֽנוּ | Kidush de Shabat y Yom Tov · Ashkenazí |
| וְצִוָּנוּ | וְצִוָּֽנוּ | Kidush de Shabat y Yom Tov · Ashkenazí; Netilat Yadáyim y Hamotsí · Ashkenazí |
| מֶלֶךְ | מֶֽלֶךְ | Kidush de Shabat y Yom Tov · Ashkenazí ×3; Netilat Yadáyim y Hamotsí · Ashkenazí ×2 |
| קִדְּֿשָׁנוּ | קִדְּֿשָֽׁנוּ | Kidush de Shabat y Yom Tov · Ashkenazí ×2; Netilat Yadáyim y Hamotsí · Ashkenazí |
| בַּכֵּסֶה | בַּכֵּֽסֶה | Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí, Jabad + Sefaradí, Sfard |
| וַיָּנַח | וַיָּֽנַח | Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí, Jabad + Sefaradí, Sfard |
| אֱלֹהָיִךְ | אֱלֹהָֽיִךְ | Kriat Shemá al Hamitá · Ashkenazí |
| אִמְֿרוּ | אִמְרוּ | Kriat Shemá al Hamitá · Ashkenazí ×4 |
| אֶמֶת | אֱמֶת | Kriat Shemá al Hamitá · Jabad |
| וְאֶתְּנָה | וְאֶתְּֿנָה | Kriat Shemá al Hamitá · Ashkenazí |
| וַאֲחֻזָּתְךָ | וַאֲחֻזָּתְֿךָ | Kriat Shemá al Hamitá · Ashkenazí |
| חָטָאנוּ | חָטָֽאנוּ | Kriat Shemá al Hamitá · Jabad ×2 |
| חוֹסֵי | חֽוֹסֵי | Kriat Shemá al Hamitá · Ashkenazí |
| כַּֽמֹּץ | כַּמֹּץ | Kriat Shemá al Hamitá · Ashkenazí |
| לַמְנַצֵּֽחַ | לַמְֿנַצֵּֽחַ | Kriat Shemá al Hamitá · Jabad |
| רָבּוּ׃ | רָֽבּוּ׃ | Kriat Shemá al Hamitá · Ashkenazí |
| שֶּׁחָטָאתִי | שֶּׁחָטָֽאתִי | Kriat Shemá al Hamitá · Sefaradí |
| שֶׁחָטָאתִי | שֶׁחָטָֽאתִי | Kriat Shemá al Hamitá · Ashkenazí, Jabad |
| שָׁבַע | שָֽׁבַע | Kriat Shemá al Hamitá · Jabad |
| שׇׁמְֿרֵֽנִי | שׇׁמְרֵֽנִי | Kriat Shemá al Hamitá · Sefaradí |
| תְּנַפְּצֵם׃ | תְּנַפְּֿצֵם׃ | Kriat Shemá al Hamitá · Ashkenazí |
| תִּעְתָּעְנוּ | תִּעְתָּֽעְנוּ | Kriat Shemá al Hamitá · Jabad |
| תֶּחֱטָאוּ | תֶּחֱטָֽאוּ | Kriat Shemá al Hamitá · Ashkenazí ×4 |
| בֹּאוּ | בֹּֽאוּ | Perek Shirá · General |
| בֹּגְֿדֵי | בֹּֽגְֿדֵי | Perek Shirá · General |
| דָּעַת | דָּֽעַת | Perek Shirá · General |
| הֵיטִיבָה | הֵיטִֽיבָה | Perek Shirá · General |
| הֵפֵרוּ | הֵפֵֽרוּ | Perek Shirá · General |
| הָקִיצָה | הָקִֽיצָה | Perek Shirá · General |
| הָרִיעוּ | הָרִֽיעוּ | Perek Shirá · General |
| הוֹדִיעוּ | הוֹדִֽיעוּ | Perek Shirá · General |
| וְיֹשְֿׁבֵי | וְיֹֽשְׁבֵי | Perek Shirá · General |
| וְנִכְרָעָה | וְנִכְרָֽעָה | Perek Shirá · General |
| חָזוּ | חָֽזוּ | Perek Shirá · General |
| יְהַלֵּכוּ | יְהַלֵּֽכוּ | Perek Shirá · General |
| יְזַמֶּרְֿךָ | יְזַמֶּרְךָ | Perek Shirá · General |
| יְרַנֵּנוּ | יְרַנֵּֽנוּ | Perek Shirá · General |
| יְשַׁוֵּעוּ | יְשַׁוֵּֽעוּ | Perek Shirá · General |
| מָצְֿאָה | מָֽצְֿאָה | Perek Shirá · General |
| מוֹצֵא | מֽוֹצֵא | Perek Shirá · General |
| שִׁירוּ | שִֽׁירוּ | Perek Shirá · General |
| שִׂיחוּ | שִֽׂיחוּ | Perek Shirá · General |
| שָׁמַע | שָֽׁמַע | Perek Shirá · General |
| שָׁתָה | שָֽׁתָה | Perek Shirá · General |
| תַּגְבִּיהַּ | תַּגְבִּֽיהַּ | Perek Shirá · General |
| כּוֹחַ | כּֽוֹחַ | Plegaria de agradecimiento · Ashkenazí, Jabad, Sefaradí, Sfard |
| הַמִּתְרַגְּשׁוֹת | הַמִּתְרַגְּֿשׁוֹת | Tefilat HaDerej · Ashkenazí |
| וְתִסְמְכֵֽנוּ | וְתִסְמְֿכֵֽנוּ | Tefilat HaDerej · Sefaradí |
| וְתִתְּנֵֽנוּ | וְתִתְּֿנֵֽנוּ | Tefilat HaDerej · Ashkenazí, Sefaradí |
| מִלְּפָנֶֽיךָ | מִלְּֿפָנֶֽיךָ | Tefilat HaDerej · Ashkenazí, Sefaradí |

### Fonética (145 palabras, 67 formas)
| Antes | Ahora | Dónde |
| --- | --- | --- |
| báhem | bahem | Birkat Me’en Shalosh · Jabad; Jánuca · Encendido de velas · Ashkenazí, Jabad, Sefaradí; Kriat Shemá al Hamitá · Ashkenazí, Jabad; Perek Shirá · General ×4 |
| 'aseta | 'asetá | Eshet Jail · Ashkenazí ×2, Jabad ×2, Sefaradí ×2, Sfard ×2 |
| Pihá | Piha | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| Vatakom | Vatákom | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| lakena'ani | lakena'aní | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| le'ani | le'aní | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard; Perek Shirá · General |
| vaiasheruhá | vaiasheruha | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| vihaleluhá | vihaleluha | Eshet Jail · Ashkenazí, Jabad, Sefaradí, Sfard |
| melejet | meléjet | Hadlakat Nerot · Ashkenazí, Sfard |
| Laihudim | Layehudim | Havdalá · Sefaradí |
| hoshi'a | hoshí'a | Havdalá · Ashkenazí, Jabad, Sfard |
| hashejina | hashejiná | Igueret HaRamban · General |
| shetikraená | shetikraena | Igueret HaRamban · General |
| vinaseaja | vinaseajá | Igueret HaRamban · General |
| yabitú | yabitu | Igueret HaRamban · General |
| yikraaja | yikraajá | Igueret HaRamban · General |
| haguedola | haguedolá | Jánuca · Encendido de velas · Ashkenazí, Jabad, Sefaradí |
| hasegula | hasegulá | Jánuca · Encendido de velas · Ashkenazí, Jabad, Sefaradí |
| nikbetsu | nikbetsú | Jánuca · Encendido de velas · Ashkenazí, Jabad, Sefaradí |
| bakesé | bakese | Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí, Jabad + Sefaradí, Sfard |
| vayanaj | vayánaj | Kidush del día · Shabat y fiestas · Ashkenazí + Sefaradí, Jabad + Sefaradí, Sfard |
| vayikadeshehu | vaikadeshehu | Kidush del día · Shabat y fiestas · Jabad + Sefaradí |
| Elohayij | Eloháyij | Kriat Shemá al Hamitá · Ashkenazí |
| Lamnatséaj | Lamenatséaj | Kriat Shemá al Hamitá · Jabad |
| Shomereni | Shomreni | Kriat Shemá al Hamitá · Sefaradí |
| aléhem | alehem | Kriat Shemá al Hamitá · Ashkenazí, Jabad, Sefaradí; Kriat Shemá de bolsillo · Ashkenazí, Jabad, Sefaradí |
| bemamoni | bemamoní | Kriat Shemá al Hamitá · Ashkenazí, Jabad, Sefaradí |
| bájem | bajem | Kriat Shemá al Hamitá · Ashkenazí, Jabad, Sefaradí; Kriat Shemá de bolsillo · Ashkenazí, Jabad, Sefaradí |
| imerú | imrú | Kriat Shemá al Hamitá · Ashkenazí ×4 |
| jatanú | jatanu | Kriat Shemá al Hamitá · Jabad ×2 |
| josé | jose | Kriat Shemá al Hamitá · Ashkenazí |
| me'avoni | me'avoní | Kriat Shemá al Hamitá · Jabad |
| mizbajaja | mizbajajá | Kriat Shemá al Hamitá · Jabad |
| rabú | rabu | Kriat Shemá al Hamitá · Ashkenazí |
| shavá' | shava' | Kriat Shemá al Hamitá · Jabad |
| tejetaú | tejetau | Kriat Shemá al Hamitá · Ashkenazí ×4 |
| umejatati | umejatatí | Kriat Shemá al Hamitá · Jabad |
| veamarta | veamartá | Kriat Shemá al Hamitá · Ashkenazí, Jabad, Sefaradí; Kriat Shemá de bolsillo · Ashkenazí, Jabad, Sefaradí |
| vehaazanta | vehaazantá | Kriat Shemá al Hamitá · Ashkenazí |
| vejatati | vejatatí | Kriat Shemá al Hamitá · Jabad |
| veshajavta | veshajavtá | Kriat Shemá al Hamitá · Jabad, Sefaradí |
| veshamarta | veshamartá | Kriat Shemá al Hamitá · Ashkenazí |
| yerushalim | Yerushaláyim | Kriat Shemá al Hamitá · Jabad |
| boguedé | bóguede | Perek Shirá · General |
| boú | bou | Perek Shirá · General |
| da'at | dá'at | Perek Shirá · General |
| hakitsá | hakitsa | Perek Shirá · General |
| hari'ú | hari'u | Perek Shirá · General |
| heferú | heferu | Perek Shirá · General |
| hetivá | hetiva | Perek Shirá · General |
| hodi'ú | hodi'u | Perek Shirá · General |
| jazú | jazu | Perek Shirá · General |
| matseá | mátsea | Perek Shirá · General |
| motsé | motse | Perek Shirá · General |
| najamu | najamú | Perek Shirá · General ×2 |
| nava | navá | Perek Shirá · General |
| shamá' | shama' | Perek Shirá · General |
| shirú | shiru | Perek Shirá · General |
| sijú | siju | Perek Shirá · General |
| sonaaja | sonaajá | Perek Shirá · General |
| venijra'á | venijra'a | Perek Shirá · General |
| venikraaja | venikraajá | Perek Shirá · General |
| veyoshevé | veyósheve | Perek Shirá · General |
| yehalejú | yehaleju | Perek Shirá · General |
| yeranenú | yeranenu | Perek Shirá · General |
| yeshave'ú | yeshave'u | Perek Shirá · General |
| kesamejaja | kesamejajá | Sheva Berajot · Ashkenazí + Sefaradí, Ashkenazí, Jabad, Sefaradí, Sfard |

En Tehilim no FINAL: 94:9 יֹצֵר → יֹֽצֵר, yotser → yótser; 105:28 שָׁלַח → שָֽׁלַח, Shalaj → Shálaj.

### Sin tocar, para decidir
- Hadlakat Nerot Ashkenazí (aprobado): אֱֽמֶת con meteg en la primera letra; «emet» va con el acento al final.
- 31:5 «ki atá ma'uzí» y 139:13 «Ki atá kanita» (FINAL): «atá» en minúscula, contra la regla de mayúscula reverencial.
- 51:10 תָּגֵלְנָה: «taguelená» queda como estaba; el acento es dudoso.
- Letras sin nikud repetidas en salmos no FINAL (doble lectura del texto de origen): 21:2, 38:21, 39:1, 41:3, 49:15, 51:4, 54:7, 55:16, 56:7, 59:11, 59:16, 60:7, 66:7, 71:12, 71:20, 72:17, 73:2, 73:10, 73:16, 74:6, 74:11, 79:10, 89:18, 89:29, 92:16, 100:3, 101:5, 102:24, 105:18, 105:28, 119:79, 119:147, 119:161, 123:4, 129:3, 140:10, 140:11, 140:13, 145:6.
