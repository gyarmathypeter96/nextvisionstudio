import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
assert.equal([...html.matchAll(/<article[^>]*data-monthly-plan="/g)].length, 3);
for (const [id,name,price,count] of [
  ['starter','Starter Video','490',4],
  ['monthly','Full Monthly Content','790',8],
  ['growth','Growth Video','990',12],
]) {
  const card = html.match(new RegExp(`<article[^>]*data-monthly-plan="${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1];
  assert.ok(card, `Missing ${id}`);
  const filming = id === 'starter' ? 'Filming at your business' : 'Half day filming at your business';
  for (const text of [name,`€${price}`,'/ month','Strategic content planning',filming,`${count} short form videos`]) assert.ok(card.includes(text),`${id} missing ${text}`);
  assert.ok(card.includes('href="#contact-form"'));
  assert.ok(card.includes(`data-content-plan="${id}"`));
  assert.equal(card.includes('Most popular'), id === 'monthly');
  assert.ok(card.includes(`data-content-plan-price="${price}"`));
}
assert.doesNotMatch(html, /black[- ]friday/i);
const expressCard = html.match(/<article[^>]*aria-labelledby="homepage-express-title"[\s\S]*?<\/article>/)?.[0];
assert.ok(expressCard?.includes('€690 one-off') && expressCard.includes('href="/content-express/"'));
assert.ok(html.indexOf('data-monthly-plan="growth"') < html.indexOf('id="homepage-express-title"'));
assert.ok(!html.includes('From a clear plan to content that brings in enquiries.'));
assert.ok(html.includes('name="content_package"'));
assert.ok(html.includes('value="Monthly Social Media Content"'));
assert.ok(html.includes('data-package-summary'));
assert.ok(html.includes('nvs-logo-transparency'));
assert.ok(html.includes('/images/clients/amber-oxygen.svg'));
assert.ok(!html.includes('Saxoo London'));
const source = await readFile(new URL('../src/components/MonthlyContentPackages.astro',import.meta.url),'utf8');
assert.ok(source.includes('prefers-reduced-motion: reduce'));
assert.ok(source.includes('summary.hidden = false'));
assert.ok(source.includes('service.value = "Monthly Social Media Content"'));
assert.ok(html.includes('Monthly video packages from €490'), 'Quote form must show the current starting price');
console.log('PASS: homepage prices and scope, Content Express, form mapping, logo treatment and reduced motion.');
