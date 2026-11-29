/**
 * יומן תדלוק: צד השרת (Google Apps Script)
 * מדביקים את כל הקובץ הזה בעורך הסקריפטים של הגיליון (הרחבות → Apps Script).
 * הוראות מלאות: fuel/README.md
 *
 * הגיליון שומר נתונים גולמיים בלבד. כל החישובים (ק"מ לליטר, עלות לק"מ, חריגות)
 * נעשים בדף עצמו, כך שאפשר לתקן שורה בגיליון והדף יחשב מחדש.
 */

var FILLS = 'תדלוקים';
var PRICES = 'מחירי דלקן';

// סדר העמודות בגיליון התדלוקים. אל תשנו את הסדר אחרי שיש נתונים.
var COLS = [
  ['id', 'מזהה'],
  ['created', 'נוצר'],
  ['driver', 'נהג'],
  ['date', 'תאריך'],
  ['company', 'חברה'],
  ['station', 'תחנה'],
  ['lat', 'קו רוחב'],
  ['lng', 'קו אורך'],
  ['liters', 'ליטרים'],
  ['odometer', 'מד קילומטרים'],
  ['full', 'מיכל מלא'],
  ['payment', 'תשלום'],
  ['price', 'מחיר לליטר (מזומן)'],
  ['drive', 'סוג נסיעה'],
  ['note', 'הערה'],
  ['status', 'סטטוס חישוב']
];
var KEYS = COLS.map(function (c) { return c[0]; });

function doGet(e) {
  return json_(listAll_());
}

function doPost(e) {
  var req;
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var a = req.action;
    if (a === 'add') addFill_(req.fill);
    else if (a === 'update') updateFill_(req.fill);
    else if (a === 'delete') deleteFill_(req.id);
    else if (a === 'setPrice') setPrice_(req.month, req.price);
    else if (a !== 'list') return json_({ ok: false, error: 'unknown action' });
    var res = listAll_();
    res.ok = true;
    return json_(res);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- גיליונות ---------- */

function fillsSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(FILLS);
  if (!sh) {
    sh = ss.insertSheet(FILLS);
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS.map(function (c) { return c[1]; })]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
    // תאריך ומזהה כטקסט, כדי ש-Sheets לא ימיר אותם
    sh.getRange('A:A').setNumberFormat('@');
    sh.getRange('D:D').setNumberFormat('@');
  }
  return sh;
}

function pricesSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(PRICES);
  if (!sh) {
    sh = ss.insertSheet(PRICES);
    sh.getRange(1, 1, 1, 2).setValues([['חודש (YYYY-MM)', 'מחיר לליטר']]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
    sh.getRange('A:A').setNumberFormat('@');
  }
  return sh;
}

/* ---------- קריאה ---------- */

function listAll_() {
  var tz = Session.getScriptTimeZone();
  var sh = fillsSheet_();
  var fills = [];
  var last = sh.getLastRow();
  if (last > 1) {
    var vals = sh.getRange(2, 1, last - 1, COLS.length).getValues();
    vals.forEach(function (row) {
      if (!row[0]) return;
      var f = {};
      KEYS.forEach(function (k, i) { f[k] = row[i]; });
      if (f.date instanceof Date) f.date = Utilities.formatDate(f.date, tz, 'yyyy-MM-dd');
      if (f.created instanceof Date) f.created = f.created.toISOString();
      f.id = String(f.id);
      f.full = f.full === true || String(f.full).toUpperCase() === 'TRUE';
      ['liters', 'odometer', 'price', 'lat', 'lng'].forEach(function (k) {
        f[k] = f[k] === '' || f[k] === null ? null : Number(f[k]);
      });
      fills.push(f);
    });
  }
  var prices = {};
  var ps = pricesSheet_();
  var pl = ps.getLastRow();
  if (pl > 1) {
    ps.getRange(2, 1, pl - 1, 2).getValues().forEach(function (r) {
      var m = r[0] instanceof Date ? Utilities.formatDate(r[0], tz, 'yyyy-MM') : String(r[0]).trim();
      if (m && r[1] !== '') prices[m] = Number(r[1]);
    });
  }
  return { fills: fills, prices: prices };
}

/* ---------- כתיבה ---------- */

function rowOf_(f) {
  return KEYS.map(function (k) {
    var v = f[k];
    return v === undefined || v === null ? '' : v;
  });
}

function findRow_(sh, id) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return -1;
}

function addFill_(f) {
  if (!f || !f.id) throw new Error('missing id');
  var sh = fillsSheet_();
  if (findRow_(sh, f.id) > 0) return; // כבר נשמר (שליחה חוזרת מהתור)
  f.created = new Date().toISOString();
  sh.appendRow(rowOf_(f));
}

function updateFill_(f) {
  var sh = fillsSheet_();
  var r = findRow_(sh, f.id);
  if (r < 0) throw new Error('not found');
  var cur = sh.getRange(r, 1, 1, COLS.length).getValues()[0];
  var merged = KEYS.map(function (k, i) {
    return f.hasOwnProperty(k) ? (f[k] === null ? '' : f[k]) : cur[i];
  });
  sh.getRange(r, 1, 1, COLS.length).setValues([merged]);
}

function deleteFill_(id) {
  var sh = fillsSheet_();
  var r = findRow_(sh, id);
  if (r > 0) sh.deleteRow(r);
}

function setPrice_(month, price) {
  if (!/^\d{4}-\d{2}$/.test(month)) throw new Error('bad month');
  var sh = pricesSheet_();
  var last = sh.getLastRow();
  if (last > 1) {
    var ms = sh.getRange(2, 1, last - 1, 1).getDisplayValues();
    for (var i = 0; i < ms.length; i++) {
      if (ms[i][0] === month) {
        if (price === null || price === '') sh.deleteRow(i + 2);
        else sh.getRange(i + 2, 2).setValue(Number(price));
        return;
      }
    }
  }
  if (price !== null && price !== '') sh.appendRow([month, Number(price)]);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** אפשר להריץ פעם אחת מהעורך כדי ליצור את הגיליונות ולאשר הרשאות. */
function setup() {
  fillsSheet_();
  pricesSheet_();
}
