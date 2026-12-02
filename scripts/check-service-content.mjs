import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (file) => readFile(file, "utf8");
const html = (route) => read(`dist/${route}index.html`);
const catalogSource = await read("src/config/services.ts");
const services = [...catalogSource.matchAll(/key: "([^"]+)", title: "([^"]+)", href: "([^"]+)"(, listed: false)?/g)]
  .map(([, key, title, href, unlisted]) => ({ key, title, href, listed: !unlisted }));
const listedServices = services.filter((s) => s.listed);
assert.deepEqual(services.filter((s) => !s.listed).map((s) => s.key), ["video"], "Only the noindex video landing page is unlisted");
assert.equal(services.length, 9);
assert.equal(new Set(services.map((s) => s.href)).size, 9);

const documents = new Map();
for (const service of services) {
  const document = await html(service.href.slice(1));
  documents.set(service.key, document);
  assert.ok(document.includes(service.title), `Missing canonical service label: ${service.key}`);
  for (const other of listedServices) {
    assert.ok(document.includes(`href="${other.href}"`), `Missing navigation mapping ${service.key} → ${other.key}`);
  }
  const scripts = [...document.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const nodes = scripts.flatMap(([, text]) => {
    const data = JSON.parse(text);
    return data["@graph"] ?? [data];
  });
  const business = nodes.filter((node) => node["@id"] === "https://www.nextvisionstudio.com/#business");
  assert.equal(business.length, 1, `Duplicate business definition on ${service.key}`);
  assert.deepEqual(business[0]["@type"], ["Organization", "ProfessionalService"], "One consistent service-area business identity");
  assert.deepEqual(business[0].areaServed.map((area) => area.name), ["Dublin", "North Dublin", "Balbriggan", "Swords", "Malahide", "Donabate", "Portmarnock"]);
  assert.equal(business[0].address.addressLocality, "Balbriggan");
  assert.ok(!business[0].address.streetAddress && !business[0].address.postalCode, "Keep the hidden street address private");
  const serviceNode = nodes.find((node) => node["@id"] === `https://www.nextvisionstudio.com${service.href}#service`);
  assert.equal(serviceNode?.name, service.title, `Service schema mismatch on ${service.key}`);
}

for (const key of ["video", "photography", "shortform", "corporate"]) {
  const document = documents.get(key);
  assert.ok(/What shapes your quote\?|How much does [^<]+ cost\?/.test(document), `Missing cost explanation: ${key}`);
  assert.ok(document.includes("revision"), `Missing revision scope: ${key}`);
  assert.ok(!/€\s*\d/.test(document), `Concrete service price on ${key}`);
  assert.ok(document.includes("FAQPage"), `Missing visible FAQ markup: ${key}`);
}
assert.ok(documents.get("video").includes('name="service" value="Business Video Production"'));
assert.ok(documents.get("photography").includes('name="service" value="Commercial Photography"'));
assert.ok(documents.get("shortform").includes('name="service" value="Short Form Video Production"'));
assert.ok(documents.get("social").includes('name="service" value="Monthly Social Media Content"'));
assert.match(documents.get("corporate"), /<option[^>]*value="Corporate Video Production"[^>]*selected/);
assert.equal([...documents.get("video").matchAll(/data-business-video="/g)].length, 3);
assert.ok(!/<iframe[^>]*youtube/.test(documents.get("video")), "YouTube must load only after a click");

for (const route of ["", "contact/", "videography-dublin/", "photography-dublin/", "corporate-video-production-dublin/", "short-form-video-production-dublin/"]) {
  const document = await html(route);
  for (const name of (route === "corporate-video-production-dublin/" ? ["email"] : ["email", "message"])) {
    const tag = [...document.matchAll(/<(?:input|textarea)\b[^>]*>/g)].map(([tag]) => tag).find((tag) => tag.includes(`name="${name}"`));
    assert.ok(tag && /\brequired\b/.test(tag), `Missing required ${name}: /${route}`);
  }
}
for (const route of ["case-studies/ventsolve-content-production/", "case-studies/leroys-barking-world-social-content/"]) {
  const document = await html(route);
  assert.ok(document.includes("measurement") || document.includes("measure"), "Case study must separate work from business outcomes");
  assert.ok(document.includes("https://www.nextvisionstudio.com/#peter-gyarmathy"));
}
const businessIdentityCount = (document) => [...document.matchAll(/"@id":"https:\/\/www\.nextvisionstudio\.com\/#business","name":/g)].length;
const costGuide = await html("how-much-does-a-videographer-cost-in-dublin/");
assert.ok(costGuide.includes("data-market-price-comparison"), "Alternative budgets must remain a clearly labelled comparison");
assert.equal([...costGuide.matchAll(/data-market-price-example/g)].length, 4);
assert.ok(costGuide.includes("not verified market averages"), "Owner-supplied illustrative budgets must not be advertised as measured market averages");
for (const competitor of ["nexera.ie", "sgstudios.ie", "thrivemarketing.ie", "sesa.ie", "Nexera Studio", "Thrive Marketing", "SESA Media", "SG Studios event filming"]) {
  assert.ok(!costGuide.includes(competitor), `Pricing page must not name or link to a competitor: ${competitor}`);
}
assert.equal(businessIdentityCount(costGuide), 1, "Cost guide must use the shared business identity");
assert.equal([...costGuide.matchAll(/data-nextvision-price=/g)].length, 6, "All six NextVision options must be visible");
for (const [id, amount, scope] of [
  ["monthly-videos", "€490", "half day shoot"],
  ["half-day", "€250", "Edited videos are priced separately"],
  ["full-day", "€450", "Edited videos are priced separately"],
  ["managed-social", "€1,390", "12 videos + 8 photos · 20 posts"],
  ["content-express", "€690", "within 72 hours"],
  ["ad-creative", "€500", "4 short videos created for paid social ads"],
]) {
  const card = costGuide.match(new RegExp(`<article[^>]*data-nextvision-price="${id}"[\\s\\S]*?<\\/article>`))?.[0];
  assert.ok(card?.includes(amount) && card.includes(scope), `Incorrect approved price or scope for ${id}`);
}
const monthlyPrices = costGuide.match(/<article[^>]*data-nextvision-price="monthly-videos"[\s\S]*?<\/article>/)?.[0];
for (const [videos, amount] of [[4, "€490"], [8, "€790"], [12, "€990"]]) {
  assert.ok(monthlyPrices?.includes(amount) && monthlyPrices.includes(`${videos} short videos`), `Monthly package missing: ${videos} videos at ${amount}`);
}
assert.ok(!/\bVAT\b/.test(costGuide), "Cost guide must not advertise a VAT surcharge");
assert.ok(costGuide.includes("€790 / month"), "The 8 video comparison must use the Full Monthly Content price");
const monthlyCard = costGuide.match(/<article[^>]*data-nextvision-price="managed-social"[\s\S]*?<\/article>/)?.[0];
assert.ok(monthlyCard?.includes('href="/social-media-content-creation-dublin/#social-packages"'));
const expressCard = costGuide.match(/<article[^>]*data-nextvision-price="content-express"[\s\S]*?<\/article>/)?.[0];
assert.ok(expressCard?.includes('href="/content-express/"'));
const socialPage = documents.get("social");
for (const [name, price, posts] of [["Starter", "790", 8], ["Grow", "1090", 16], ["Full House", "1390", 20]]) {
  const packageCta = [...socialPage.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag).find(tag => tag.includes(`data-managed-package="${name}"`));
  assert.ok(packageCta?.includes(`data-managed-price="${price}"`));
  assert.ok(socialPage.includes(`${posts} original posts each month`));
}
assert.ok(socialPage.includes("9 Reels and 1 photo post") && socialPage.includes("De7hEsgjjy8"));
const llms = await read("dist/llms.txt");
for (const amount of ["€250", "€450", "€490", "€790", "€990", "€1,090", "€1,390", "€690", "€500"]) {
  assert.ok(llms.includes(amount), `Public AI summary has a stale or missing approved price: ${amount}`);
}
assert.ok(llms.includes("Starter Video (4 short videos) €490, Full Monthly Content (8 short videos) €790, Growth Video (12 short videos) €990"), "Public AI summary must list the monthly package prices");
for (const service of listedServices) assert.ok(llms.includes(`https://www.nextvisionstudio.com${service.href}`), `llms.txt is missing ${service.key}`);
assert.ok(!llms.includes("https://www.nextvisionstudio.com/videography-dublin/"), "llms.txt must not list the noindex video landing page");
assert.ok(!llms.includes("GTM-") && !llms.includes("nvs_owner_optout"), "llms.txt must contain only public business information");

const videoPage = documents.get("video");
const videoGraph = [...videoPage.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .flatMap(([, text]) => { const schema = JSON.parse(text); return schema["@graph"] ?? [schema]; });
const videoService = videoGraph.find((item) => item["@id"] === "https://www.nextvisionstudio.com/videography-dublin/#service");
assert.deepEqual(videoService.hasOfferCatalog.itemListElement.map((item) => item.itemOffered.name), ["Content Day", "Business Video"], "Schema must describe the same two options as the visible offer cards");
assert.ok(videoPage.includes('id="video-offers"'), "The pricing article needs a stable production-offer destination");
for (const label of ["Content Day", "Business Video", "delivery dates", "included changes"]) {
  assert.ok(videoPage.includes(label), `Missing explicit production option or scope: ${label}`);
}
for (const caseRoute of ["ventsolve-content-production", "leroys-barking-world-social-content"]) {
  assert.ok(videoPage.includes(`href="/case-studies/${caseRoute}/"`), `Missing real project proof: ${caseRoute}`);
}
const offerLink = 'href="/videography-dublin/#video-offers"';
const enquiryLink = 'href="/videography-dublin/#landing-contact"';
assert.ok(costGuide.indexOf(offerLink) < costGuide.indexOf("data-market-price-comparison"), "Readers must see the NextVision offer path before the market price table");
assert.ok(costGuide.includes('href="#contact-form"') && costGuide.includes("data-quote-steps"), "The pricing guide must lead to its own three-step quote form");
const blogIndex = await html("blog/");
const newGuides = ["content-day-or-business-video", "compare-business-video-quotes", "customer-questions-into-business-videos"];
for (const slug of newGuides) {
  const route = `/blog/${slug}/`;
  const guide = await html(route.slice(1));
  assert.ok(blogIndex.includes(`href="${route}"`), `New guide missing from the blog list: ${slug}`);
  assert.ok(videoPage.includes(`href="${route}"`), `New guide has no relevant service-page inbound link: ${slug}`);
  assert.ok(guide.includes(enquiryLink), `New guide has no service-specific enquiry path: ${slug}`);
  assert.ok(guide.includes('"@type":"BlogPosting"'), `Missing article schema: ${slug}`);
  assert.ok(guide.includes('"datePublished":"2026-10-18T00:00:00.000Z"'), `Unexpected article publication date: ${slug}`);
  assert.ok(llms.includes(`https://www.nextvisionstudio.com${route}`), `Public guide missing from llms.txt: ${slug}`);
}
console.log("PASS: service mappings, organization entity, scope/FAQ pages, enquiry defaults, approved pricing/VAT, anonymous comparison, buyer journeys and public llms.txt links.");
