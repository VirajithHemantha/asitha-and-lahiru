/**
 * Wedding RSVP + Wishes receiver for Lahiru & Asitha.
 *
 * Setup:
 *  1. Open the spreadsheet > Extensions > Apps Script, replace Code.gs with this file, Save.
 *  2. Run `setup` once (approve the permissions). It creates the "RSVP" and "Wishes" sheets with headers.
 *  3. Deploy > New deployment > Type: Web app
 *       Execute as: Me    Who has access: Anyone
 *  4. Copy the Web app URL (ends in /exec) into GOOGLE_SCRIPT_URL in src/config.ts.
 *
 * After editing this script later, use Deploy > Manage deployments > Edit > New version,
 * so the same URL keeps working.
 */

const SPREADSHEET_ID = '1ydgIk_sAJK8Q9DJv1mZ6kkW6K1jO2Y-aiTbV64hKtro';
const TIME_ZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Guest Count', 'Invited As'],
    widths: [170, 220, 120, 110, 240],
  },
  wish: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
    widths: [170, 220, 420, 240],
    wrapColumn: 3,
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const p = (e && e.parameter) || {};
    const action = String(p.action || '').trim().toLowerCase();
    const now = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');

    if (action === 'rsvp') {
      const name = clean_(p.name);
      if (!name) return json_({ ok: false, error: 'Name is required' });

      const attending = String(p.attending || '').toLowerCase() === 'yes';
      const guests = attending ? Math.max(1, Number(p.guests) || 1) : 0;

      getSheet_(SHEETS.rsvp).appendRow([
        now,
        name,
        attending ? 'Yes' : 'No',
        guests,
        clean_(p.invitedAs),
      ]);
      return json_({ ok: true });
    }

    if (action === 'wish') {
      const name = clean_(p.name);
      const message = clean_(p.message);
      if (!name || !message) return json_({ ok: false, error: 'Name and wish are required' });

      getSheet_(SHEETS.wish).appendRow([now, name, message, clean_(p.invitedAs)]);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app URL in a browser shows this: handy to confirm the deployment works.
function doGet() {
  setup();
  return json_({ ok: true, message: 'RSVP & Wishes endpoint is running' });
}

// Run once from the Apps Script editor to create both sheets with headers right away.
function setup() {
  getSheet_(SHEETS.rsvp);
  getSheet_(SHEETS.wish);
}

// Returns the sheet, creating it and its styled header row if missing.
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet.getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#c9a24c')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    config.widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
    if (config.wrapColumn) {
      sheet.getRange(1, config.wrapColumn, sheet.getMaxRows(), 1).setWrap(true);
    }
  }
  return sheet;
}

// Stop text like "=SUM(...)" from being treated as a formula.
function clean_(value) {
  const text = String(value || '').trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
