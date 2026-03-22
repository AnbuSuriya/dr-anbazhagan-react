// ─────────────────────────────────────────────────────────────
// Dr. KVA Tribute Site — Contact Form Backend
// Google Apps Script  (script.google.com)
//
// SETUP (one-time):
//   1. Go to https://script.google.com → New project
//   2. Paste this entire file as Code.gs
//   3. Fill in SHEET_ID and FOLDER_ID below
//   4. Click Deploy → New deployment
//        Type            : Web app
//        Execute as      : Me
//        Who has access  : Anyone
//   5. Copy the Web App URL
//   6. Paste it into Footer.jsx  →  const GAS_URL = '...'
// ─────────────────────────────────────────────────────────────

// 1. Open/create a Google Sheet → copy its ID from the URL
//    e.g. docs.google.com/spreadsheets/d/THIS_PART_HERE/edit
const SHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';

// 2. Open Google Drive → create a folder for attachments → copy its ID from the URL
//    e.g. drive.google.com/drive/folders/THIS_PART_HERE
const FOLDER_ID = 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_ID_HERE';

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
    if (data.files && data.files.length > 0) {
      var folder = DriveApp.getFolderById(FOLDER_ID);
      var label  = (data.name || 'Unknown') + ' — ' +
                   Utilities.formatDate(ts, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm');
      var sub    = folder.createFolder(label);

      data.files.forEach(function(file) {
        var blob = Utilities.newBlob(
          Utilities.base64Decode(file.data),
          file.type,
          file.name
        );
        sub.createFile(blob);
      });
    }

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
