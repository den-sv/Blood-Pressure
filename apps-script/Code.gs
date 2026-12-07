// Blood pressure sync: keeps one JSON file (and a CSV copy) in a Google Drive folder.
// Deploy as Web app: Execute as "Me", Who has access "Anyone". See README.md.

// Your own Google Drive folder id (the part after /folders/ in its link).
// Leave empty and the script makes a "Blood Pressure" folder in your Drive.
const FOLDER_ID = '';
const FILE_NAME = 'blood-pressure-data.json';
const CSV_NAME = 'blood-pressure.csv';

// Run once from the editor: makes the secret key and the data file, prints the key.
function setup() {
  const props = PropertiesService.getScriptProperties();
  let key = props.getProperty('KEY');
  if (!key) {
    key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
    props.setProperty('KEY', key);
  }
  getFile_(FILE_NAME, '{"readings":[]}');
  Logger.log('KEY: ' + key);
}

function doGet() {
  return json_({ ok: true, app: 'blood-pressure-sync' });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {}
  const key = PropertiesService.getScriptProperties().getProperty('KEY');
  if (!key || body.key !== key) return json_({ ok: false, error: 'bad key' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const file = getFile_(FILE_NAME, '{"readings":[]}');
    let data = { readings: [] };
    try { data = JSON.parse(file.getBlob().getDataAsString()) || data; } catch (err) {}
    if (!Array.isArray(data.readings)) data.readings = [];

    if (body.action === 'save' && Array.isArray(body.readings)) {
      const before = JSON.stringify(data.readings);
      data.readings = merge_(data.readings, body.readings);
      if (JSON.stringify(data.readings) !== before) {
        data.updated = new Date().toISOString();
        file.setContent(JSON.stringify(data, null, 1));
        writeCsv_(data.readings);
      }
    }
    return json_({ ok: true, readings: data.readings });
  } finally {
    lock.releaseLock();
  }
}

function merge_(a, b) {
  const m = {};
  a.concat(b).forEach(function (r) {
    if (!r || !r.id) return;
    const o = m[r.id];
    if (!o || (r.upd || 0) > (o.upd || 0)) m[r.id] = r;
  });
  return Object.keys(m).map(function (k) { return m[k]; })
    .sort(function (x, y) { return x.t < y.t ? -1 : 1; });
}

function writeCsv_(readings) {
  const tz = 'America/Toronto';
  const rows = [['Дата', 'Время', 'Верхнее', 'Нижнее', 'Пульс', 'Темп °C', 'Атм. давление мм', 'Влажность %', 'Заметка']];
  readings.filter(function (r) { return !r.del; }).forEach(function (r) {
    const d = new Date(r.t), w = r.w || {};
    rows.push([
      Utilities.formatDate(d, tz, 'yyyy-MM-dd'), Utilities.formatDate(d, tz, 'HH:mm'),
      r.sys, r.dia, r.pulse,
      w.temp != null ? Math.round(w.temp) : '', w.press ? Math.round(w.press * 0.750062) : '',
      w.hum != null ? w.hum : '', r.note || ''
    ]);
  });
  const csv = '﻿' + rows.map(function (r) {
    return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(',');
  }).join('\n');
  getFile_(CSV_NAME, '').setContent(csv);
}

function getFile_(name, empty) {
  const folder = getFolder_();
  const it = folder.getFilesByName(name);
  return it.hasNext() ? it.next() : folder.createFile(name, empty, name.endsWith('.csv') ? 'text/csv' : 'application/json');
}

function getFolder_() {
  if (FOLDER_ID) return DriveApp.getFolderById(FOLDER_ID);
  const props = PropertiesService.getScriptProperties();
  const saved = props.getProperty('FOLDER');
  if (saved) { try { return DriveApp.getFolderById(saved); } catch (err) {} }
  const made = DriveApp.createFolder('Blood Pressure');
  props.setProperty('FOLDER', made.getId());
  return made;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
