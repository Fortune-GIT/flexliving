
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '../data/approvals.json');

function readApprovals(){
  if(!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify({}), 'utf8');
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return {}; }
}
function writeApprovals(obj){ fs.writeFileSync(file, JSON.stringify(obj, null, 2), 'utf8'); }

module.exports = { readApprovals, writeApprovals };
