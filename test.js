// Self-check for skip-day maths: `node test.js`. Runs index.html's script against a stub DOM and a fixed date.
const assert = require("assert"), fs = require("fs");
const src = fs.readFileSync(__dirname + "/index.html", "utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
const els = {}, el = () => ({style:{}, dataset:{}, setAttribute(){}, addEventListener(){}, focus(){}});
const run = new Function("document", "localStorage", "Date", "navigator", "btoa", "atob",
  src + "; return {state, position, behindList, markDay:(m,d)=>{for(const t of active()) state.done[k(m,d,t)]=true}, html:()=>document.getElementById('behind').innerHTML};");
function app(y, mo, day){ // "today" = y-mo-day, plan started this month
  class D extends Date { constructor(...a){ a.length ? super(...a) : super(y, mo, day); } }
  for (const key in els) delete els[key];
  const document = {getElementById:id => els[id] ||= el(), addEventListener(){}, activeElement:null, hidden:false};
  return run(document, {getItem:() => JSON.stringify({start:{y, m:mo}, done:{}}), setItem(){}}, D, {}, btoa, atob);
}

let a = app(2026, 10, 10); // 10 Nov, 30-day month: 5 free days
for (let d = 1; d <= 7; d++) a.markDay(0, d);
assert.deepEqual(a.position(), {idx:0, day:10, skips:0, free:5, skipsLeft:5});
assert.equal(a.behindList().length, 2); // days 8, 9
a.state.skips[0] = 1;
assert.deepEqual(a.position(), {idx:0, day:9, skips:1, free:5, skipsLeft:4});
assert.equal(a.behindList().length, 1); // day 9 is now today's reading
a.state.skips[0] = 99; // garbage clamps to the month's free days
assert.equal(a.position().skips, 5); assert.equal(a.position().skipsLeft, 0);

a = app(2026, 10, 28); // free days: 3 left counting today, all 25 readings due
assert.deepEqual(a.position(), {idx:0, day:28, skips:0, free:5, skipsLeft:3});
assert.equal(a.behindList().length, 25);
a = app(2027, 1, 26); // 26 Feb with 3 skips used: reading 23 today, none left
a.state.skips[0] = 3;
assert.deepEqual(a.position(), {idx:0, day:23, skips:3, free:3, skipsLeft:0});

a = app(2026, 10, 10); // rendered bar: behind count, skips left, enabled button
assert.match(a.html(), /<b>9<\/b> days behind · <b>5\/5<\/b> skip days left this month/);
assert.equal((els.days.innerHTML.match(/is-behind/g) || []).length, 9); // days 1-9 outlined, today (10) not
assert.doesNotMatch(a.html(), /disabled/);
console.log("ok");
