import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import nextConfig from '../next.config.mjs';

const loadModule = async file => import(`data:text/javascript;base64,${Buffer.from(await readFile(new URL(file, import.meta.url))).toString('base64')}`);
const { presentationCards: cards, getCardLinks, getPresentationCard, getCardDisplayName } = await loadModule('../lib/presentation-cards.js');
const { createContactVCard } = await loadModule('../lib/contact-vcard.js');

test('short card URLs preserve legacy card and contact links without redirecting photos', async () => {
 const redirects = await nextConfig.redirects();
 const {default: legacy} = await import('../lib/presentation-card-redirects.mjs');
 assert.equal(Object.keys(legacy).length, 30);
 for(const [previous,current] of Object.entries(legacy)) {
  assert.ok(getPresentationCard(current), current);
  assert.equal(current.split('-').length, 2);
  for(const suffix of ['', '/contact.vcf']) {
   const redirect = redirects.find(item => item.source === `/business-cards/${previous}${suffix}`);
   assert.equal(redirect.destination, `/business-cards/${current}${suffix}`);
   assert.equal(redirect.permanent, true);
  }
 }
 assert.equal(getPresentationCard('jeferson-acosta').name, 'Jeferson Alexander Acosta Rivera');
 assert.match(getPresentationCard('jeferson-acosta').photo, /acosta-rivera-jeferson-alexander\/portrait-final.webp$/);
});

test('cards use the PDF preferred names and keep Adriana Jaya as confirmed', () => {
 const expected = {
  'alexandra-bastidas':'Alexandra Bastidas',
  'fernanda-guaman':'Fernanda Guaman',
  'fernanda-mejia':'Fernanda Mejia',
  'margarita-castillo':'Margarita Castillo',
  'monica-gonzales':'Mónica Gonzáles',
  'gabriel-pesantez':'Gabriel Pesántez',
  'genesis-cadena':'Génesis Cadena',
  'adriana-jaya':'Adriana Jaya',
 };
 for(const [slug,name] of Object.entries(expected)) assert.equal(getCardDisplayName(getPresentationCard(slug)),name);
 assert.match(createContactVCard(getPresentationCard('alexandra-bastidas')), /FN:Patricia Alexandra Bastidas Velasco/);
});
const businessPhones = [
 '0939055351','0939055569','0995800276','0991404622','0980218111','0939055260',
 '0999725864','0999625339','0994003771','0997930386',null,'0997466249',
 '0999752755','0991880156',null,'0939055327','0987598782','0999723966',
 '0997931637','0939055353','0939056126',null,'0984224764','0994003771',
];

test('the confirmed roster has 24 staff, and existing management cards are unchanged', async () => {
 const originalSource = execFileSync('git', ['show', 'HEAD:lib/presentation-cards.js'], {encoding:'utf8'});
 const original = await import(`data:text/javascript;base64,${Buffer.from(originalSource).toString('base64')}`);
 assert.deepEqual(cards.slice(0,5), original.presentationCards.slice(0,5));
 assert.equal(cards.length, 29);
 assert.equal(new Set(cards.map(card => card.slug)).size, 29);
 assert.equal(getPresentationCard('moyolema-muyulema-daniela-carolina'), undefined);
 assert.equal(getPresentationCard('guaita-guano-edison-paul'), undefined);
 for(const card of cards.slice(5)) {
  assert.match(card.photo, /portrait-final\.webp$/);
  await access(new URL(`../public${card.photo}`, import.meta.url));
 }
});

test('staff contact actions and downloadable contacts expose only corporate numbers', () => {
 cards.slice(5).forEach((card,index) => {
  const channels = getCardLinks(card);
  const number = businessPhones[index];
  const vcard = createContactVCard(card);
  if(number) {
   const international = `593${number.slice(1)}`;
   assert.equal(channels.find(link => link.type === 'whatsapp').href, `https://wa.me/${international}`, card.name);
   assert.deepEqual(vcard.match(/^TEL.*$/gm), [`TEL;TYPE=CELL:+${international}`], card.name);
  } else {
   const disabled = channels.find(link => link.type === 'whatsapp');
   assert.equal(disabled.disabled, true, card.name);
   assert.equal(disabled.href, undefined);
   assert.equal(disabled.phoneNumber, undefined);
   assert.equal(/^TEL/m.test(vcard), false, card.name);
  }
 });
 // A disabled channel must also be ignored if stale data accidentally includes a target.
 assert.equal(/^TEL/m.test(createContactVCard({name:'Example',links:[{disabled:true,href:'https://wa.me/593999999999',phoneNumber:'+593999999999'}]})),false);
});
