import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const KEY = 'jd-phonetics-draft-v1';
const pointed = 'שִׁירוּ לַיְיָ שִׁיר חָדָשׁ\nהַלְלוּ עֶזְרְךָ';

for (const width of [320, 390, 768, 1366]) {
  test(`Editor accessible and fits ${width}px`, async ({page}, testInfo) => {
    await page.setViewportSize({width, height: 900});
    await page.goto('/');
    await page.getByRole('textbox', {name: '1. Hebreo', exact: true}).fill(pointed);
    await expect(page.getByRole('textbox', {name: '2. Fonética', exact: true})).toHaveValue(/Halelú 'ezrejá/);
    if (width > 800) {
      const actions = await page.locator('#copyHebrew').boundingBox();
      const copy = await page.locator('#copy').boundingBox();
      expect(Math.abs(actions.y - copy.y)).toBeLessThanOrEqual(1);
      const inputStatus = await page.locator('#nakdanStatus').boundingBox();
      const outputStatus = await page.locator('#motorStatus').boundingBox();
      expect(Math.abs(inputStatus.y - outputStatus.y)).toBeLessThanOrEqual(1);
      await expect(page.locator('#hebrewCopyNotice')).toBeHidden();
      await expect(page.locator('#phoneticCopyNotice')).toBeHidden();
      const cards = await page.locator('.grid > .card').all();
      for (const [index, card] of cards.entries()) {
        const cardBox = await card.boundingBox();
        const statusBox = await page.locator(index ? '#motorStatus' : '#nakdanStatus').boundingBox();
        expect(cardBox.y + cardBox.height - (statusBox.y + statusBox.height)).toBeLessThanOrEqual(30);
      }
    }
    await page.getByRole('button', {name: 'אָ Teclado de nikud', exact: true}).click();
    const keyboard = await page.locator('#nikudKbd').boundingBox();
    const editors = await page.locator(width > 800 ? '.grid' : '#editor').boundingBox();
    if (width > 800) {
      const panel = await page.locator('#nikudPanel').boundingBox();
      expect(Math.abs(panel.width - editors.width)).toBeLessThanOrEqual(1);
      expect(await page.locator('#nikudPanel').evaluate(element => getComputedStyle(element).position)).toBe('fixed');
      expect(Math.abs(panel.y + panel.height - 900)).toBeLessThanOrEqual(1);
      const vavTitle = await page.locator('#nikudKbd > .nk-sec').nth(1).boundingBox();
      const signsTitle = await page.locator('#nikudKbd > .nk-sec').nth(2).boundingBox();
      const vavKeys = await page.locator('#nikudKbd > .nk-grid').nth(1).boundingBox();
      const signsKeys = await page.locator('#nikudKbd > .nk-grid').nth(2).boundingBox();
      expect(Math.abs(vavTitle.y - signsTitle.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(vavKeys.y - signsKeys.y)).toBeLessThanOrEqual(1);
      expect(signsTitle.x).toBeGreaterThan(vavKeys.x + vavKeys.width);
    } else {
      /* Celular (15/12/2026): barra fija abajo, a todo el ancho, con los signos en dos filas deslizables. */
      const panel = await page.locator('#nikudPanel').boundingBox();
      expect(await page.locator('#nikudPanel').evaluate(element => getComputedStyle(element).position)).toBe('fixed');
      expect(Math.abs(panel.width - width)).toBeLessThanOrEqual(1);
      expect(Math.abs(panel.y + panel.height - 900)).toBeLessThanOrEqual(1);
      expect(Math.abs(keyboard.width - width)).toBeLessThanOrEqual(1);
      expect(panel.height).toBeLessThanOrEqual(300);
      /* 16/12/2026: la palabra del cursor se ve grande arriba del teclado y se edita ahí. */
      const word = page.getByRole('textbox', {name: 'Palabra que estás editando', exact: true});
      await expect(word).toBeVisible();
      const caretWord = await word.inputValue();
      expect(caretWord.length).toBeGreaterThan(0);
      expect(await page.locator('#hebrew').inputValue()).toContain(caretWord);
      await word.fill(caretWord + 'X');
      expect(await page.locator('#hebrew').inputValue()).toContain(caretWord + 'X');
      await word.fill(caretWord);
      expect(await word.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(40);
      await expect(page.locator('#nikudKbd .nk-tools button')).toBeInViewport();
    }
    const outside = await page.locator('button:visible,select:visible,textarea:visible').evaluateAll(elements =>
      elements.filter(element => {
        const r = element.getBoundingClientRect();
        if (element.closest('#nikudKbd') && getComputedStyle(element.closest('#nikudKbd')).overflowX === 'auto') return false;
        return r.left < -1 || r.right > innerWidth + 1;
      }).map(element => element.id || element.textContent));
    expect(outside).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    // The small brand signature intentionally uses the JD - Gold #8F7759 (Brand Kit 03/12/2026, before: Old Gold #9A7F61 approved 18/11); its 4.17:1 contrast at 11 px is retained as a brand exception, while all functional UI remains in the AA audit.
    const results = await new AxeBuilder({page}).exclude('.header .brand-copy .eyebrow').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
    await page.screenshot({path: testInfo.outputPath(`editor-${width}.png`), fullPage: true});
  });
}

test('Recovery retains manual reading, provisional origins and controls without network', async ({page}) => {
  let requests = 0;
  await page.route('**/nakdan-2-0.loadbalancer.dicta.org.il/api', route => {
    requests++;
    return route.fulfill({json: [{word: 'שלום', options: [['שָׁלוֹם'], ['שְׁלוֹם']], fconfident: false}]});
  });
  await page.goto('/');
  await page.locator('#hebrew').fill('שלום');
  await expect(page.locator('#hebrew')).toHaveValue('שָׁלוֹם');
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.words[0].origin, KEY)).toBe('nakdan');
  await page.reload();
  await expect(page.locator('#draftStatus')).toContainText('recuperado');
  expect(requests).toBe(1);
  await expect(page.locator('#nakdanWords button')).toHaveCount(1);
  await page.locator('#nakdanWords button').first().click();
  await expect(page.locator('#nakdanZoom .nikud-zoom-word')).toHaveText('שָׁלוֹם');
  const alternative = page.locator('#nakdanChoices').getByRole('button', {name: 'שְׁלוֹם', exact: true});
  await alternative.hover();
  await expect(page.locator('#nakdanZoom .nikud-zoom-label')).toHaveText('Opción de Nakdan ampliada');
  await expect(page.locator('#nakdanZoom .nikud-zoom-word')).toHaveText('שְׁלוֹם');
  expect(await alternative.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(19);
  await page.locator('#nakdanChoices').getByRole('button', {name: /Escribir otra/}).click();
  const custom = page.getByRole('textbox', {name: 'Palabra con tu nikud'});
  await expect(custom).toBeVisible();
  expect(await custom.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(48);
  await custom.fill('שָׁלוֹם');
  await expect(page.locator('#nakdanZoom .nikud-zoom-label')).toHaveText('Editá tu palabra');
  await expect(page.locator('#keyboardZoom')).toHaveCount(0);
  const customBox = await custom.boundingBox();
  const panelBox = await page.locator('#nikudPanel').boundingBox();
  expect(customBox.y + customBox.height).toBeLessThan(panelBox.y);
  await page.getByRole('button', {name: 'Cancelar', exact: true}).click();
  await alternative.click();
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.words[0].origin, KEY)).toBe('manual');
  const expected = await page.locator('#output').inputValue();
  await page.reload();
  await expect(page.locator('#draftStatus')).toContainText('recuperado');
  await expect(page.locator('#hebrew')).toHaveValue('שְׁלוֹם');
  await expect(page.locator('#output')).toHaveValue(expected);
  expect(requests).toBe(1);
  await page.getByRole('button', {name: 'Limpiar', exact: true}).click();
  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), KEY)).toBeNull();
  await page.reload();
  await expect(page.locator('#hebrew')).toHaveValue('');
});

test('Copy acknowledgement preserves partial-output warning', async ({page, context}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('checkbox', {name: 'Nikud automático', exact: true}).uncheck();
  await page.locator('#hebrew').fill('שלום');
  await expect(page.locator('#motorStatus')).toContainText('Fonética parcial');
  await page.getByRole('button', {name: 'Copiar fonética', exact: true}).click();
  await expect(page.locator('#phoneticCopyNotice')).toContainText('Texto copiado');
  await expect(page.locator('#motorStatus')).toContainText('Fonética parcial');
  await page.reload();
  await expect(page.locator('#draftStatus')).toContainText('recuperado');
  await expect(page.locator('#hebrew')).toHaveValue('שלום');
  await expect(page.getByRole('checkbox', {name: 'Nikud automático', exact: true})).not.toBeChecked();
});

test('Storage failure leaves the editor usable and explains recovery', async ({page}) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException('Quota exceeded', 'QuotaExceededError'); }; });
  await page.goto('/');
  await page.locator('#hebrew').fill(pointed);
  await expect(page.locator('#output')).not.toHaveValue('');
  await expect(page.locator('#draftStatus')).toContainText('No se pudo guardar');
  await expect(page.locator('#hebrew')).toHaveValue(pointed);
});

test('Conflicting tabs do not silently overwrite a newer draft', async ({page, context}) => {
  await page.goto('/');
  await page.locator('#hebrew').fill('שָׁלוֹם');
  await expect(page.locator('#draftStatus')).toContainText('guardado');
  const second = await context.newPage();
  await second.goto('/');
  await expect(second.locator('#draftStatus')).toContainText('recuperado');
  await second.locator('#hebrew').fill(pointed);
  await expect.poll(() => second.evaluate(key => JSON.parse(localStorage.getItem(key))?.hebrew, KEY)).toBe(pointed);
  await expect(page.locator('#draftOverwrite')).toBeVisible();
  await expect(page.locator('#hebrew')).toHaveValue('שָׁלוֹם');
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).hebrew, KEY)).toBe(pointed);
});

test('Keyboard skip link and expanded text layout', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Ir al editor'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  // Double the inherited interface text, preserving the Hebrew editor font size.
  await page.addStyleTag({content: 'body{font-size:200%}button,select,.sub,.nikud-toggle,.status,.field-help,.control-help,.draft-status{font-size:1em}'});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test('Recovery preserves visual-mark preferences and their generated text', async ({page}) => {
  let requests = 0;
  await page.route('**/nakdan-2-0.loadbalancer.dicta.org.il/api', route => { requests++; return route.abort(); });
  await page.goto('/');
  await page.locator('#hebrew').fill(pointed);
  await expect(page.locator('#output')).not.toHaveValue('');
  await page.getByRole('checkbox', {name: 'Meteg', exact: true}).check();
  await page.getByRole('checkbox', {name: 'Rafé', exact: true}).check();
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.preferences.showRafe, KEY)).toBe(true);
  const hebrew = await page.locator('#hebrew').inputValue();
  const phonetic = await page.locator('#output').inputValue();
  await page.reload();
  await expect(page.locator('#draftStatus')).toContainText('recuperado');
  await expect(page.getByRole('checkbox', {name: 'Meteg', exact: true})).toBeChecked();
  await expect(page.getByRole('checkbox', {name: 'Rafé', exact: true})).toBeChecked();
  await expect(page.locator('#hebrew')).toHaveValue(hebrew);
  await expect(page.locator('#output')).toHaveValue(phonetic);
  expect(requests).toBe(0);
});


test('Shared keyboard inserts at the editor caret after moving outside the column', async ({page}) => {
  await page.goto('/');
  await page.getByRole('checkbox', {name: 'Nikud automático', exact: true}).uncheck();
  await page.locator('#hebrew').fill('אב');
  await page.locator('#hebrew').press('Control+End');
  await page.getByRole('button', {name: 'אָ Teclado de nikud', exact: true}).click();
  await expect(page.locator('#nikudPanel')).toHaveCSS('position', 'fixed');
  await page.locator('#nikudKbd').getByRole('button', {name: 'אַ Pataj Sonido: A', exact: true}).click();
  await expect(page.locator('#hebrew')).toHaveValue('אבַ');
});

test('An explicit Nakdan option replaces the prior meteg exactly', async ({page}) => {
  await page.goto('/');
  await page.locator('#autoNikud').uncheck();
  await page.locator('#showMeteg').uncheck();
  await page.locator('#showRafe').uncheck();
  const marked='וְשַֽׁבְתִּי', plain='וְשַׁבְתִּי';
  await page.locator('#hebrew').fill(marked);
  await expect(page.locator('#output')).not.toHaveValue('');
  await page.evaluate(({marked,plain})=>{
    renderNakdanChoice({wordIndex:0,confident:true,options:[{text:plain},{text:marked}]},marked);
  },{marked,plain});
  await page.locator('.nakdan-option').first().click();
  await expect(page.locator('#hebrew')).toHaveValue(plain.normalize('NFC'));
  await page.evaluate(()=>run());
  await expect(page.locator('#hebrew')).toHaveValue(plain.normalize('NFC'));
  expect(await page.evaluate(()=>hebrewForExport(document.getElementById('hebrew').value))).not.toContain('\u05BD');
  await page.evaluate(({marked,plain})=>{
    renderNakdanChoice({wordIndex:0,confident:true,options:[{text:plain},{text:marked}]},plain);
  },{marked,plain});
  await page.locator('.nakdan-option').nth(1).click();
  await expect(page.locator('#hebrew')).toHaveValue(marked.normalize('NFC'));
});

test('Manual no-meteg choice survives a late automatic response', async ({page}) => {
  await page.goto('/');
  await page.locator('#showMeteg').uncheck();
  await page.locator('#showRafe').uncheck();
  await page.evaluate(()=>{
    const marked='וְשַֽׁבְתִּי',plain='וְשַׁבְתִּי';
    vocalizeUnpointed=()=>new Promise(resolve=>{window.finishOldNikud=resolve;});
    document.getElementById('hebrew').value='ושבתי';
    window.oldNikudRun=run();
    document.getElementById('hebrew').value=marked;
    renderNakdanChoice({wordIndex:0,confident:true,options:[{text:plain},{text:marked}]},marked);
  });
  await page.locator('.nakdan-option').first().click();
  await page.evaluate(async()=>{
    window.finishOldNikud({text:'וְשַֽׁבְתִּי',count:1,choices:[]});
    await window.oldNikudRun;
  });
  await expect(page.locator('#hebrew')).toHaveValue('וְשַׁבְתִּי'.normalize('NFC'));
  await expect(page.locator('#output')).toHaveValue('Veshavtí');
  await expect(page.locator('#copy')).toBeEnabled();
});

test('Isolated yishmor and automatic ki vanu preserve the requested reading', async ({page}) => {
  await page.route('**/nakdan-2-0.loadbalancer.dicta.org.il/api', route => route.fulfill({json:[
    {word:'כי',options:[['כִּי']]},{word:' ',sep:true},
    {word:'בנו',options:[['בָּנוּ'],['בָנוּ']],fconfident:false},{word:' ',sep:true},
    {word:'בחרת',options:[['בָּחַרְתָּ']]}
  ]}));
  await page.goto('/');
  await page.locator('#showMeteg').uncheck();
  await page.locator('#hebrew').fill('כי בנו בחרת');
  await expect(page.locator('#hebrew')).toHaveValue(/^כִּי בָנוּ /u);
  await expect(page.locator('#output')).toHaveValue(/ vanu /u);
  await page.evaluate(()=>run());
  await expect(page.locator('#hebrew')).toHaveValue(/^כִּי בָנוּ /u);
  await page.locator('#hebrew').fill('יִשְׁמָר');
  await expect(page.locator('#output')).toHaveValue('Yishmor');
  await expect(page.locator('#hebrew')).toHaveValue('יִשְׁמָר'.normalize('NFC'));
});


test('Brand color hierarchy and neutral gray editor scrollbars', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('.header .brand-copy .eyebrow')).toHaveCSS('color', 'rgb(143, 119, 89)');
  await expect(page.locator('.header h1')).toHaveCSS('color', 'rgb(24, 102, 107)');
  const scrollbar = await page.locator('#hebrew').evaluate(element => getComputedStyle(element).scrollbarColor);
  expect(scrollbar).toBe('rgb(156, 163, 175) rgb(231, 232, 228)');
});

test('Renglones a la misma altura y selección distinguible del resaltado', async ({page}) => {
  await page.setViewportSize({width: 1366, height: 900});
  await page.goto('/');
  await page.locator('#hebrew').fill('קָרְבָּן\nתָּכְנִית\nתׇּכְנִית\nחָכְמָתָם');
  await expect(page.locator('#output')).toHaveValue('Korbán\nTojnit\nTojnit\nJojmatam');
  const r = await page.evaluate(() => {
    const f = id => { const e = document.querySelector(id), c = getComputedStyle(e); return [c.lineHeight, c.paddingTop, e.getBoundingClientRect().top]; };
    const o = document.querySelector('#output');
    return {h: f('#hebrew'), o: f('#output'), sel: getComputedStyle(o, '::selection').backgroundColor, base: getComputedStyle(document.body, '::selection').backgroundColor};
  });
  expect(r.h).toEqual(r.o);
  expect(r.sel).not.toBe(r.base);
});

test('Avisos para revisar el hebreo: se ven, seleccionan la palabra y desaparecen al corregir', async ({page}) => {
  await page.goto('/');
  await page.getByRole('checkbox', {name: 'Nikud automático', exact: true}).uncheck();
  const box = page.locator('#readingAlerts');
  await expect(box).toBeHidden();
  await page.locator('#hebrew').fill('רְצֵה וְהַחֲלִיצֵנוּ לִשְׁבָּת לִזְמָן ערֶף');
  await expect(box).toBeVisible();
  await expect(box.locator('li')).toHaveCount(3);
  await expect(box).toContainText('Leí katán, pero está escrito gadol: revisá el hebreo');
  await expect(page.locator('#motorStatus')).toContainText('Hay 3 palabras para revisar');
  await box.getByRole('button', {name: 'לִשְׁבָּת', exact: true}).click();
  expect(await page.locator('#hebrew').evaluate(h => h.value.slice(h.selectionStart, h.selectionEnd))).toBe('לִשְׁבָּת');
  await page.locator('#hebrew').fill('לִשְׁבׇּת');
  await expect(page.locator('#output')).toHaveValue('Lishbot');
  await expect(box).toBeHidden();
  await page.locator('#hebrew').fill('לִזְמָן');
  await expect(box).toBeVisible();
  await page.getByRole('button', {name: 'Limpiar', exact: true}).click();
  await expect(box).toBeHidden();
});
