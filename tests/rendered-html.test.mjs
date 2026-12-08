import assert from "node:assert/strict";
import test from "node:test";

async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  return { response, html: await response.text() };
}

test("renders the MON homepage with both experiences and support boundaries", async () => {
  const { response, html } = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.match(html, /<title>Mind Over Numb \| Find Your Spark<\/title>/i);
  assert.match(html, /property="og:title" content="Mind Over Numb \| Find Your Spark"/);
  // Calm is the server default; the stored preference is applied before paint.
  assert.match(html, /<html[^>]*data-mode="calm"/);
  assert.match(html, /localStorage\.getItem\("mon-mode"\)/);
  // Both hero compositions share one page.
  assert.match(html, /data-show="calm"/);
  assert.match(html, /data-show="active"/);
  assert.match(html, /Not just a community\. A movement\./);
  // Founder headline and the four pillars.
  assert.match(html, /I wanted to build/);
  assert.match(html, /what I once needed\./);
  assert.match(html, /Sparks catch faster in good company\./);
  assert.match(html, /Four ways to find your <em>spark<\/em>\./);
  assert.match(html, /Every spark starts small\./);
  assert.match(html, /MON does not diagnose, provide emergency care or replace treatment\. If there is immediate danger, contact local emergency services\./);
  assert.match(html, /It will not act as a therapist or crisis service\./);
  assert.match(html, /aria-label="Choose your experience of the site"/);
  assert.equal(html.match(/<h1[\s>]/g)?.length, 2, "one h1 per experience; the other is display:none");
});

const routes = [
  ["/about", /I wanted to build/],
  ["/programs", /Support, creativity and something real to/],
  ["/events", /Plans worth leaving the/],
  ["/events/friendsgiving", /MON Friendsgiving/],
  ["/events/game-night", /The date, place and registration link will appear here once confirmed\./],
  ["/events/artblossom", /This event has taken place\./],
  ["/events/pub-crawl", /This event has taken place\./],
  ["/journal", /A record of what we/],
  ["/artblossom", /The next edition is in the works./],
  ["/artblossom/edition-01", /Hermes 1.119/],
  ["/contact", /not an emergency or/],
  ["/shop", /No payment is being collected yet./],
  ["/launch-checklist", /From good idea to safe first launch./],
];

for (const [path, expected] of routes) {
  test(`renders ${path} with one h1 and no local file paths`, async () => {
    const { response, html } = await render(path);
    assert.equal(response.status, 200);
    assert.match(html, expected);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
    assert.ok(!html.includes("file://"), "page must not reference local files");
    assert.match(html, /aria-label="Choose your experience of the site"/);
  });
}

test("the founder's note has an addressable section and sidebar index", async () => {
  const { html } = await render("/about");
  assert.match(html, /id="founder"/);
  assert.match(html, /href="#founder"/);
  assert.match(html, /class="toc"/);
});

test("upcoming events carry a real registration link and calendar export", async () => {
  const { html } = await render("/events/friendsgiving");
  if (Date.now() < Date.parse("2026-12-02T21:00:00+01:00")) {
    assert.match(html, /https:\/\/forms\.gle\/XPLpjAFgNXBp9wZK6/);
    assert.match(html, /data:text\/calendar/);
    assert.match(html, /"@type":"Event"/);
  } else {
    assert.doesNotMatch(html, /forms\.gle/);
  }
});

test("unknown events return 404", async () => {
  const { response } = await render("/events/not-a-real-event");
  assert.equal(response.status, 404);
});

test("the checklist is kept out of search results", async () => {
  const { html } = await render("/launch-checklist");
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
});

test("ArtBlossom lists editions by year and each edition has a gallery and the full album", async () => {
  const series = await render("/artblossom");
  assert.match(series.html, /href="\/artblossom\/edition-01"/);
  assert.match(series.html, /class="edition-year-label">2026</);
  const { html } = await render("/artblossom/edition-01");
  assert.match(html, /class="photo-wall"/);
  assert.match(html, /36 photographs\. Use the arrow keys/);
  assert.match(html, /drive\.google\.com\/drive\/folders\/1VloAXiRwXns6thugi4Q5SurIidVk2ngs/);
  assert.match(html, /See all 90 photos/);
});

test("unknown ArtBlossom editions return 404", async () => {
  const { response } = await render("/artblossom/edition-99");
  assert.equal(response.status, 404);
});

test("the MON Instagram is linked from the footer and contact page", async () => {
  for (const path of ["/", "/contact"]) {
    const { html } = await render(path);
    assert.match(html, /href="https:\/\/www\.instagram\.com\/mon\.brussels\/"/);
  }
  const { html } = await render("/contact");
  assert.doesNotMatch(html, /Official pages coming soon/);
});

test("past events are listed newest first, with the pub crawl poster", async () => {
  const { html } = await render("/events");
  const crawl = html.indexOf('href="/events/pub-crawl"');
  const artblossom = html.indexOf('href="/events/artblossom"');
  assert.ok(crawl > -1 && artblossom > -1 && crawl < artblossom, "pub crawl (Nov) before ArtBlossom (May)");
  assert.match(html, /\/images\/events\/pub-crawl\.jpg/);
});

test("the Bake Sale is a regular: one page per date, listed under Regulars", async () => {
  const list = await render("/events");
  assert.match(list.html, /id="regulars"/);
  assert.match(list.html, /\/images\/events\/bake-sale\.jpg/);
  const past = await render("/events/bake-sale-2026-11-26");
  assert.equal(past.response.status, 200);
  assert.match(past.html, /Thursday, 26 November 2026/);
  assert.match(past.html, /This event has taken place\./);
  assert.match(past.html, /href="\/events\/bake-sale-2026-12-01"/, "links to the other dates");
  const day = await render("/events/bake-sale-2026-12-01");
  assert.match(day.html, /Hermes 1 · Inside the main entrance/);
  assert.match(day.html, /"startDate":"2026-12-01T12:00:00\+01:00"/);
  if (Date.now() < Date.parse("2026-12-01T16:00:00+01:00")) {
    assert.match(day.html, /No sign-up needed\./);
    assert.doesNotMatch(day.html, /Registration opens in a Google Form/);
  }
});
