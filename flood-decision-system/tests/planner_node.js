// Used by test_planner.py: reads cases, prints the browser planner's answers
const fs = require('fs'), path = require('path');
require(path.join(__dirname, '../website/planner.js'));
const D = JSON.parse(fs.readFileSync(path.join(__dirname, '../website/data/district.json'))), m = Planner.rows(D);
console.log(JSON.stringify(JSON.parse(process.argv[2]).map(c => { const t = Date.now(), p = Planner.plan(D, m, c.res, c.closed); return { reached: p.reached, simple: p.simple, people: p.people, camps: p.camps.length, boatHours: p.boatHours, over: p.camps.filter(q => q.people > m.P[q.s].places + 1).length, ms: Date.now() - t }; })));
