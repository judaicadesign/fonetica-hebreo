import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {extractEngine} from '../scripts/extract-engine.mjs';
const source=extractEngine(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'));
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const api=vm.runInNewContext(stub+source+';({phonetize,reviewedArtScrollTokens,rawTranslit});',{}, {timeout:20000});
const cases=['./fixtures/artscroll-reviewed-23-126-137.json','./fixtures/artscroll-reviewed-ten-psalms.json'].flatMap(f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url),'utf8')));
for(const c of cases){assert.equal(api.phonetize(c.hebrew),c.phonetic,c.ref);assert.equal(api.phonetize(c.hebrew.normalize('NFD')),c.phonetic,c.ref+' NFD');assert.equal(api.phonetize(c.hebrew.replaceAll(' ','  ')),c.phonetic,c.ref+' spaces');assert.equal(api.phonetize(c.hebrew.replaceAll('יְהֹוָה','יְיָ')),c.phonetic,c.ref+' divine alias');}
assert.equal(api.reviewedArtScrollTokens('אַתָּה שְׁמוֹ וְשַׁבְתִּי').size,0,'Unreviewed contexts must remain separate');
assert.equal(api.reviewedArtScrollTokens('יָבֽוֹא').size,0,'Arbitrary meteg does not establish ArtScroll provenance');
const v3=cases.find(c=>c.ref==='23:3');assert.match(v3.hebrew,/בְמַעְגְּלֵי/);assert.doesNotMatch(v3.hebrew,/בְּמַעְגְּלֵי/);assert.match(api.phonetize(v3.hebrew),/vema'guelé/);
assert.equal(api.reviewedArtScrollTokens(v3.hebrew.replace('בְמַעְגְּלֵי','בְּמַעְגְּלֵי')).size,0,'Different nikud is not silently corrected by the engine');
for(const [word,expected] of [['הָיוּ','hayú'],['קִוְּתָה','kivetá'],['עֲוֺנֹתָיו',"'avonotav"],['עִמְּךָ',"'imejá"]])assert.equal(api.rawTranslit(word),expected,word);
const at=ref=>cases.find(c=>c.ref===ref);
assert.match(at('91:5').phonetic,/mipájad/);assert.match(at('83:13').phonetic,/níresha/);assert.doesNotMatch(at('83:13').phonetic,/nirshá/);assert.match(at('112:1').phonetic,/^HaleluYah/);
assert.match(at('20:9').hebrew,/קַֽמְנוּ/);assert.doesNotMatch(at('20:9').hebrew,/קַּ/);assert.match(at('120:5').hebrew,/לִּי/);
console.log('PASS: 118 reviewed verses, source-scoped stress, NFC/NFD, unchanged undotted bet and unreviewed counterexamples');

// User-confirmed ArtScroll vocal sheva on mem; no extra e on the lamed.
for(const [word,expected] of [["עַמְּךָ","'amejá"],["וּלְעַמְּךָ","ul'amejá"],["לְעַמְּךָ","le'amejá"]]){
 assert.equal(api.rawTranslit(word,"final"),expected,word+' structural rule');
 assert.equal(api.phonetize("וְזִכְרוֹן כָּל "+word).split(' ').at(-1),expected,word+' legacy bypass');
 assert.equal(api.phonetize("וְזִכְרוֹן כָּל "+word.normalize('NFD')).split(' ').at(-1),expected,word+' NFD');
}
assert.equal(api.rawTranslit("יַעֲנְךָ","final"),"ya'anjá",'Do not vocalize every short-vowel suffix');
console.log('PASS: vocal mem sheva, silent lamed after shuruk, prefixed forms and legacy bypass');

// 7:1 דִּבְרֵי: la marca de shevá na de octubre era una mala lectura. 31/12/2026, OK del titular: el máster FINAL, cotejado con la foto, no lleva rafé.
// The complete verse is approved with the editorial Divine Name לַיְיָ.
// The unrelated occurrence in 137:3 remains under its independent source.
{
 const hebrew7='שִׁגָּיוֹן לְדָוִד אֲשֶׁר שָׁר לַיְיָ עַל דִּבְרֵי כוּשׁ בֶּן יְמִינִי.';
 const sheva=api.reviewedArtScrollTokens(hebrew7);
 assert.ok(![...sheva.values()].some(v=>JSON.stringify(v.vocalSheva)==='[1]'),'7:1 sin shevá na en דברי');
 assert.match(api.phonetize(hebrew7),/divré/,'7:1 se lee divré');
 const other='כִּי שָׁם שְׁאֵלֽוּנוּ שׁוֹבֵֽינוּ דִּבְרֵי שִׁיר וְתוֹלָלֵֽינוּ שִׂמְחָה שִֽׁירוּ לָֽנוּ מִשִּׁיר צִיּוֹן.';
 assert.match(api.phonetize(other),/divré/,'137:3 remains independent of 7:1');
}
console.log('PASS: Psalm 7:1 divré and independent 137:3 pronunciation');
