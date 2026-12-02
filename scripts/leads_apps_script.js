/**
 * Apex & Core — Permanent Free Website Lead Logger (Google Sheets + Gmail Alerts)
 * Zero trial expiry, 100% owned inside your Google account.
 *
 * SETUP (1-minute once):
 * 1. Create a blank Google Sheet at https://sheets.new (signed into your Google account)
 * 2. Click Extensions -> Apps Script, delete any placeholder code, and paste this entire file.
 * 3. Update ADMIN_KEY and ALERT_EMAIL below if desired.
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and add it to Vercel Environment Variables as:
 *    LEADS_SCRIPT_URL = <your copied Web App URL>
 */

const ADMIN_KEY = 'apex-lab-secret-2026';
const ALERT_EMAIL = Session.getEffectiveUser().getEmail() || 'jow.nishantsc@gmail.com';
const SHEET_NAME = 'Website Leads';

function getLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    const first = ss.getSheets()[0];
    if (first && first.getLastRow() <= 1) {
      first.setName(SHEET_NAME);
      sheet = first;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp',
      'Lead ID',
      'Source',
      'Name',
      'Email',
      'Company',
      'Phone',
      'Notes',
    ]);
  }
  sheet.setFrozenRows(1);
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    if (data.key !== ADMIN_KEY) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getLeadsSheet();
    const row = [
      data.createdAt || new Date().toISOString(),
      data.id || '',
      data.source || 'Website',
      data.name || '',
      data.email || '',
      data.company || 'Direct Inquiry',
      data.phone || '',
      data.notes || '',
    ];
    sheet.appendRow(row);

    if (ALERT_EMAIL) {
      MailApp.sendEmail({
        to: ALERT_EMAIL,
        subject: '[Apex & Core Lead] ' + (data.name || 'Visitor') + ' — ' + (data.source || 'Website'),
        body:
          'New website submission received:\n\n' +
          'Lead ID: ' + (data.id || '') + '\n' +
          'Source: ' + (data.source || '') + '\n' +
          'Name: ' + (data.name || '') + '\n' +
          'Email: ' + (data.email || '') + '\n' +
          'Company: ' + (data.company || 'Direct Inquiry') + '\n' +
          (data.phone ? 'Phone: ' + data.phone + '\n' : '') +
          'Details: ' + (data.notes || '') + '\n' +
          'Time: ' + (data.createdAt || new Date().toISOString()) + '\n\n' +
          'View Sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const key = (e && e.parameter && e.parameter.key) || '';
    if (key !== ADMIN_KEY) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getLeadsSheet();
    const values = sheet.getDataRange().getValues();
    const leads = [];
    for (let i = 1; i < values.length; i++) {
      const r = values[i];
      leads.push({
        createdAt: String(r[0] || ''),
        id: String(r[1] || 'ROW-' + i),
        source: String(r[2] || 'Website'),
        name: String(r[3] || ''),
        email: String(r[4] || ''),
        company: String(r[5] || 'Direct Inquiry'),
        phone: r[6] ? String(r[6]) : undefined,
        notes: String(r[7] || ''),
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, leads: leads.reverse() })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
