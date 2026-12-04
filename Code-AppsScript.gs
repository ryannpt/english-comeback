/**
 * English Comeback 90 · Google Sheets backend (Apps Script Web App)
 *
 * Sheet "Users": mỗi người một dòng (tiến độ tổng hợp + dữ liệu đầy đủ để đồng bộ máy khác).
 * Sheet "Log":   mỗi phần học xong là một dòng (thời gian, người, ngày, phần, điểm).
 * Sheet "Dashboard": bảng tóm tắt tự tính bằng công thức.
 *
 * Cài: Extensions > Apps Script, dán file này, chạy setup() một lần, rồi Deploy > New deployment > Web app
 * (Execute as: Me · Who has access: Anyone). Dán link /exec vào app (mục Cá nhân).
 */

// Đặt mã nhóm nếu muốn chỉ người có mã mới ghi/đọc được (để trống = ai có link cũng dùng được).
const TEAM_CODE = '';

const USERS = 'Users', LOG = 'Log', DASH = 'Dashboard';
const U_HEAD = ['User', 'Current day', 'Days completed', 'Streak', 'Total minutes', 'Cards seen', 'Avg quiz %', 'Start date', 'Last sync', 'State 1', 'State 2', 'State 3', 'State 4', 'State 5', 'State 6'];
const CHUNK = 45000, NCHUNK = 6; // mỗi ô Google Sheets chứa tối đa 50.000 ký tự
const L_HEAD = ['Time', 'User', 'Day', 'Step', 'Score'];
const STEP_NAME = { v: 'Từ vựng', g: 'Ngữ pháp', l: 'Nghe', s: 'Nói', r: 'Ôn tập' };

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const u = ss.getSheetByName(USERS) || ss.insertSheet(USERS);
  u.getRange(1, 1, 1, U_HEAD.length).setValues([U_HEAD]).setFontWeight('bold').setBackground('#e3dafb');
  u.setFrozenRows(1); u.setColumnWidths(10, NCHUNK, 80); u.hideColumns(10, NCHUNK);
  const l = ss.getSheetByName(LOG) || ss.insertSheet(LOG);
  l.getRange(1, 1, 1, L_HEAD.length).setValues([L_HEAD]).setFontWeight('bold').setBackground('#fddccb');
  l.setFrozenRows(1);
  const d = ss.getSheetByName(DASH) || ss.insertSheet(DASH, 0);
  d.clear();
  d.getRange('A1').setValue('English Comeback 90 · Bảng tiến độ').setFontSize(16).setFontWeight('bold');
  d.getRange('A3:F3').setValues([['User', 'Current day', 'Days completed', 'Streak', 'Total minutes', 'Last sync']]).setFontWeight('bold').setBackground('#d1efdf');
  d.getRange('A4').setFormula('=IFERROR(SORT(FILTER({Users!A2:E, Users!I2:I}, Users!A2:A<>""), 3, FALSE), "Chưa có dữ liệu")');
  d.getRange('H3').setValue('Phần học 7 ngày qua').setFontWeight('bold');
  d.getRange('H4').setFormula('=IFERROR(QUERY(Log!A:E, "select B, count(D) where A >= date \'"&TEXT(TODAY()-7,"yyyy-mm-dd")&"\' group by B label B \'User\', count(D) \'Steps\'", 1), "")');
  d.setFrozenRows(3);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function checkCode_(code) { return !TEAM_CODE || String(code || '') === TEAM_CODE; }
function key_(name) { return String(name || '').trim().toLowerCase(); }
function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { setup(); sh = ss.getSheetByName(name); }
  return sh;
}
function findRow_(sh, user) {
  const last = sh.getLastRow(); if (last < 2) return -1;
  const names = sh.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < names.length; i++) if (key_(names[i][0]) === key_(user)) return i + 2;
  return -1;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!checkCode_(p.code)) return json_({ error: 'Sai mã nhóm' });
  if (p.action === 'load') {
    const sh = sheet_(USERS), r = findRow_(sh, p.user);
    return json_({ ok: true, state: r > 0 ? sh.getRange(r, 10, 1, NCHUNK).getValues()[0].map(c => String(c).replace(/^~/, '')).join('') : '' });
  }
  if (p.action === 'board') {
    const sh = sheet_(USERS), last = sh.getLastRow();
    const rows = last < 2 ? [] : sh.getRange(2, 1, last - 1, 9).getValues().map(r => ({
      user: r[0], currentDay: r[1], daysCompleted: r[2], streak: r[3], totalMinutes: r[4], lastSync: r[8] }));
    rows.sort((a, b) => b.daysCompleted - a.daysCompleted || b.totalMinutes - a.totalMinutes);
    return json_({ ok: true, rows });
  }
  return json_({ ok: true, app: 'English Comeback 90' });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ error: 'Dữ liệu không hợp lệ' }); }
  if (!checkCode_(body.code)) return json_({ error: 'Sai mã nhóm' });
  if (body.action !== 'sync' || !key_(body.user)) return json_({ error: 'Thiếu tên người dùng' });
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet_(USERS), s = body.summary || {};
    const row = [String(body.user).trim(), s.currentDay || '', s.daysCompleted || 0, s.streak || 0, s.totalMinutes || 0,
      s.cardsSeen || 0, s.avgQuiz === '' ? '' : s.avgQuiz, s.start || '', new Date()];
    const st = String(body.state || '');
    if (st.length > CHUNK * NCHUNK) return json_({ error: 'Dữ liệu quá lớn' });
    for (let i = 0; i < NCHUNK; i++) { const c = st.slice(i * CHUNK, (i + 1) * CHUNK); row.push(c ? '~' + c : ''); } // '~' để Sheets không hiểu nhầm thành công thức
    const r = findRow_(sh, body.user);
    if (r > 0) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    const logs = (body.logs || []).slice(0, 200);
    if (logs.length) {
      const l = sheet_(LOG);
      l.getRange(l.getLastRow() + 1, 1, logs.length, 5).setValues(logs.map(x => [new Date(x.t), String(body.user).trim(), x.day, STEP_NAME[x.step] || x.step, x.score === undefined ? '' : x.score]));
    }
    return json_({ ok: true });
  } finally { lock.releaseLock(); }
}
