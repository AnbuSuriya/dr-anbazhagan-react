// ─────────────────────────────────────────────────────────────
// Dr. KVA Tribute Site — Contact Form Backend
// Google Apps Script  (script.google.com)
//
// SETUP (one-time):
//   1. Go to https://script.google.com → New project
//   2. Paste this entire file as Code.gs
//   3. Click Deploy → New deployment → Web App
//        Type            : Web app
//        Execute as      : Me
//        Who has access  : Anyone
//   4. Copy the Web App URL
//   5. Paste it into Footer.jsx  →  const GAS_URL = '...'
// ─────────────────────────────────────────────────────────────

const SHEET_ID  = '1QxVSOEL1Cked4ng9y_IFIaRJjxog_6n72lZI3cXLJuU';
const FOLDER_ID = '1Llpgz0gJKDvHpI2hxj9qhNK91Ag9YmiQ';

// Email address to receive notifications on every form submission
const NOTIFY_EMAIL = 'hello@drkva.com';

// ─────────────────────────────────────────────────────────────

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ts   = new Date();

    // ── Write row to Google Sheet ──────────────────────────
    var sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();

    // Add header row automatically on first submission
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp', 'Name', 'Location / How Known',
        'Phone', 'Email', 'Known Since', 'Message', 'Attachments'
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
    }

    var fileNames = (data.files || []).map(function(f) { return f.name; }).join(', ');
    sheet.appendRow([
      ts,
      data.name        || '',
      data.location    || '',
      data.phone       || '',
      data.email       || '',
      data.known_since || '',
      data.message     || '',
      fileNames
    ]);

    // ── Save attachments to Google Drive ───────────────────
    var attachmentLinks = '';
    if (data.files && data.files.length > 0) {
      var folder = DriveApp.getFolderById(FOLDER_ID);
      var label  = (data.name || 'Unknown') + ' — ' +
                   Utilities.formatDate(ts, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm');
      var sub    = folder.createFolder(label);
      var links  = [];

      data.files.forEach(function(file) {
        var blob = Utilities.newBlob(
          Utilities.base64Decode(file.data),
          file.type,
          file.name
        );
        var saved = sub.createFile(blob);
        links.push(file.name + ': ' + saved.getUrl());
      });

      attachmentLinks = links.join('\n');
    }

    // ── Send email notification ────────────────────────────
    var subject = '🎉 New message on Dr. KVA Tribute Site — from ' + (data.name || 'Someone');
    var body =
      'You received a new message on the Dr. K. V. Anbazhagan tribute site.\n\n' +
      '──────────────────────────\n' +
      'Name       : ' + (data.name        || '—') + '\n' +
      'Location   : ' + (data.location    || '—') + '\n' +
      'Phone      : ' + (data.phone       || '—') + '\n' +
      'Email      : ' + (data.email       || '—') + '\n' +
      'Known Since: ' + (data.known_since || '—') + '\n' +
      '──────────────────────────\n' +
      'Message:\n' + (data.message || '—') + '\n' +
      '──────────────────────────\n' +
      (attachmentLinks ? 'Attachments:\n' + attachmentLinks + '\n' : 'No attachments.\n') +
      '\nView all responses: https://docs.google.com/spreadsheets/d/' + SHEET_ID;

    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Required for CORS preflight
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, status: 'ready' }))
    .setMimeType(ContentService.MimeType.JSON);
}
