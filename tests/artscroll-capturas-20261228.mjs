import assert from 'node:assert/strict';import {loadEngine} from './forzada/motor.mjs';
// Leído en las capturas de ArtScroll del titular (Drive), 28/12/2026: con rafé (shevá na) y sin rafé (shevá muda).
const e=loadEngine();
const con='עָתְקָה 6:8|יֻֽכְלוּ 18:39|הַמְאַזְּרֵֽנִי 18:33|הַמְיַחֲלִים 31:25|הַמְבַשְּׂרוֹת 68:12|וְלַמְנַחֲמִים 69:21|מֵרְאוֹת 69:24|הַמְקָרֶה 104:3|הַמְהַלֵּךְ 104:3|הַמְשַׁלֵּֽחַ 104:10|יְגֻֽרְךָ 5:5|הוֹלְלִים 5:6|צוֹרְרִי 7:5|וַיְכוֹנְנֶֽהָ 7:13|מִיָּֽרְדִי 30:4|יִכָּֽלְמוּ 69:7|נָפְלוּ 69:10|וָאֶתְּנָה 69:12';
const sin='אִמְרוּ 4:5|דִּבְרֵי 7:1|יִטְרֹף 7:3|שׇׁפְטֵֽנִי 7:9|וּכְלָיוֹת 7:10|וְאֶעֶלְצָה 9:3|יִדְכֶּה 10:10|שׇׁמְרֵֽנִי 17:8|אֶרְחׇמְךָ 18:2|וּמְשַׂנְאַי 18:41|שְׁטָפָֽתְנִי 69:3|אֲכָלָֽתְנִי 69:10|הַמְעַד 69:24|תֶּחְשַֽׁכְנָה 69:24|תֵּאָלַֽמְנָה 31:19';
for(const [list,want] of [[con,true],[sin,false]])for(const x of list.split('|')){const [w,ref]=x.split(' ');assert.equal(e.applyVisualMarks(w,{rafe:true}).includes('\u05BF'),want,x+(want?' lleva':' no lleva')+' rafé en ArtScroll '+ref);}
assert.ok(!e.applyVisualMarks('הַמְעַטְּרֵֽכִי',{rafe:true}).normalize('NFD').startsWith('הַמְֿ'.normalize('NFD')),'103:4 sin rafé en la מ');
console.log('PASS: rafé leído en capturas ArtScroll (34)');
