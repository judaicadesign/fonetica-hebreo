/** 03/12/2026 · E-52 completa: el acento nunca cae sobre una shevá (motor principal y beta).
 * Regla de grave que cae en shevá na → la forma es de contexto: acento a la vocal final -u / -a.
 * Meteg sobre la letra con shevá → marca la sílaba anterior (ArtScroll; teamim de Tehilim 36:13, 118:23).
 * Contraejemplos: הִנְנִי, ה direccional tras ו (הַמָּוְתָה), Hifil/huecos sin meteg (decisiones previas). */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {extractEngine} from '../scripts/extract-engine.mjs';
const stub=`const document={getElementById(){return {value:'rabbinic',addEventListener(){},focus(){},select(){}}},createElement(){return {appendChild(){},addEventListener(){},replaceChildren(){}}}};const window={addEventListener(){}};const navigator={clipboard:{}};const requestAnimationFrame=f=>f();`;
const load=f=>vm.runInNewContext(stub+extractEngine(fs.readFileSync(new URL(f,import.meta.url),'utf8'))+';({phonetize});',{}, {timeout:20000});
const cases=[
 ['וְשַׁלְּמוּ','Veshalemú'],['וְשַׁלְּֿמוּ','Veshalemú'],['טָמְֿנוּ','Tamenú'],['תְּנוּ','Tenú'],['יִתְּֿנוּ','Yitenú'],
 ['יְקַדְּֿמוּ','Yekademú'],['רוֹמְֿמוּ','Romemú'],['עָצְֿמוּ',"'Atsemú"],['הָיְתָה','Hayetá'],['הָיְֿתָה','Hayetá'],
 ['הָיְֽֿתָה','Háyeta'],['יָכְֽֿלוּ','Yájelu'],['הַמָּוְֽֿתָה','Hamáveta'],
 // Contraejemplos
 ['הִנְנִי','Hineni'],['הַמָּוְתָה','Hamaveta'],['בַּיְתָה','Bayta'],['שִׁירוּ','Shirú'],['שִֽׁירוּ','Shiru'],
 ['נָֽפְלוּ','Náfelu'],['שָׁמַרְנוּ','Shamarnu'],['יָדְעוּ',"Yade'ú"],['אַיֶּיֽלֶת','Ayélet'],
];
for(const file of ['../index.html','../beta/index.html']){
  const a=load(file);
  for(const [w,exp] of cases)for(const f of [w,w.normalize('NFD')])assert.equal(a.phonetize(f),exp,file+' '+w);
  assert.equal(a.phonetize('מֵאֵת יְהֹוָה הָיְֽֿתָה זֹּאת'),'Meet Ad-nai háyeta zot',file);
  assert.equal(a.phonetize('נִדְרוּ וְשַׁלְּֿמוּ לַיְיָ אֱלֹהֵיכֶם'),'Nidrú veshalemú laAd-nai elohejem',file);
}
console.log('PASS: acento nunca en shevá (adelante a -u/-a; meteg hacia atrás), contraejemplos, NFC/NFD, motor y beta');
