// 28/12/2026 · Clases encontradas al pasar el Tanaj completo (Miqra según la Masorá, con teamim) por el motor.
// Las formas van sin teamim ni meteg, como las escribe el usuario. Son palabras sueltas: el corpus no se guarda en el repo.
import assert from 'node:assert/strict';import {loadEngine} from './forzada/motor.mjs';
const e=loadEngine();
const T=`נִמְלָטְתִּי Nimlatti|נִכְלָמְתִּי Nijlamti|נִשְׁקָפְתִּי Nishkafti|נִכְבָּדְתָּ Nijbadta|נִמְשָׁלְתָּ Nimshalta|אֶגְאָלְתִּי Egalti|קְטָרְתִּי Ketorti|וּקְטָרְתִּי Uktorti
מְבָרְכֶיךָ Mevarejeja|וּמְבָרְכֶיךָ Umvarejeja|מְשָׁרְתֵי Meshareté|מָתְנֵינוּ Motnenu
הִמָּכְרוֹ Himajeró|הִשָּׁמְדָם Hishamedam|הִשָּׁמְרִי Hishamerí|הִמָּלְטִי Himaletí|הֵרָגְעִי Herague'í|הַדָּבְרוֹ Hadovró|זָכְרֵנִי Zojreni|עָצְמִי 'Otsmí
חָכְמוּ Jajemú|חָכְמָה Jojmá|קָדְשׁוֹ Kodshó
וּלְמָעְלָה Ulma'la|לְמָעְלָה Lema'la|וּלְמַעְלָה Ulma'la
עָרְלָתָם 'Orlatam|עָרְלָה 'Orlá|וְעָרְלַת Ve'orlat|אֲנָֽחְנוּ Anajnu|קָֽמְנוּ Kamnu|שְׁטָפָֽתְנִי Shetafatni|כֹּרְתֵי Koreté|אִנָּצְלָה Inatselá|בְּחָרְפָם Bejarfam|לָרְשָׁעִים Laresha'im|לְשָׁרְתָם Lesharetam|בָּרְחֹבוֹת Barejovot
וַיִּקָּבְצוּ Vayikavetsú|יִשָּׁבְעוּ Yishave'ú|וַיִּתְפָּקְדוּ Vayitpakedú|שְׂמֹאול Semol|יְקַוּוּ Yekavú`;
for(const p of T.split(/[|\n]/)){const [h,x]=p.split(' ');for(const w of [h,h.normalize('NFD')])assert.equal(e.phonetize(w),x,h);}
for(const w of ['בְּחָרְפָם','הַדָּרְבָן']){assert.equal(e.applyVisualMarks(w,{rafe:true}).includes('\u05BF'),false,w+' sin rafé');assert.equal(e.readingAlerts(w)[0]?.tipo,'ambigua',w);}
console.log('PASS: clases del Tanaj');
